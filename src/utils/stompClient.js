import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { wsConfig } from '@/config';

/**
 * STOMP WebSocket客户端工具类
 * 支持自动重连、心跳检测、消息队列
 */
class StompWebSocketClient {
  constructor() {
    this.stompClient = null;
    this.url = wsConfig.fullUrl; // 使用配置文件中的WebSocket地址
    this.reconnectInterval = wsConfig.reconnectInterval; // 重连间隔
    this.maxReconnectAttempts = 5; // 最大重连次数
    this.reconnectAttempts = 0;
    this.isConnecting = false;
    this.isConnected = false;
    this.userId = null;
    this.token = null;
    this.messageQueue = []; // 消息队列
    this.subscriptions = new Map(); // 保存订阅对象
    
    // 回调函数
    this.onConnectCallback = null;
    this.onDisconnectCallback = null;
    this.onErrorCallback = null;
    this.onMessageCallback = null;
    this.onReconnectFailedCallback = null;
  }

  /**
   * 连接STOMP WebSocket
   * @param {string} userId 用户ID
   * @param {string} token JWT Token
   */
  connect(userId, token) {
    console.log('STOMP - 连接请求:', { userId, hasToken: !!token, isConnecting: this.isConnecting, isConnected: this.isConnected });
    
    // 如果已经连接，跳过重复连接
    if (this.isConnected) {
      console.log('STOMP WebSocket已连接，跳过重复连接');
      return;
    }
    
    // 如果正在连接中，等待连接完成或超时
    if (this.isConnecting) {
      console.log('STOMP WebSocket正在连接中，等待连接完成...');
      // 等待最多3秒
      let waitTime = 0;
      const maxWait = 3000;
      const checkInterval = 100;
      
      return new Promise((resolve) => {
        const checkConnection = () => {
          if (!this.isConnecting || waitTime >= maxWait) {
            if (this.isConnected) {
              console.log('STOMP WebSocket连接已完成');
              resolve();
            } else {
              console.log('STOMP WebSocket连接超时，开始重新连接');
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

    this.isConnecting = true;
    this.userId = userId;
    this.token = token;

    try {
      console.log('STOMP - 创建SockJS连接:', this.url);
      // 创建SockJS连接，通过URL参数传递Token
      const urlWithToken = `${this.url}?token=${encodeURIComponent(token)}`;
      
      // 配置SockJS选项 - 优先使用HTTP传输
      const sockJSOptions = {
        // xhr-polling (轮询)  xhr-streaming (流式)  websocket (WebSocket)
        transports: ['websocket', 'xhr-streaming', 'xhr-polling'], // 优先使用HTTP传输
        timeout: 10000, // 连接超时
        heartbeat_delay: 25000, // 心跳延迟
        disconnect_delay: 5000 // 断开延迟
      };
      console.log("urlWithToken", urlWithToken, sockJSOptions)
      const socket = new SockJS(urlWithToken, null, sockJSOptions);
      console.log('STOMP - SockJS连接已创建，通过URL参数传递Token');
      
      // 添加SockJS事件监听
      socket.onopen = () => {
        console.log('STOMP - SockJS连接已打开');
      };
      
      socket.onclose = (event) => {
        console.log('STOMP - SockJS连接已关闭:', event);
      };
      
      socket.onerror = (error) => {
        console.error('STOMP - SockJS连接错误:', error);
      };
      
      // 创建STOMP客户端
      console.log('STOMP - 创建STOMP客户端');
      this.stompClient = new Client({
        webSocketFactory: () => socket,
        connectHeaders: {
          Authorization: `Bearer ${token}`,
          'heart-beat': '30000,30000' // 设置30秒心跳间隔
        },
        heartbeatIncoming: 30000, // 30秒心跳间隔
        heartbeatOutgoing: 30000, // 30秒心跳间隔
        debug: (str) => {
          // console.log('STOMP Debug:', str);
        },
        onConnect: (frame) => {
          console.log('STOMP - 连接成功回调，frame:', frame);
          this.handleConnect();
        },
        onStompError: (frame) => {
          console.error('STOMP - STOMP错误:', frame);
          this.handleError(frame);
        },
        onWebSocketClose: (event) => {
          console.log('STOMP - WebSocket关闭:', event);
          this.handleClose(event);
        },
        onWebSocketError: (error) => {
          console.error('STOMP - WebSocket错误:', error);
          this.handleError(error);
        }
      });

      console.log('STOMP - 开始激活连接');
      // 连接
      this.stompClient.activate();

    } catch (error) {
      console.error('STOMP WebSocket连接失败:', error);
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
    
    if (this.stompClient && this.stompClient.connected) {
      this.stompClient.deactivate();
    }
    this.stompClient = null;
  }

  /**
   * 发送消息
   * @param {string} destination 目标地址
   * @param {Object} message 消息对象
   */
  send(destination, message) {
    if (!this.isConnected || !this.stompClient) {
      console.warn('⚠️ WebSocket未连接，消息已加入队列');
      this.messageQueue.push({ destination, message });
      return false;
    }

    try {
      this.stompClient.publish({
        destination: destination,
        body: JSON.stringify(message)
      });
      
      console.log('✅ 消息已发送 →', destination);
      return true;
    } catch (error) {
      console.error('❌ 发送失败:', error);
      this.onErrorCallback && this.onErrorCallback(error);
      return false;
    }
  }

  /**
   * 发送私聊消息
   * @param {string} conversationId 会话ID
   * @param {Object} messageData 消息数据
   */
    sendPrivateMessage(conversationId, messageData) {
      const message = {
        content: messageData.content,
        recvId: messageData.recvId,
        contentType: messageData.contentType || 'text',
        conversationId: conversationId,
        msgSendId: messageData.msgSendId || Date.now(), // 添加前端消息ID，用于去重
        messageStatus: messageData.messageStatus || 'delivered',
        priority: messageData.priority || 'normal'
      };
      
      // 添加可选字段
      if (messageData.replyToId) message.replyToId = messageData.replyToId;
      if (messageData.applicationId) message.applicationId = messageData.applicationId;
      if (messageData.fileName) message.fileName = messageData.fileName;
      if (messageData.fileSize) message.fileSize = messageData.fileSize;
      
      return this.send(`/app/chat.private.${conversationId}`, message);
    }

  /**
   * 发送群聊消息
   * @param {string} groupId 群组ID
   * @param {Object} messageData 消息数据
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
   * @param {string} conversationId 会话ID
   * @param {string} senderId 发送者ID
   * @param {Array|string} messageIds 消息ID（数组或逗号分隔的字符串）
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
    
    console.log('📤 [发送已读标记] 目标:', `/app/chat.read.${conversationId}`);
    console.log('📤 [发送已读标记] 数据:', message);
    
    const result = this.send(`/app/chat.read.${conversationId}`, message);
    
    return result;
  }

  /**
   * 发送输入状态
   * @param {string} conversationId 会话ID
   * @param {boolean} isTyping 是否正在输入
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
   * @param {string} conversationId 会话ID
   * @param {Function} callback 回调函数
   */
  subscribeTypingStatus(conversationId, callback) {
    const destination = `/topic/chat.typing.${conversationId}`;
    console.log('订阅输入状态:', destination);
    
    const subscription = this.subscribe(destination, (message) => {
      console.log('收到输入状态:', message);
      if (callback) {
        callback(message);
      }
      
      // 同时触发全局消息回调
      this.onMessageCallback && this.onMessageCallback({
        type: 'typing',
        ...message
      });
    });
    
    // 保存订阅，便于后续取消
    if (subscription) {
      this.subscriptions.set(`typing_${conversationId}`, subscription);
    }
    
    return subscription;
  }

  /**
   * 取消订阅特定会话的输入状态
   * @param {string} conversationId 会话ID
   */
  unsubscribeTypingStatus(conversationId) {
    const key = `typing_${conversationId}`;
    const subscription = this.subscriptions.get(key);
    
    if (subscription) {
      this.unsubscribe(subscription);
      this.subscriptions.delete(key);
      console.log('已取消输入状态订阅:', conversationId);
    }
  }

  /**
   * 订阅主题
   * @param {string} destination 目标地址
   * @param {Function} callback 回调函数
   */
  subscribe(destination, callback) {
    console.log('STOMP - 尝试订阅:', destination);
    console.log('STOMP - 连接状态:', this.isConnected);
    console.log('STOMP - 客户端状态:', this.stompClient ? this.stompClient.connected : 'null');
    
    if (!this.isConnected || !this.stompClient) {
      console.warn('STOMP WebSocket未连接，无法订阅');
      return null;
    }
    
    if (!this.stompClient.connected) {
      console.warn('STOMP 客户端未连接，无法订阅');
      return null;
    }

    console.log('STOMP - 订阅目标地址:', destination);

    try {
      console.log('STOMP - 开始订阅，目标:', destination);
      console.log('STOMP - 客户端连接状态:', this.stompClient.connected);
      
      const subscription = this.stompClient.subscribe(destination, (message) => {
        console.log('STOMP - 收到消息，目标:', destination);
        console.log('STOMP - 原始消息对象:', message);
        console.log('STOMP - 消息体:', message.body);
        console.log('STOMP - 消息头:', message.headers);
        
        try {
          const data = JSON.parse(message.body);
          console.log('STOMP - 解析后的消息数据:', data);
          callback(data);
        } catch (error) {
          console.error('解析消息失败:', error);
          console.error('原始消息体:', message.body);
        }
      });
      
      console.log('STOMP - 订阅对象创建成功:', subscription);
      console.log('STOMP - 订阅ID:', subscription?.id);
      console.log('STOMP - 订阅目标:', destination);
      
      // 检查订阅是否真的被添加
      console.log('STOMP - 检查订阅状态...');
      // console.log('STOMP - 客户端订阅属性:', Object.keys(this.stompClient));
      
      // 尝试不同的方式访问订阅列表
      // console.log('STOMP - 客户端所有属性:', Object.getOwnPropertyNames(this.stompClient));
      // console.log('STOMP - 客户端原型属性:', Object.getOwnPropertyNames(Object.getPrototypeOf(this.stompClient)));
      
      // 检查STOMP处理器的订阅
      if (this.stompClient._stompHandler) {
        console.log('STOMP - 检查_stompHandler:', this.stompClient._stompHandler);
        console.log('STOMP - _stompHandler属性:', Object.getOwnPropertyNames(this.stompClient._stompHandler));
        
        if (this.stompClient._stompHandler.subscriptions) {
          console.log('STOMP - 通过_stompHandler.subscriptions访问订阅数量:', this.stompClient._stompHandler.subscriptions.size);
          console.log('STOMP - 订阅列表:', Array.from(this.stompClient._stompHandler.subscriptions.keys()));
        }
      }
      
      if (this.stompClient.subscriptions) {
        console.log('STOMP - 通过subscriptions属性访问订阅数量:', this.stompClient.subscriptions.size);
        console.log('STOMP - 订阅列表:', Array.from(this.stompClient.subscriptions.keys()));
      } else if (this.stompClient._subscriptions) {
        console.log('STOMP - 通过_subscriptions属性访问订阅数量:', this.stompClient._subscriptions.size);
        console.log('STOMP - 订阅列表:', Array.from(this.stompClient._subscriptions.keys()));
      } else if (this.stompClient.subscriptionsMap) {
        console.log('STOMP - 通过subscriptionsMap属性访问订阅数量:', this.stompClient.subscriptionsMap.size);
        console.log('STOMP - 订阅列表:', Array.from(this.stompClient.subscriptionsMap.keys()));
      } else {
        console.log('STOMP - 无法访问订阅列表，可能API已更改');
        console.log('STOMP - 尝试访问所有可能的订阅相关属性...');
        
        // 尝试访问所有可能的订阅相关属性
        const possibleProps = ['subscriptions', '_subscriptions', 'subscriptionsMap', '_subscriptionsMap', 'activeSubscriptions'];
        possibleProps.forEach(prop => {
          if (this.stompClient[prop]) {
            console.log(`STOMP - 找到属性 ${prop}:`, this.stompClient[prop]);
          }
        });
      }
      
      return subscription;
    } catch (error) {
      console.error('订阅失败:', error);
      return null;
    }
  }

  /**
   * 取消订阅
   * @param {Object} subscription 订阅对象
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
    console.log('STOMP WebSocket连接成功');
    console.log('STOMP - 用户ID:', this.userId);
    console.log('STOMP - Token存在:', !!this.token);
    this.isConnecting = false;
    this.isConnected = true;
    this.reconnectAttempts = 0;
    
    // 发送队列中的消息
    this.flushMessageQueue();
    
    // 立即设置默认订阅
    console.log('STOMP - 立即设置默认订阅==========');
    this.setupDefaultSubscriptions();
    
    // 触发连接回调
    if (this.onConnectCallback) {
      console.log('STOMP - 触发连接成功回调');
      this.onConnectCallback();
    } else {
      console.warn('STOMP - 没有设置连接成功回调函数');
    }
  }

  /**
   * 处理连接关闭
   */
  handleClose(event) {
    console.log('STOMP WebSocket连接关闭:', event);
    console.log('STOMP - 关闭原因:', event.code, event.reason);
    console.log('STOMP - 是否正常关闭:', event.wasClean);
    
    this.isConnecting = false;
    this.isConnected = false;
    
    // 触发断开连接回调
    this.onDisconnectCallback && this.onDisconnectCallback(event);
    
    // 自动重连 - 只有在非正常关闭时才重连
    if (!event.wasClean && this.reconnectAttempts < this.maxReconnectAttempts) {
      console.log(`STOMP - 连接异常关闭，${this.reconnectInterval}ms后尝试重连 (${this.reconnectAttempts + 1}/${this.maxReconnectAttempts})`);
      this.attemptReconnect();
    } else if (event.wasClean) {
      console.log('STOMP - 连接正常关闭');
    } else {
      console.log('STOMP - 达到最大重连次数，停止重连');
      if (this.onReconnectFailedCallback) {
        this.onReconnectFailedCallback();
      }
    }
  }

  /**
   * 处理连接错误
   */
  handleError(error) {
    console.error('STOMP WebSocket连接错误:', error);
    this.isConnecting = false;
    this.isConnected = false;
    
    // 触发错误回调
    this.onErrorCallback && this.onErrorCallback(error);
  }

  /**
   * 尝试重连
   */
  attemptReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('达到最大重连次数，停止重连');
      this.onReconnectFailedCallback && this.onReconnectFailedCallback();
      return;
    }

    this.reconnectAttempts++;
    console.log(`尝试重连 (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
    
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
      console.error('STOMP - 用户ID为空，无法设置订阅');
      return;
    }

    console.log('STOMP - ============开始设置默认订阅==========');
    console.log('STOMP - 开始设置默认订阅，用户ID:', this.userId);
    console.log('STOMP - 连接状态:', this.isConnected);
    console.log('STOMP - STOMP客户端状态:', this.stompClient ? this.stompClient.connected : 'null');
    console.log('STOMP - STOMP客户端对象:', this.stompClient);

    // 直接执行订阅设置，不延迟
    this.doSetupSubscriptions();
  }

  /**
   * 执行订阅设置
   */
  doSetupSubscriptions() {
    console.log('STOMP - ============开始执行订阅设置==========');
    if (!this.stompClient) {
      console.error('STOMP - STOMP客户端未创建，无法设置订阅');
      return;
    }
    
    // 检查连接状态
    if (!this.isConnected || !this.stompClient.connected) {
      console.error('STOMP - 连接状态为false，无法设置订阅');
      return;
    }

    console.log('STOMP - 开始执行订阅设置==========');
    console.log('STOMP - 客户端状态:', this.stompClient.connected);
    console.log('STOMP - 用户ID:', this.userId);

    // 订阅私聊消息 - 使用与测试文件相同的路径格式
    const subscriptionPath = `/user/queue/chat.private`;
    console.log(`STOMP - 用户${this.userId}订阅路径: ${subscriptionPath}`);
    
    try {
      console.log('STOMP - 开始创建订阅，路径:', subscriptionPath);
      console.log('STOMP - 客户端状态:', this.stompClient.connected);
      console.log('STOMP - 客户端对象:', this.stompClient);
      
      const subscription = this.stompClient.subscribe(subscriptionPath, (message) => {
        console.log('=== STOMP订阅收到消息 ===');
        console.log(`STOMP - 用户${this.userId}收到私聊消息:`, message);
        console.log('STOMP - 消息体:', message.body);
        console.log('STOMP - 消息头:', message.headers);
        
        try {
          // 解析消息体
          const messageData = JSON.parse(message.body);
          console.log(`STOMP - 解析后的消息数据:`, messageData);
          console.log(`STOMP - 消息发送者: ${messageData.sendId}, 接收者: ${messageData.recvId}, 当前用户: ${this.userId}`);
          console.log(`STOMP - 消息内容: ${messageData.content}, 会话ID: ${messageData.conversationId}`);
          console.log('STOMP - 消息回调函数存在:', !!this.onMessageCallback);
          
          if (this.onMessageCallback) {
            console.log('STOMP - 调用消息回调函数');
            this.onMessageCallback({
              type: 'alone',
              ...messageData
            });
          } else {
            console.warn('STOMP - 没有设置消息回调函数');
          }
        } catch (error) {
          console.error('STOMP - 解析消息失败:', error);
          console.error('STOMP - 原始消息:', message);
        }
        console.log('=== STOMP消息处理完成 ===');
      });
      
      console.log('STOMP - 订阅创建结果:', subscription);
      console.log('STOMP - 订阅是否成功:', !!subscription);
      console.log('STOMP - 订阅类型:', typeof subscription);
      console.log('STOMP - 订阅构造函数:', subscription?.constructor?.name);

      if (subscription) {
        console.log('STOMP - 私聊消息订阅成功');
        console.log('STOMP - 订阅对象:', subscription);
        console.log('STOMP - 订阅ID:', subscription.id);
        console.log('STOMP - 订阅方法:', Object.getOwnPropertyNames(subscription));
        
        // 保存订阅对象
        this.subscriptions.set('private_chat', subscription);
        
        // 验证订阅是否真的被添加
        console.log('STOMP - 验证订阅状态...');
        console.log('STOMP - 客户端所有属性:', Object.getOwnPropertyNames(this.stompClient));
        
        // 尝试访问订阅列表
        if (this.stompClient.subscriptions) {
          console.log('STOMP - 订阅列表大小:', this.stompClient.subscriptions.size);
        } else {
          console.log('STOMP - 无法访问订阅列表');
        }
        
        // 检查_stompHandler中的订阅
        if (this.stompClient._stompHandler) {
          console.log('STOMP - _stompHandler存在，检查订阅...');
          if (this.stompClient._stompHandler._subscriptions) {
            const subs = this.stompClient._stompHandler._subscriptions;
            if (subs instanceof Map) {
              console.log('STOMP - _stompHandler._subscriptions大小:', subs.size);
              console.log('STOMP - _stompHandler._subscriptions内容:', Array.from(subs.keys()));
            } else if (typeof subs === 'object') {
              const keys = Object.keys(subs);
              console.log('STOMP - _stompHandler._subscriptions大小:', keys.length);
              console.log('STOMP - _stompHandler._subscriptions内容:', keys);
            }
          } else {
            console.log('STOMP - _stompHandler._subscriptions不存在');
          }
        }
        
        // 延迟检查订阅状态
        setTimeout(() => {
          console.log('STOMP - 延迟检查订阅状态...');
          if (this.stompClient._stompHandler?._subscriptions) {
            const subs = this.stompClient._stompHandler._subscriptions;
            if (subs instanceof Map) {
              console.log('STOMP - 延迟检查_subscriptions大小:', subs.size);
            } else if (typeof subs === 'object') {
              console.log('STOMP - 延迟检查_subscriptions大小:', Object.keys(subs).length);
            }
          }
        }, 1000);
      } else {
        console.error('STOMP - 私聊消息订阅失败');
      }
    } catch (error) {
      console.error('STOMP - 订阅过程中发生错误:', error);
    }

    // 订阅已读状态
    this.subscribe(`/user/queue/chat.read`, (message) => {
      console.log('========================================');
      console.log('📥 [后端推送-已读通知]');
      console.log('返回数据:', JSON.stringify(message, null, 2));
      console.log('========================================');
      
      this.onMessageCallback && this.onMessageCallback({
        type: 'read',
        ...message
      });
    });

    // 订阅未读消息数量
    this.subscribe(`/user/queue/unread.count`, (message) => {
      console.log('收到未读消息数量:', message);
      this.onMessageCallback && this.onMessageCallback({
        type: 'unread',
        count: message
      });
    });

    // 订阅用户在线状态（统一使用 /topic/chat.online）
    this.subscribe('/topic/chat.online', (message) => {
      console.log('🔔 [WebSocket] 收到用户在线状态变化原始消息:', message);
      console.log('🔔 [WebSocket] 消息内容:', message.body);
      
      // 解析消息体
      let parsedMessage;
      try {
        parsedMessage = typeof message.body === 'string' ? JSON.parse(message.body) : message.body;
      } catch (error) {
        console.error('解析在线状态消息失败:', error);
        return;
      }
      
      console.log('🔔 [WebSocket] 解析后的在线状态消息:', parsedMessage);
      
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
    this.subscribe('/user/queue/chat.error', (message) => {
      console.error('收到聊天错误消息:', message);
      this.onMessageCallback && this.onMessageCallback({
        type: 'error',
        errorCode: message.errorCode,
        message: message.message,
        timestamp: message.timestamp
      });
    });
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

  // 设置回调函数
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
  forceReconnect() {
    console.log('STOMP - 强制重新连接');
    this.disconnect();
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
    console.log('STOMP - 强制重新订阅');
    if (this.isConnected && this.userId) {
      // 清除现有订阅
      this.subscriptions.clear();
      
      // 重新设置默认订阅
      this.setupDefaultSubscriptions();
      
      console.log('STOMP - 重新订阅完成');
    } else {
      console.warn('STOMP - 无法重新订阅，连接状态:', this.isConnected, '用户ID:', this.userId);
    }
  }

  /**
   * 测试订阅是否真的在工作
   */
  testSubscription() {
    if (!this.stompClient || !this.stompClient.connected) {
      console.error('STOMP - 客户端未连接，无法测试订阅');
      return false;
    }

    console.log('STOMP - 开始测试订阅功能');
    const testPath = `/user/${this.userId}/queue/chat.private`;
    
    try {
      const subscription = this.stompClient.subscribe(testPath, (message) => {
        console.log('STOMP - 测试订阅收到消息:', message);
      });
      
      if (subscription) {
        console.log('STOMP - 测试订阅创建成功:', subscription);
        console.log('STOMP - 订阅ID:', subscription.id);
        
        // 检查订阅是否真的被添加
        console.log('STOMP - 检查测试订阅状态...');
        if (this.stompClient._stompHandler && this.stompClient._stompHandler._subscriptions) {
          const subs = this.stompClient._stompHandler._subscriptions;
          if (subs instanceof Map) {
            console.log('STOMP - 测试后订阅数量:', subs.size);
          } else if (typeof subs === 'object') {
            console.log('STOMP - 测试后订阅数量:', Object.keys(subs).length);
          }
        }
        
        // 立即取消测试订阅
        setTimeout(() => {
          subscription.unsubscribe();
          console.log('STOMP - 测试订阅已取消');
        }, 1000);
        
        return true;
      } else {
        console.error('STOMP - 测试订阅创建失败');
        return false;
      }
    } catch (error) {
      console.error('STOMP - 测试订阅异常:', error);
      return false;
    }
  }

  /**
   * 直接检查STOMP客户端内部状态
   */
  debugStompClient() {
    console.log('=== STOMP客户端内部状态调试 ===');
    console.log('STOMP - 客户端对象:', this.stompClient);
    console.log('STOMP - 客户端连接状态:', this.stompClient?.connected);
    console.log('STOMP - 客户端所有属性:', Object.getOwnPropertyNames(this.stompClient || {}));
    
    if (this.stompClient?._stompHandler) {
      console.log('STOMP - _stompHandler:', this.stompClient._stompHandler);
      console.log('STOMP - _stompHandler属性:', Object.getOwnPropertyNames(this.stompClient._stompHandler));
      
      // 检查所有可能的订阅相关属性
      const allProps = Object.getOwnPropertyNames(this.stompClient._stompHandler);
      allProps.forEach(prop => {
        const value = this.stompClient._stompHandler[prop];
        if (value && (typeof value === 'object' || typeof value === 'function')) {
          console.log(`STOMP - _stompHandler.${prop}:`, value);
        }
      });
    }
    
    // 检查客户端本身的订阅相关属性
    const clientProps = Object.getOwnPropertyNames(this.stompClient || {});
    clientProps.forEach(prop => {
      if (prop.toLowerCase().includes('subscription') || prop.toLowerCase().includes('sub')) {
        console.log(`STOMP - 客户端.${prop}:`, this.stompClient[prop]);
      }
    });
    
    console.log('=== 调试完成 ===');
  }

  /**
   * 获取订阅状态
   */
  getSubscriptionStatus() {
    let stompSubscriptions = null;
    let subscriptionList = [];
    let stompSubscriptionsSize = 0;
    
    if (this.stompClient) {
      // 尝试不同的方式访问订阅列表
      if (this.stompClient.subscriptions) {
        stompSubscriptions = this.stompClient.subscriptions;
      } else if (this.stompClient._subscriptions) {
        stompSubscriptions = this.stompClient._subscriptions;
      } else if (this.stompClient._stompHandler && this.stompClient._stompHandler._subscriptions) {
        stompSubscriptions = this.stompClient._stompHandler._subscriptions;
      }
      
      if (stompSubscriptions) {
        // 检查是否是Map对象
        if (stompSubscriptions instanceof Map) {
          subscriptionList = Array.from(stompSubscriptions.keys());
          stompSubscriptionsSize = stompSubscriptions.size;
        } else if (typeof stompSubscriptions === 'object') {
          // 如果是普通对象，使用Object.keys()
          subscriptionList = Object.keys(stompSubscriptions);
          stompSubscriptionsSize = subscriptionList.length;
        }
      }
      
      console.log('STOMP - 客户端对象属性:', Object.keys(this.stompClient));
      console.log('STOMP - 客户端连接状态:', this.stompClient.connected);
      
      // 检查_stompHandler中的订阅
      if (this.stompClient._stompHandler) {
        console.log('STOMP - _stompHandler存在');
        console.log('STOMP - _stompHandler对象:', this.stompClient._stompHandler);
        console.log('STOMP - _stompHandler属性:', Object.getOwnPropertyNames(this.stompClient._stompHandler));
        
        if (this.stompClient._stompHandler._subscriptions) {
          const subs = this.stompClient._stompHandler._subscriptions;
          if (subs instanceof Map) {
            console.log('STOMP - _stompHandler._subscriptions大小:', subs.size);
            console.log('STOMP - _stompHandler._subscriptions内容:', Array.from(subs.keys()));
          } else if (typeof subs === 'object') {
            const keys = Object.keys(subs);
            console.log('STOMP - _stompHandler._subscriptions大小:', keys.length);
            console.log('STOMP - _stompHandler._subscriptions内容:', keys);
          }
        } else {
          console.log('STOMP - _stompHandler._subscriptions不存在');
        }
        
        // 检查其他可能的订阅属性
        const possibleSubProps = ['subscriptions', '_subscriptions', 'subscriptionsMap', '_subscriptionsMap', 'activeSubscriptions'];
        possibleSubProps.forEach(prop => {
          if (this.stompClient._stompHandler[prop]) {
            console.log(`STOMP - _stompHandler.${prop}:`, this.stompClient._stompHandler[prop]);
          } else {
            console.log(`STOMP - _stompHandler.${prop}: 不存在`);
          }
        });
      } else {
        console.log('STOMP - _stompHandler不存在');
      }
    }
    
    const status = {
      isConnected: this.isConnected,
      userId: this.userId,
      subscriptions: Array.from(this.subscriptions.keys()),
      stompSubscriptions: subscriptionList,
      stompSubscriptionsSize: stompSubscriptionsSize,
      clientConnected: this.stompClient ? this.stompClient.connected : false
    };
    
    console.log('STOMP - 获取订阅状态:', status);
    
    return status;
  }
}

// 创建单例实例
const stompClient = new StompWebSocketClient();

export default stompClient;
