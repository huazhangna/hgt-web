import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { wsConfig } from '@/config';
import { logger } from '@/utils/logger';
import { isTokenExpired, isTokenExpiringSoon, getTokenRemainingSeconds } from '@/utils/token';
import { useUserStore } from '@/stores/user';
import { RefreshTokenAPI } from '@/apis/user';
import { ElMessage } from 'element-plus';

/**
 * STOMP WebSocket客户端工具类
 * 支持自动重连、心跳检测、消息队列
 */
class StompWebSocketClient {
  constructor() {
    this.stompClient = null;
    this.url = wsConfig.fullUrl;
    this.reconnectInterval = wsConfig.reconnectInterval;
    this.maxReconnectAttempts = 5;
    this.reconnectAttempts = 0;
    this.isConnecting = false;
    this.isConnected = false;
    this.userId = null;
    this.token = null;
    this.messageQueue = [];
    this.subscriptions = new Map();
    
    this.onConnectCallback = null;
    this.onDisconnectCallback = null;
    this.onErrorCallback = null;
    this.onMessageCallback = null;
    this.onReconnectFailedCallback = null;
    
    // Token刷新相关
    this.isRefreshingToken = false;
    this.tokenRefreshTimer = null;
    this.tokenRefreshInterval = null;
    this.tokenExpirationBuffer = 300; // 5分钟缓冲时间
    
    // 自动重连控制标志
    this.autoReconnect = true; // 默认启用自动重连
  }

  /**
   * 获取 WebSocket URL
   * 
   * 开发环境：通过 Vite 代理，使用当前页面的 host
   * 生产/测试环境：前后端同机部署，使用相对路径
   */
  getWebSocketUrl(token) {
    const isDev = import.meta.env.DEV;
    
    if (isDev) {
      // 开发环境：通过 Vite 代理，使用当前页面的 host
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const host = window.location.host;
      return `${protocol}//${host}/ws/chat/websocket?token=${encodeURIComponent(token)}`;
    } else {
      // 生产/测试环境：前后端同机部署，使用相对路径
      // 使用当前页面的协议和host，确保与前端在同一域名下
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const host = window.location.host;
      return `${protocol}//${host}/ws/chat/websocket?token=${encodeURIComponent(token)}`;
    }
  }

  /**
   * 刷新token并重连
   */
  async refreshTokenAndReconnect() {
    if (this.isRefreshingToken) {
      logger.info('WebSocket', 'Token正在刷新中，等待完成...');
      return;
    }

    this.isRefreshingToken = true;
    const userStore = useUserStore();
    const refreshToken = userStore.getRefreshToken();

    if (!refreshToken) {
      logger.error('WebSocket', '缺少refresh_token，无法刷新');
      this.isRefreshingToken = false;
      ElMessage.error('登录已过期，请重新登录');
      this.onReconnectFailedCallback && this.onReconnectFailedCallback();
      return;
    }

    try {
      logger.info('WebSocket', '开始刷新token...');
      const response = await RefreshTokenAPI(refreshToken);

      if (response.code === 200 && response.data) {
        const { access_token, refresh_token } = response.data;
        
        // 保留当前的loginEntryType（如果存在）
        const currentLoginEntryType = userStore.getLoginEntryType();
        
        // 更新tokens
        userStore.setTokens(access_token, refresh_token || refreshToken);
        
        // 如果之前有loginEntryType，保留它（作为fallback）
        if (currentLoginEntryType) {
          userStore.setLoginEntryType(currentLoginEntryType);
        }
        
        // 更新当前token
        this.token = access_token;
        
        logger.info('WebSocket', 'Token刷新成功，重新连接WebSocket...');
        
        // 断开旧连接
        this.disconnect();
        
        // 重新连接
        setTimeout(() => {
          this.connect(this.userId, access_token);
        }, 500);
        
        this.isRefreshingToken = false;
      } else {
        throw new Error(response.message || 'Token刷新失败');
      }
    } catch (error) {
      logger.error('WebSocket', 'Token刷新失败', error);
      this.isRefreshingToken = false;
      userStore.clearInfo();
      ElMessage.error('Token刷新失败，请重新登录');
      this.onReconnectFailedCallback && this.onReconnectFailedCallback();
    }
  }

  /**
   * 检查token并在需要时刷新
   */
  async checkAndRefreshTokenIfNeeded() {
    if (!this.token) {
      logger.warn('WebSocket', 'Token不存在');
      return false;
    }

    // 如果token已过期或即将过期，刷新token
    if (isTokenExpired(this.token, this.tokenExpirationBuffer)) {
      logger.warn('WebSocket', 'Token已过期或即将过期，需要刷新');
      await this.refreshTokenAndReconnect();
      return true;
    }

    return false;
  }

  /**
   * 启动token过期监控
   */
  startTokenExpirationMonitor() {
    // 清除旧的定时器
    this.stopTokenExpirationMonitor();

    if (!this.token) return;

    // 检查token剩余时间
    const remainingSeconds = getTokenRemainingSeconds(this.token);
    
    if (remainingSeconds <= 0) {
      // Token已过期，立即刷新
      this.refreshTokenAndReconnect();
      return;
    }

    // 计算刷新时间（在过期前5分钟刷新）
    const refreshInSeconds = Math.max(remainingSeconds - this.tokenExpirationBuffer, 60);
    
    logger.info('WebSocket', `Token将在${Math.floor(refreshInSeconds / 60)}分钟后自动刷新`);

    // 设置定时器在token过期前刷新
    this.tokenRefreshTimer = setTimeout(() => {
      logger.info('WebSocket', 'Token即将过期，自动刷新...');
      this.refreshTokenAndReconnect();
    }, refreshInSeconds * 1000);

    // 设置定期检查（每5分钟检查一次）
    this.tokenRefreshInterval = setInterval(() => {
      if (isTokenExpiringSoon(this.token, this.tokenExpirationBuffer)) {
        logger.info('WebSocket', '检测到Token即将过期，自动刷新...');
        this.refreshTokenAndReconnect();
      }
    }, 5 * 60 * 1000); // 每5分钟检查一次
  }

  /**
   * 停止token过期监控
   */
  stopTokenExpirationMonitor() {
    if (this.tokenRefreshTimer) {
      clearTimeout(this.tokenRefreshTimer);
      this.tokenRefreshTimer = null;
    }
    if (this.tokenRefreshInterval) {
      clearInterval(this.tokenRefreshInterval);
      this.tokenRefreshInterval = null;
    }
  }

  /**
   * 连接STOMP WebSocket
   */
  async connect(userId, token) {
    if (this.isConnected) {
      return;
    }
    
    if (this.isConnecting) {
      let waitTime = 0;
      const maxWait = 3000;
      const checkInterval = 100;
      
      return new Promise((resolve) => {
        const checkConnection = () => {
          if (!this.isConnecting || waitTime >= maxWait) {
            if (this.isConnected) {
              resolve();
            } else {
              this.connect(userId, token);
              resolve();
            }
          } else {
            waitTime += checkInterval;
            setTimeout(checkConnection, checkInterval);
          }
        };
        checkConnection();
      });
    }

    // 检查token是否过期
    if (isTokenExpired(token, this.tokenExpirationBuffer)) {
      logger.warn('WebSocket', 'Token已过期，先刷新token再连接');
      this.userId = userId;
      await this.refreshTokenAndReconnect();
      return;
    }

    this.isConnecting = true;
    this.userId = userId;
    this.token = token;

    try {
      // 尝试使用原生 WebSocket（绕过 SockJS 的 CORS 问题）
      const wsUrl = this.getWebSocketUrl(token);
      logger.info('WebSocket', '尝试连接', wsUrl);
      
      this.stompClient = new Client({
        brokerURL: wsUrl,
        connectHeaders: {
          Authorization: `Bearer ${token}`,
          'heart-beat': '30000,30000'
        },
        heartbeatIncoming: 30000,
        heartbeatOutgoing: 30000,
        reconnectDelay: this.reconnectInterval,
        debug: (str) => {
          logger.debug('STOMP', str);
        },
        onConnect: (frame) => {
          logger.info('WebSocket', '连接成功', frame);
          this.handleConnect();
        },
        onStompError: (frame) => {
          logger.error('STOMP', 'STOMP错误', frame);
          // 检查是否是token过期错误
          const errorMessage = frame?.headers?.['message'] || frame?.body || '';
          if (errorMessage.includes('expired') || errorMessage.includes('JWT') || errorMessage.includes('token')) {
            logger.warn('WebSocket', '检测到token相关错误，尝试刷新token');
            this.refreshTokenAndReconnect();
          } else {
            this.handleError(frame);
          }
        },
        onWebSocketClose: (event) => {
          logger.info('WebSocket', '连接关闭', event);
          this.handleClose(event);
        },
        onWebSocketError: (error) => {
          logger.error('WebSocket', 'WebSocket错误', error);
          // 检查是否是认证错误
          if (error?.message?.includes('401') || error?.message?.includes('Unauthorized')) {
            logger.warn('WebSocket', '检测到认证错误，尝试刷新token');
            this.refreshTokenAndReconnect();
          } else {
            // 如果原生 WebSocket 失败，回退到 SockJS
            this.connectWithSockJS(userId, token);
          }
        }
      });

      this.stompClient.activate();

    } catch (error) {
      logger.error('WebSocket', '连接异常', error);
      // 回退到 SockJS
      this.connectWithSockJS(userId, token);
    }
  }

  /**
   * 使用 SockJS 连接（备用方案）
   */
  connectWithSockJS(userId, token) {
    logger.info('WebSocket', '回退到 SockJS 连接');
    
    try {
      const urlWithToken = `${this.url}?token=${encodeURIComponent(token)}`;
      
      const sockJSOptions = {
        transports: ['websocket', 'xhr-streaming', 'xhr-polling'],
        timeout: 10000,
        heartbeat_delay: 25000,
        disconnect_delay: 5000
      };
      
      const socket = new SockJS(urlWithToken, null, sockJSOptions);
      
      this.stompClient = new Client({
        webSocketFactory: () => socket,
        connectHeaders: {
          Authorization: `Bearer ${token}`,
          'heart-beat': '30000,30000'
        },
        heartbeatIncoming: 30000,
        heartbeatOutgoing: 30000,
        debug: (str) => {},
        onConnect: (frame) => {
          this.handleConnect();
        },
        onStompError: (frame) => {
          // 检查是否是token过期错误
          const errorMessage = frame?.headers?.['message'] || frame?.body || '';
          if (errorMessage.includes('expired') || errorMessage.includes('JWT') || errorMessage.includes('token')) {
            logger.warn('WebSocket', '检测到token相关错误，尝试刷新token');
            this.refreshTokenAndReconnect();
          } else {
            this.handleError(frame);
          }
        },
        onWebSocketClose: (event) => {
          this.handleClose(event);
        },
        onWebSocketError: (error) => {
          // 检查是否是认证错误
          if (error?.message?.includes('401') || error?.message?.includes('Unauthorized')) {
            logger.warn('WebSocket', '检测到认证错误，尝试刷新token');
            this.refreshTokenAndReconnect();
          } else {
            this.handleError(error);
          }
        }
      });

      this.stompClient.activate();

    } catch (error) {
      this.isConnecting = false;
      this.onErrorCallback && this.onErrorCallback(error);
    }
  }

  /**
   * 断开连接
   */
  disconnect() {
    this.isConnecting = false;
    this.isConnected = false;
    
    // 停止token过期监控
    this.stopTokenExpirationMonitor();
    
    if (this.stompClient && this.stompClient.connected) {
      this.stompClient.deactivate();
    }
    this.stompClient = null;
  }

  /**
   * 发送消息
   */
  send(destination, message) {
    if (!this.isConnected || !this.stompClient) {
      this.messageQueue.push({ destination, message });
      return false;
    }

    try {
      this.stompClient.publish({
        destination: destination,
        body: JSON.stringify(message)
      });
      return true;
    } catch (error) {
      this.onErrorCallback && this.onErrorCallback(error);
      return false;
    }
  }

  /**
   * 发送私聊消息
   */
  sendPrivateMessage(conversationId, messageData) {
    const message = {
      content: messageData.content,
      recvId: messageData.recvId,
      contentType: messageData.contentType || 'text',
      conversationId: conversationId,
      msgSendId: messageData.msgSendId || Date.now(),
      messageStatus: messageData.messageStatus || 'delivered',
      priority: messageData.priority || 'normal'
    };
    
    if (messageData.replyToId) message.replyToId = messageData.replyToId;
    if (messageData.applicationId) message.applicationId = messageData.applicationId;
    if (messageData.fileName) message.fileName = messageData.fileName;
    if (messageData.fileSize) message.fileSize = messageData.fileSize;
    
    return this.send(`/app/chat.private.${conversationId}`, message);
  }

  /**
   * 发送群聊消息
   */
  sendGroupMessage(groupId, messageData) {
    const message = {
      content: messageData.content,
      contentType: messageData.contentType || 'text'
    };
    
    return this.send(`/app/chat.group.${groupId}`, message);
  }

  /**
   * 标记消息为已读
   */
  markAsRead(conversationId, senderId, messageIds) {
    const messageIdsStr = Array.isArray(messageIds) 
      ? messageIds.join(',') 
      : messageIds;
    
    const message = {
      conversationId: conversationId,
      senderId: senderId,
      messageIds: messageIdsStr,
      timestamp: new Date().toISOString()
    };
    
    return this.send(`/app/chat.read.${conversationId}`, message);
  }

  /**
   * 发送输入状态
   */
  sendTypingStatus(conversationId, isTyping) {
    const message = {
      conversationId: conversationId,
      isTyping: isTyping,
      timestamp: new Date().toISOString()
    };
    
    return this.send(`/app/chat.typing.${conversationId}`, message);
  }

  /**
   * 订阅特定会话的输入状态
   */
  subscribeTypingStatus(conversationId, callback) {
    const destination = `/topic/chat.typing.${conversationId}`;
    
    const subscription = this.subscribe(destination, (message) => {
      if (callback) {
        callback(message);
      }
      
      this.onMessageCallback && this.onMessageCallback({
        type: 'typing',
        ...message
      });
    });
    
    if (subscription) {
      this.subscriptions.set(`typing_${conversationId}`, subscription);
    }
    
    return subscription;
  }

  /**
   * 取消订阅特定会话的输入状态
   */
  unsubscribeTypingStatus(conversationId) {
    const key = `typing_${conversationId}`;
    const subscription = this.subscriptions.get(key);
    
    if (subscription) {
      this.unsubscribe(subscription);
      this.subscriptions.delete(key);
    }
  }

  /**
   * 订阅主题
   */
  subscribe(destination, callback) {
    if (!this.isConnected || !this.stompClient) {
      return null;
    }
    
    if (!this.stompClient.connected) {
      return null;
    }

    try {
      const subscription = this.stompClient.subscribe(destination, (message) => {
        try {
          const data = JSON.parse(message.body);
          callback(data);
        } catch (error) {
          // 解析失败静默处理
        }
      });
      
      return subscription;
    } catch (error) {
      return null;
    }
  }

  /**
   * 取消订阅
   */
  unsubscribe(subscription) {
    if (subscription) {
      subscription.unsubscribe();
    }
  }

  /**
   * 处理连接成功
   */
  handleConnect() {
    this.isConnecting = false;
    this.isConnected = true;
    this.reconnectAttempts = 0; // 重置重连计数
    this.autoReconnect = true; // 连接成功后重新启用自动重连
    
    logger.info('WebSocket', 'WebSocket连接成功，重连计数已重置');
    
    // 启动token过期监控
    this.startTokenExpirationMonitor();
    
    this.flushMessageQueue();
    this.setupDefaultSubscriptions();
    
    if (this.onConnectCallback) {
      this.onConnectCallback();
    }
  }

  /**
   * 处理连接关闭
   */
  handleClose(event) {
    this.isConnecting = false;
    this.isConnected = false;
    
    this.onDisconnectCallback && this.onDisconnectCallback(event);
    
    // 只有启用自动重连时才尝试重连
    if (this.autoReconnect && !event.wasClean && this.reconnectAttempts < this.maxReconnectAttempts) {
      this.attemptReconnect();
    } else if (!event.wasClean && this.reconnectAttempts >= this.maxReconnectAttempts) {
      if (this.onReconnectFailedCallback) {
        this.onReconnectFailedCallback();
      }
    }
  }

  /**
   * 处理连接错误
   */
  handleError(error) {
    this.isConnecting = false;
    this.isConnected = false;
    this.onErrorCallback && this.onErrorCallback(error);
  }

  /**
   * 尝试重连
   */
  async attemptReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      logger.error('WebSocket', `重连失败，已达到最大重试次数(${this.maxReconnectAttempts})，停止重连`);
      this.autoReconnect = false; // 禁用自动重连
      this.onReconnectFailedCallback && this.onReconnectFailedCallback();
      return;
    }

    this.reconnectAttempts++;
    logger.info('WebSocket', `开始第 ${this.reconnectAttempts}/${this.maxReconnectAttempts} 次重连尝试`);
    
    // 重连前检查token是否过期
    if (this.token && isTokenExpired(this.token, this.tokenExpirationBuffer)) {
      logger.warn('WebSocket', '重连时发现token过期，先刷新token');
      await this.refreshTokenAndReconnect();
      return;
    }
    
    setTimeout(() => {
      if (this.userId && this.token) {
        this.connect(this.userId, this.token);
      }
    }, this.reconnectInterval);
  }

  /**
   * 设置默认订阅
   */
  setupDefaultSubscriptions() {
    if (!this.userId) {
      return;
    }
    this.doSetupSubscriptions();
  }

  /**
   * 执行订阅设置
   */
  doSetupSubscriptions() {
    if (!this.stompClient) {
      return;
    }
    
    if (!this.isConnected || !this.stompClient.connected) {
      return;
    }

    const subscriptionPath = `/user/queue/chat.private`;
    logger.info('WebSocket', '订阅私聊消息路径', subscriptionPath);
    
    try {
      const subscription = this.stompClient.subscribe(subscriptionPath, (message) => {
        logger.group('WebSocket消息', true);
        logger.debug('WebSocket', '收到私聊消息原始数据', message);
        logger.debug('WebSocket', '消息body', message.body);
        try {
          const messageData = JSON.parse(message.body);
          logger.debug('WebSocket', '解析后的消息数据', messageData);
          logger.debug('WebSocket', '消息类型', messageData.contentType || messageData.type);
          logger.debug('WebSocket', '消息内容', messageData.content);
          logger.groupEnd();
          
          if (this.onMessageCallback) {
            this.onMessageCallback({
              type: 'alone',
              ...messageData
            });
          }
        } catch (parseError) {
          logger.error('WebSocket', '消息解析失败', parseError);
          logger.error('WebSocket', '原始消息', message.body);
        }
      });

      if (subscription) {
        this.subscriptions.set('private_chat', subscription);
        logger.info('WebSocket', '私聊消息订阅成功');
      }
    } catch (subError) {
      logger.error('WebSocket', '私聊消息订阅失败', subError);
    }

    // 订阅已读状态
    logger.info('WebSocket', '订阅已读状态路径', '/user/queue/chat.read');
    this.subscribe(`/user/queue/chat.read`, (message) => {
      logger.debug('WebSocket', '收到已读状态', message);
      this.onMessageCallback && this.onMessageCallback({
        type: 'read',
        ...message
      });
    });

    // 订阅未读消息数量
    logger.info('WebSocket', '订阅未读数量路径', '/user/queue/unread.count');
    this.subscribe(`/user/queue/unread.count`, (message) => {
      logger.debug('WebSocket', '收到未读数量', message);
      this.onMessageCallback && this.onMessageCallback({
        type: 'unread',
        count: message
      });
    });

    // 订阅用户在线状态
    logger.info('WebSocket', '订阅在线状态路径', '/topic/chat.online');
    this.subscribe('/topic/chat.online', (message) => {
      logger.debug('WebSocket', '收到在线状态', message);
      let parsedMessage;
      try {
        parsedMessage = typeof message.body === 'string' ? JSON.parse(message.body) : message.body;
      } catch (parseError) {
        logger.error('WebSocket', '在线状态解析失败', parseError);
        return;
      }
      
      if (parsedMessage.status === 'online') {
        this.onMessageCallback && this.onMessageCallback({
          type: 'online',
          userId: parsedMessage.userId,
          timestamp: parsedMessage.timestamp
        });
      } else if (parsedMessage.status === 'offline') {
        this.onMessageCallback && this.onMessageCallback({
          type: 'offline',
          userId: parsedMessage.userId,
          timestamp: parsedMessage.timestamp
        });
      }
    });

    // 订阅错误消息
    logger.info('WebSocket', '订阅错误消息路径', '/user/queue/chat.error');
    this.subscribe('/user/queue/chat.error', (message) => {
      logger.warn('WebSocket', '收到错误消息', message);
      this.onMessageCallback && this.onMessageCallback({
        type: 'error',
        errorCode: message.errorCode,
        message: message.message,
        timestamp: message.timestamp
      });
    });
    
    logger.info('WebSocket', '所有订阅设置完成');
  }

  /**
   * 发送队列中的消息
   */
  flushMessageQueue() {
    if (!this.messageQueue || this.messageQueue.length === 0) {
      return;
    }
    
    while (this.messageQueue.length > 0) {
      const { destination, message } = this.messageQueue.shift();
      this.send(destination, message);
    }
  }

  /**
   * 检查连接状态
   */
  checkConnection() {
    return this.isConnected && this.stompClient && this.stompClient.connected;
  }

  /**
   * 获取连接状态
   */
  getConnectionState() {
    if (!this.stompClient) return 'CLOSED';
    
    if (this.stompClient.connected) return 'OPEN';
    if (this.isConnecting) return 'CONNECTING';
    return 'CLOSED';
  }

  setOnConnectCallback(callback) {
    this.onConnectCallback = callback;
  }

  setOnDisconnectCallback(callback) {
    this.onDisconnectCallback = callback;
  }

  setOnErrorCallback(callback) {
    this.onErrorCallback = callback;
  }

  setOnMessageCallback(callback) {
    this.onMessageCallback = callback;
  }

  setOnReconnectFailedCallback(callback) {
    this.onReconnectFailedCallback = callback;
  }

  /**
   * 强制重新连接
   */
  async forceReconnect() {
    this.disconnect();
    
    // 检查并刷新token
    if (this.token && isTokenExpired(this.token, this.tokenExpirationBuffer)) {
      await this.refreshTokenAndReconnect();
      return;
    }
    
    setTimeout(() => {
      if (this.userId && this.token) {
        this.connect(this.userId, this.token);
      }
    }, 1000);
  }

  /**
   * 强制重新订阅
   */
  forceResubscribe() {
    if (this.isConnected && this.userId) {
      this.subscriptions.clear();
      this.setupDefaultSubscriptions();
    }
  }

  /**
   * 测试订阅是否真的在工作
   */
  testSubscription() {
    if (!this.stompClient || !this.stompClient.connected) {
      return false;
    }

    const testPath = `/user/${this.userId}/queue/chat.private`;
    
    try {
      const subscription = this.stompClient.subscribe(testPath, (message) => {});
      
      if (subscription) {
        setTimeout(() => {
          subscription.unsubscribe();
        }, 1000);
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return false;
    }
  }

  /**
   * 直接检查STOMP客户端内部状态
   */
  debugStompClient() {
    // 调试方法保留但不输出
  }

  /**
   * 获取订阅状态
   */
  getSubscriptionStatus() {
    let stompSubscriptions = null;
    let subscriptionList = [];
    let stompSubscriptionsSize = 0;
    
    if (this.stompClient) {
      if (this.stompClient.subscriptions) {
        stompSubscriptions = this.stompClient.subscriptions;
      } else if (this.stompClient._subscriptions) {
        stompSubscriptions = this.stompClient._subscriptions;
      } else if (this.stompClient._stompHandler && this.stompClient._stompHandler._subscriptions) {
        stompSubscriptions = this.stompClient._stompHandler._subscriptions;
      }
      
      if (stompSubscriptions) {
        if (stompSubscriptions instanceof Map) {
          subscriptionList = Array.from(stompSubscriptions.keys());
          stompSubscriptionsSize = stompSubscriptions.size;
        } else if (typeof stompSubscriptions === 'object') {
          subscriptionList = Object.keys(stompSubscriptions);
          stompSubscriptionsSize = subscriptionList.length;
        }
      }
    }
    
    return {
      isConnected: this.isConnected,
      userId: this.userId,
      subscriptions: Array.from(this.subscriptions.keys()),
      stompSubscriptions: subscriptionList,
      stompSubscriptionsSize: stompSubscriptionsSize,
      clientConnected: this.stompClient ? this.stompClient.connected : false
    };
  }
}

// 创建单例实例
const stompClient = new StompWebSocketClient();

export default stompClient;
