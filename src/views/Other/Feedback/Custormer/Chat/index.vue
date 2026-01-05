<template>
    <div class="chat-base-box">
        <div class="chat-content">
            <template v-for="(message, index) in messages">
                <!-- 时间显示（简化，只在第一条消息显示） -->
                <div v-if="index === 0" :key="`time-${message.id}`" class="time-item">{{ new Date(message.timestamp).toLocaleString('zh-CN') }}</div>
                
                <!-- AI/客服消息 -->
                <div v-if="message.type === 'bot'" :key="`bot-${message.id}`" class="chat-item left">
                <div class="avatar">
                    <!-- 根据消息来源显示不同的头像：优先使用消息标记，其次使用当前模式 -->
                    <img 
                        v-if="message._isAIMessage !== undefined ? message._isAIMessage : (chatMode === 'ai')" 
                        src="@/assets/images/AI头像@2x.png" 
                        alt="AI智能助手" 
                        onerror="this.src='@/assets/images/客服头像@2x.png'"
                    />
                    <img 
                        v-else 
                        src="@/assets/images/客服头像@2x.png" 
                        alt="人工客服" 
                    />
                </div>
                    <!-- 客服电话卡片 -->
                    <div v-if="message.isPhoneCard" class="chat-card">
                    <div class="phone-box">
                        <div class="phone-top">
                            <div class="phone-icon"></div>
                            <div class="phone-info">
                                <h3>客服电话</h3>
                                <h3>400-835-5782</h3>
                            </div>
                        </div>
                        <div class="phone-tip">
                            <span>工作时间为工作日的9:00-18:00</span>
                            <span>客服高峰期可能会忙，请耐心等待</span>
                        </div>
                            <div class="btn phone-sub-btn" @click="copyPhone">
                            复制电话
                            </div>
                        </div>
                    </div>
                    <!-- 普通文本消息 -->
                    <div v-else class="chat-text formatted-content">
                        <div v-html="formatMessageContent(message.content)"></div>
            </div>
                </div>
                
                <!-- 用户消息 -->
                <div v-else-if="message.type === 'user'" :key="`user-${message.id}`" class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                        <span>{{ message.content }}</span>
            </div>

                </div>
                <div class="qr" v-if="message.qrcode"> 
                   
                    <img src="@/assets/images/客服二维码.png" />
                </div>
            </template>
        </div>
        <div class="chat-edit-box">
            <div class="top">
                <!-- <div class="item" :class="{ select: chatMode === 'human' }" @click="switchMode('human')"> -->
                    <div class="item" :class="{ select: chatMode === 'human' }"   @click="showCustomerlink">
                    <span>人工客服</span>
                </div>
                <div class="item" :class="{ select: chatMode === 'ai' }" @click="switchMode('ai')">
                    <span>AI智能助手</span>
                </div>
                <div class="item" :class="{ select: chatMode === 'phone' }" @click="showPhoneCard">
                    <span>官方客服电话</span>
                </div>
            </div>
            <div class="text-edit">
                <textarea 
                    class="text-ctx" 
                    v-model="inputContent"
                    placeholder="请简短描述你的问题"
                    @keydown.enter.exact.prevent="sendMessage"
                    :disabled="sending"
                ></textarea>
            </div>
            <div class="btn-box">
                <div class="btn sub" @click="sendMessage" :disabled="sending">
                    <img src="@/assets/images/发送 icon@2x.png">
                    {{ sending ? '发送中...' : '发送' }}
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import { aiAPI } from '@/apis/ai'
import { customerServiceAPI } from '@/apis/customerService'
import { chatAPI } from '@/apis/chat'
import { useUserStore } from '@/stores/user'
import stompClient from '@/utils/stompClient'
import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'


// 初始化 Markdown 解析器
const md = new MarkdownIt({
    html: true, // 允许HTML标签
    linkify: true, // 自动识别链接
    breaks: true, // 将换行符转换为 <br>
    typographer: true // 启用一些语言中性的替换 + 引号美化
})

// 消息列表
const messages = ref([
    {
        id: 1,
        type: 'bot',
        content: '您好，我是智能人-畅畅，请问有什么可以帮您？',
        timestamp: new Date().toISOString()
    }
])

// 输入内容
const inputContent = ref('')
const sending = ref(false)

// 聊天模式：ai（AI智能人）或 human（人工客服）
const chatMode = ref('ai')

// 用户Store
const userStore = useUserStore()

// 客服会话相关
const customerServiceSession = ref(null)
const conversationId = ref(null)
const isWebSocketConnected = ref(false)

// AI对话相关
const aiConversationId = ref(null) // AI对话的固定conversationId
const AI_USER_ID = '0' // AI用户的固定ID（使用0作为AI的用户ID）

// 初始化AI对话
const initAIConversation = async () => {
    try {
        const currentUserId = userStore.userInfo?.id || userStore.userInfo?.user?.id
        if (!currentUserId) {
            console.log('🔍 [AI对话] 用户未登录，跳过初始化')
            return
        }

        // 如果已有AI对话ID，直接返回
        if (aiConversationId.value) {
            console.log('🔍 [AI对话] 已存在AI对话ID:', aiConversationId.value)
            return
        }

        console.log('🔍 [AI对话] 初始化AI对话，用户ID:', currentUserId)
        
        // 创建或获取AI对话（使用当前用户ID和AI用户ID）
        const conversationRes = await chatAPI.createConversation(String(currentUserId), AI_USER_ID)
        
        if (conversationRes.code === 200 && conversationRes.data) {
            aiConversationId.value = conversationRes.data.conversationId
            console.log('🔍 [AI对话] AI对话创建/获取成功，conversationId:', aiConversationId.value)
        } else {
            console.error('🔍 [AI对话] 创建AI对话失败:', conversationRes)
            ElMessage.error('初始化AI对话失败，请稍后重试')
        }
    } catch (error) {
        console.error('🔍 [AI对话] 初始化AI对话异常:', error)
        ElMessage.error('初始化AI对话失败: ' + (error.message || '未知错误'))
    }
}

// 滚动到底部
const scrollToBottom = () => {
    nextTick(() => {
        const chatContent = document.querySelector('.chat-content')
        if (chatContent) {
            chatContent.scrollTop = chatContent.scrollHeight
        }
    })
}

// 发送消息
const sendMessage = async () => {
    if (!inputContent.value.trim()) {
        ElMessage.warning('请输入消息内容')
        return
    }

    const userMessage = inputContent.value.trim()
    inputContent.value = ''

    // 如果是AI模式，调用AI接口
    if (chatMode.value === 'ai') {
        // 直接调用sendToAI，由它负责添加用户消息和AI回复
        await sendToAI(userMessage)
    } else {
        // 人工客服模式，发送消息给客服
        await sendToCustomerService(userMessage)
    }
}

// 发送给AI（优化版本，使用后端整合接口）
const sendToAI = async (message) => {
    try {
        sending.value = true
        
        const currentUserId = userStore.userInfo?.id || userStore.userInfo?.user?.id
        if (!currentUserId) {
            ElMessage.warning('请先登录')
            sending.value = false
            return
        }

        // 确保AI对话已初始化
        if (!aiConversationId.value) {
            await initAIConversation()
            if (!aiConversationId.value) {
                ElMessage.error('AI对话初始化失败，请稍后重试')
                sending.value = false
                return
            }
        }

        // 先添加用户消息（临时ID，后续会被数据库返回的真实ID替换）
        const tempUserMessageId = 'temp_' + Date.now()
        messages.value.push({
            id: tempUserMessageId,
            type: 'user',
            content: message,
            timestamp: new Date().toISOString()
        })
        scrollToBottom()
        
        // 显示AI正在输入
        const typingId = 'typing_' + Date.now()
        messages.value.push({
            id: typingId,
            type: 'bot',
            content: '正在思考中...',
            timestamp: new Date().toISOString(),
            isTyping: true
        })
        scrollToBottom()

        // 使用优化接口：发送消息并获取AI回复（后端自动保存用户消息、调用AI、保存AI回复）
        const userMessageData = {
            content: message,
            recvId: AI_USER_ID,
            contentType: 'text',
            conversationId: aiConversationId.value,
            sendId: String(currentUserId)
        }
        
        const res = await chatAPI.sendMessageAndGetAIReply(userMessageData)
        
        // 移除"正在思考"消息
        const typingIndex = messages.value.findIndex(m => m.id === typingId)
        if (typingIndex !== -1) {
            messages.value.splice(typingIndex, 1)
        }

        if (res.code === 200 && res.data) {
            // 更新用户消息ID和时间戳
            const userMessage = res.data.userMessage
            if (userMessage) {
                const userMessageIndex = messages.value.findIndex(m => m.id === tempUserMessageId)
                if (userMessageIndex !== -1) {
                    messages.value[userMessageIndex].id = userMessage.id
                    if (userMessage.timestamp) {
                        messages.value[userMessageIndex].timestamp = userMessage.timestamp
                    } else if (userMessage.createTime) {
                        messages.value[userMessageIndex].timestamp = userMessage.createTime
                    }
                } else {
                    // 如果找不到临时消息，检查是否已存在（可能是WebSocket推送的）
                    const existingMessage = messages.value.find(m => 
                        m.id === userMessage.id || 
                        (m.type === 'user' && m.content === message && 
                         Math.abs(new Date(m.timestamp).getTime() - new Date(userMessage.timestamp || userMessage.createTime || Date.now()).getTime()) < 5000)
                    )
                    if (!existingMessage) {
                        // 如果不存在，添加用户消息
                        messages.value.push({
                            id: userMessage.id,
                            type: 'user',
                            content: message,
                            timestamp: userMessage.timestamp || userMessage.createTime || new Date().toISOString()
                        })
                    }
                }
            }
            
            // 添加AI回复（检查是否已存在，避免重复）
            const aiReply = res.data.aiReply
            if (aiReply && aiReply.content) {
                // 检查是否已存在相同的AI回复（可能是WebSocket推送的）
                const existingAiMessage = messages.value.find(m => 
                    m.id === aiReply.id || 
                    (m.type === 'bot' && m.content === aiReply.content && 
                     m._isAIMessage && 
                     Math.abs(new Date(m.timestamp).getTime() - new Date(aiReply.timestamp || aiReply.createTime || Date.now()).getTime()) < 5000)
                )
                if (!existingAiMessage) {
                    const aiMessage = {
                        id: aiReply.id || Date.now(),
                        type: 'bot',
                        content: aiReply.content,
                        timestamp: aiReply.timestamp || aiReply.createTime || new Date().toISOString(),
                        _isAIMessage: true // 标记为AI消息，用于显示正确的头像
                    }
                    messages.value.push(aiMessage)
                }
            } else {
                // 如果没有AI回复，显示默认消息
                messages.value.push({
                    id: Date.now(),
                    type: 'bot',
                    content: '抱歉，我暂时无法回答这个问题，请稍后再试或联系人工客服。',
                    timestamp: new Date().toISOString(),
                    _isAIMessage: true
                })
            }
        } else {
            ElMessage.error(res.message || 'AI回复失败')
            
            // 移除临时用户消息（如果保存失败）
            const userMessageIndex = messages.value.findIndex(m => m.id === tempUserMessageId)
            if (userMessageIndex !== -1) {
                messages.value.splice(userMessageIndex, 1)
            }
            
            messages.value.push({
                id: Date.now(),
                type: 'bot',
                content: '抱歉，我暂时无法回答这个问题，请稍后再试或联系人工客服。',
                timestamp: new Date().toISOString(),
                _isAIMessage: true
            })
        }
    } catch (error) {
        console.error('AI回复失败:', error)
        ElMessage.error(error.message || 'AI回复失败')
        
        // 移除"正在思考"消息
        const typingIndex = messages.value.findIndex(m => m.isTyping)
        if (typingIndex !== -1) {
            messages.value.splice(typingIndex, 1)
        }
        
        // 移除临时用户消息
        const userMessageIndex = messages.value.findIndex(m => String(m.id).startsWith('temp_'))
        if (userMessageIndex !== -1) {
            messages.value.splice(userMessageIndex, 1)
        }
        
        messages.value.push({
            id: Date.now(),
            type: 'bot',
            content: '抱歉，我暂时无法回答这个问题，请稍后再试或联系人工客服。',
            timestamp: new Date().toISOString(),
            _isAIMessage: true
        })
    } finally {
        sending.value = false
        scrollToBottom()
    }
}

//人工客服
const showCustomerlink = () => {
    chatMode.value = 'human'
    messages.value.push({
        
        id: Date.now(),
        type: 'bot',
        content: '扫码联系客服',
        timestamp: new Date().toISOString(),
        qrcode : true
    
    })
}

// 外部调用：发送问题（从BotHelp组件触发）
const sendQuestion = (question) => {
    inputContent.value = question
    sendMessage()
}

// 切换聊天模式
const switchMode = async (mode) => {
    if (mode === chatMode.value) {
        return
    }
    
    const oldMode = chatMode.value
    chatMode.value = mode
    
    if (mode === 'human') {
        // 切换到人工客服模式，初始化客服会话
        // 确保WebSocket回调已设置
        await initCustomerServiceSession()
    } else if (mode === 'ai') {
        // 切换到AI模式，初始化AI会话并加载历史
        // AI模式不需要WebSocket消息回调（使用HTTP请求）
        // 回调函数内部会检查模式，所以不需要清除回调
        await initAIConversation()
        await loadChatHistory()
    }
}

// 轮询检查会话状态（用于等待客服分配）
let sessionCheckInterval = null

// 初始化客服会话
const initCustomerServiceSession = async () => {
    try {
        const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id
        if (!userId) {
            ElMessage.warning('请先登录')
            return
        }

        // 检查是否已有服务中的会话
        let session = null
        try {
            const sessionsRes = await customerServiceAPI.getSessionsByUserId(userId, 'SERVING')
            if (sessionsRes.code === 200 && sessionsRes.data && sessionsRes.data.length > 0) {
                session = sessionsRes.data[0]
                ElMessage.success('已连接到客服，可以开始对话')
            }
        } catch (error) {
            console.log('检查现有会话失败:', error)
        }

        // 如果没有现有会话，检查是否有等待中的会话
        if (!session) {
            try {
                const waitingRes = await customerServiceAPI.getSessionsByUserId(userId, 'WAITING')
                if (waitingRes.code === 200 && waitingRes.data && waitingRes.data.length > 0) {
                    session = waitingRes.data[0]
                    ElMessage.info('您的咨询正在排队中，客服会尽快为您服务')
                }
            } catch (error) {
                console.log('检查等待会话失败:', error)
            }
        }

        // 如果没有现有会话，创建新的客服会话（后端会自动分配客服）
        if (!session) {
            ElMessage.info('正在为您连接客服...')
            const res = await customerServiceAPI.createSession({
                userId: userId,
                priority: 'NORMAL',
                initialMessage: '您好，我需要帮助'
            })

            if (res.code === 200 && res.data) {
                session = res.data
                // 后端会自动尝试分配客服，如果立即分配成功，状态为SERVING
                if (session.sessionStatus === 'SERVING') {
                    ElMessage.success('客服已分配，可以开始对话')
                } else {
                    ElMessage.info('客服会话创建成功，正在为您分配客服...')
                    // 开始轮询检查会话状态
                    startSessionStatusCheck(session.id)
                }
            } else {
                ElMessage.error(res.message || '创建客服会话失败')
                return
            }
        } else if (session.sessionStatus === 'WAITING') {
            // 如果已有等待中的会话，开始轮询检查
            startSessionStatusCheck(session.id)
        }

        // 保存会话信息
        customerServiceSession.value = session
        conversationId.value = session.conversationId

        // 初始化WebSocket连接
        await initWebSocket()

        // 加载聊天历史
        if (conversationId.value) {
            await loadChatHistory()
        }
    } catch (error) {
        console.error('初始化客服会话失败:', error)
        ElMessage.error('连接客服失败，请稍后重试')
    }
}

// 开始轮询检查会话状态
const startSessionStatusCheck = (sessionId) => {
    // 清除之前的定时器
    if (sessionCheckInterval) {
        clearInterval(sessionCheckInterval)
    }

    let checkCount = 0
    const maxChecks = 30 // 最多检查30次（约1分钟）
    
    sessionCheckInterval = setInterval(async () => {
        try {
            checkCount++
            
            // 通过会话ID获取最新会话信息
            const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id
            const sessionsRes = await customerServiceAPI.getSessionsByUserId(userId, 'SERVING')
            
            if (sessionsRes.code === 200 && sessionsRes.data && sessionsRes.data.length > 0) {
                const updatedSession = sessionsRes.data.find(s => s.id === sessionId)
                if (updatedSession && updatedSession.sessionStatus === 'SERVING') {
                    // 客服已分配
                    clearInterval(sessionCheckInterval)
                    sessionCheckInterval = null
                    
                    // 更新会话信息
                    customerServiceSession.value = updatedSession
                    conversationId.value = updatedSession.conversationId
                    
                    ElMessage.success('客服已分配，可以开始对话')
                    
                    // 重新加载聊天历史（可能包含客服的欢迎消息）
                    await loadChatHistory()
                    
                    // 重新设置回调并订阅消息
                    setupMessageCallback()
                    subscribeToMessages()
                    return
                }
            }
            
            // 如果超过最大检查次数，停止轮询
            if (checkCount >= maxChecks) {
                clearInterval(sessionCheckInterval)
                sessionCheckInterval = null
                ElMessage.warning('客服分配超时，您可以继续发送消息，客服上线后会看到')
            }
        } catch (error) {
            console.error('检查会话状态失败:', error)
            // 出错时也停止轮询，避免无限重试
            if (checkCount >= maxChecks) {
                clearInterval(sessionCheckInterval)
                sessionCheckInterval = null
            }
        }
    }, 2000) // 每2秒检查一次
}

// 停止轮询检查
const stopSessionStatusCheck = () => {
    if (sessionCheckInterval) {
        clearInterval(sessionCheckInterval)
        sessionCheckInterval = null
    }
}

// 初始化WebSocket连接
const initWebSocket = async () => {
    const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id
    const token = userStore.getToken()

    if (!userId || !token) {
        console.log('🔍 [企业端] 用户ID或Token不存在，跳过WebSocket连接')
        return
    }

    console.log('🔍 [企业端] 初始化WebSocket连接，userId:', userId)

    // 如果已经连接，设置回调并订阅
    if (stompClient.isConnected) {
        console.log('🔍 [企业端] WebSocket已连接，设置回调')
        isWebSocketConnected.value = true
        setupMessageCallback()
        subscribeToMessages()
        return
    }

    // 连接WebSocket
    console.log('🔍 [企业端] 开始连接WebSocket')
    stompClient.connect(userId, token)

    // 等待连接完成
    const checkConnection = setInterval(() => {
        if (stompClient.isConnected) {
            console.log('🔍 [企业端] WebSocket连接成功')
            clearInterval(checkConnection)
            isWebSocketConnected.value = true
            setupMessageCallback()
            subscribeToMessages()
        }
    }, 100)
    
    // 5秒后停止检查
    setTimeout(() => {
        clearInterval(checkConnection)
        if (!stompClient.isConnected) {
            console.warn('🔍 [企业端] WebSocket连接超时')
        }
    }, 5000)
}

// 消息处理标志，防止重复处理
let isProcessingMessage = false
const messageProcessingSet = new Set() // 用于跟踪正在处理的消息ID

// 设置消息回调（避免被其他组件覆盖）
const setupMessageCallback = () => {
    console.log('🔍 [客服消息] 设置消息回调')
    
    // 直接设置回调函数，不调用原始回调，避免重复处理
    // 注意：如果其他组件也需要处理消息，应该在组件卸载时清理回调
    stompClient.setOnMessageCallback((message) => {
        // 防止重复处理：如果正在处理消息，跳过
        if (isProcessingMessage) {
            console.log('🔍 [客服消息] 正在处理消息，跳过本次回调')
            return
        }
        
        // 生成消息唯一标识（用于去重）
        let messageKey = null
        try {
            const messageData = typeof message === 'string' ? JSON.parse(message) : message
            // 使用消息ID + 内容 + 时间戳作为唯一标识
            messageKey = `${messageData.id || 'no-id'}_${messageData.content?.substring(0, 50) || 'no-content'}_${messageData.timestamp || Date.now()}`
        } catch (e) {
            messageKey = `unknown_${Date.now()}_${Math.random()}`
        }
        
        // 如果该消息正在处理中，跳过
        if (messageProcessingSet.has(messageKey)) {
            console.log('🔍 [客服消息] 消息正在处理中，跳过重复处理', {
                messageKey: messageKey.substring(0, 50)
            })
            return
        }
        
        // 标记消息正在处理
        isProcessingMessage = true
        messageProcessingSet.add(messageKey)
        
        try {
        // 只处理人工客服模式的消息
        // handleCustomerServiceMessage 内部会检查模式
        handleCustomerServiceMessage(message)
        } finally {
            // 处理完成后，延迟清除标记（避免快速重复消息）
            setTimeout(() => {
                isProcessingMessage = false
                messageProcessingSet.delete(messageKey)
                // 限制Set大小，避免内存泄漏
                if (messageProcessingSet.size > 100) {
                    const firstKey = messageProcessingSet.values().next().value
                    messageProcessingSet.delete(firstKey)
                }
            }, 1000) // 1秒后清除标记
        }
    })
    console.log('🔍 [客服消息] 消息回调已设置')
}

// 订阅消息
const subscribeToMessages = () => {
    if (!conversationId.value) {
        console.log('🔍 [企业端] conversationId为空，跳过订阅')
        return
    }

    console.log('🔍 [企业端] ========== 订阅消息检查 ==========')
    console.log('🔍 [企业端] conversationId:', conversationId.value)
    console.log('🔍 [企业端] WebSocket连接状态:', stompClient.isConnected)
    console.log('🔍 [企业端] 订阅路径: /user/queue/chat.private')
    console.log('🔍 [企业端] 回调函数存在:', !!stompClient.onMessageCallback)
    console.log('🔍 [企业端] ===================================')
    
    // 注意：stompClient.js 中已经默认订阅了 /user/queue/chat.private
    // 并且会调用 setOnMessageCallback 设置的回调函数
    // 所以这里不需要重复订阅，只需要确保回调函数已设置即可
}

// 处理客服消息
const handleCustomerServiceMessage = (message) => {
    try {
        // 只在人工客服模式下处理消息，避免与AI模式混淆
        if (chatMode.value !== 'human') {
            console.log('🔍 [客服消息] 当前不是人工客服模式，跳过处理')
            return
        }
        
        console.log('🔍 [客服消息] 收到WebSocket消息:', message)
        
        // 解析消息
        let messageData
        if (typeof message === 'string') {
            messageData = JSON.parse(message)
        } else if (message.type === 'alone') {
            // 如果消息已经包装了类型，直接使用
            messageData = message
        } else {
            messageData = message
        }
        
        // 获取当前用户ID（多种方式尝试）
        const currentUserId = userStore.userInfo?.id || userStore.userInfo?.user?.id
        const currentUserIdStr = currentUserId ? String(currentUserId) : null
        
        console.log('🔍 [客服消息] 解析后的消息数据:', {
            conversationId: messageData.conversationId,
            currentConversationId: conversationId.value,
            sendId: messageData.sendId,
            recvId: messageData.recvId,
            currentUserId: currentUserIdStr,
            content: messageData.content?.substring(0, 50)
        })
        
        // 检查是否是当前会话的消息
        if (messageData.conversationId !== conversationId.value) {
            console.log('🔍 [客服消息] 消息不属于当前会话，跳过')
            return
        }
        
            // 检查是否是自己发送的消息（避免重复显示）
        // 后端会强制设置sendId为当前认证用户，所以如果sendId等于currentUserId，就是自己发送的
        // 同时也要检查recvId，如果recvId等于currentUserId，说明这是别人发给我的消息
        const sendIdStr = messageData.sendId ? String(messageData.sendId) : null
        const recvIdStr = messageData.recvId ? String(messageData.recvId) : null
        
        // 判断是否是自己发送的消息：
        // 1. sendId 等于 currentUserId（最直接）
        // 2. 或者 recvId 不等于 currentUserId 且消息内容匹配最近发送的消息（兜底判断）
        let isOwn = false
        if (currentUserIdStr && sendIdStr) {
            isOwn = sendIdStr === currentUserIdStr
        }
        
        // 如果sendId判断失败，尝试通过conversationId和recvId判断
        // 如果recvId不等于currentUserId，说明这是别人发给我的消息，不是我自己发送的
        if (!isOwn && currentUserIdStr && recvIdStr) {
            // 如果recvId等于currentUserId，说明这是别人发给我的消息
            // 如果recvId不等于currentUserId，可能是系统消息或其他情况
            // 但为了安全，我们只处理明确是自己发送的消息
        }
        
        // 额外检查：如果消息内容匹配最近发送的消息，且时间很近，也认为是自己发送的
        if (!isOwn && messageData.content) {
            const recentUserMessage = messages.value
                .filter(m => m.type === 'user')
                .slice(-3) // 检查最近3条用户消息
                .find(m => m.content === messageData.content)
            
            if (recentUserMessage) {
                const timeDiff = Math.abs(
                    new Date(recentUserMessage.timestamp).getTime() - 
                    new Date(messageData.timestamp || messageData.createTime || 0).getTime()
                )
                // 如果时间差在5秒内，且内容相同，认为是自己发送的消息
                if (timeDiff < 5000) {
                    console.log('🔍 [客服消息] 通过内容匹配判断为自己发送的消息', {
                        content: messageData.content?.substring(0, 30),
                        timeDiff
                    })
                    isOwn = true
                }
            }
        }
            
            if (isOwn) {
            console.log('🔍 [客服消息] 是自己发送的消息，检查是否需要更新ID', {
                messageId: messageData.id,
                content: messageData.content?.substring(0, 30)
            })
            // 如果是自己发送的消息，尝试更新已显示消息的ID（使用数据库返回的真实ID）
            if (messageData.id) {
                // 查找最后一条匹配的用户消息（可能是临时ID）
                let userMessageIndex = -1
                for (let i = messages.value.length - 1; i >= 0; i--) {
                    const m = messages.value[i]
                    // 匹配条件：用户消息 + 内容相同 + (临时ID 或 ID不同)
                    if (m.type === 'user' && 
                        m.content === messageData.content && 
                        (String(m.id).startsWith('temp_cs_') || m.id !== messageData.id)) {
                        userMessageIndex = i
                        break
                    }
                }
                if (userMessageIndex !== -1) {
                    // 更新消息ID和时间戳
                    messages.value[userMessageIndex].id = messageData.id
                    if (messageData.timestamp) {
                        messages.value[userMessageIndex].timestamp = messageData.timestamp
                    }
                    console.log('🔍 [客服消息] 已更新用户消息ID:', messageData.id)
                } else {
                    console.log('🔍 [客服消息] 未找到匹配的用户消息，可能已更新或不存在')
                }
            }
            return // 自己发送的消息已经在发送时添加了，不需要重复显示
        }
        
        // 如果不是自己发送的消息，且接收者不是当前用户，也跳过（可能是系统消息或其他）
        if (recvIdStr && currentUserIdStr && recvIdStr !== currentUserIdStr) {
            console.log('🔍 [客服消息] 消息接收者不是当前用户，跳过', {
                recvId: recvIdStr,
                currentUserId: currentUserIdStr
            })
            return
        }

        // 检查消息是否已存在（去重）- 优先基于消息ID和内容
        const existingMessage = messages.value.find(msg => {
            // 1. 优先基于消息ID去重（最可靠）
            if (messageData.id && msg.id === messageData.id) {
                return true
            }
            
            // 2. 基于数据库ID去重（如果消息有_dbId字段）
            if (messageData.id && msg._dbId === messageData.id) {
                return true
            }
            if (msg.id && messageData.id && String(msg.id) === String(messageData.id)) {
                return true
            }
            
            // 3. 基于内容、发送者、会话ID和时间戳去重（10秒内认为是重复）
            // 对于客服回复消息（type === 'bot'），使用更严格的去重
            if (msg.type === 'bot' && messageData.content &&
                msg.content === messageData.content &&
                String(msg._sendId || msg.sendId || '') === String(messageData.sendId)) {
                const timeDiff = Math.abs(
                    new Date(msg.timestamp).getTime() - 
                    new Date(messageData.timestamp || messageData.createTime || 0).getTime()
                )
                // 增加到10秒，避免网络延迟导致的重复
                if (timeDiff < 10000) {
                    console.log('🔍 [客服消息] 通过内容+时间戳匹配到重复消息', {
                        timeDiff,
                        content: messageData.content?.substring(0, 30)
                    })
                    return true
                }
            }
            
            // 4. 额外检查：如果消息内容完全相同，且时间戳非常接近（3秒内），也认为是重复
            if (msg.content === messageData.content &&
                msg.type === 'bot' &&
                String(msg._sendId || msg.sendId || '') === String(messageData.sendId)) {
                const timeDiff = Math.abs(
                    new Date(msg.timestamp).getTime() - 
                    new Date(messageData.timestamp || messageData.createTime || 0).getTime()
                )
                if (timeDiff < 3000) {
                    console.log('🔍 [客服消息] 通过严格内容匹配到重复消息', {
                        timeDiff,
                        content: messageData.content?.substring(0, 30)
                    })
                    return true
                }
            }
            
            return false
        })
        
        if (existingMessage) {
            console.log('🔍 [客服消息] 消息已存在，跳过（去重）', {
                messageId: messageData.id,
                existingId: existingMessage.id,
                existingDbId: existingMessage._dbId,
                content: messageData.content?.substring(0, 30),
                existingContent: existingMessage.content?.substring(0, 30)
            })
            return
        }

        console.log('🔍 [客服消息] 添加客服回复消息到列表')
        // 添加客服回复消息，使用数据库返回的真实ID和时间戳
        messages.value.push({
            id: messageData.id || Date.now(),
            type: 'bot',
            content: messageData.content,
            timestamp: messageData.timestamp || messageData.createTime || new Date().toISOString(),
            // 保存原始数据用于去重
            _dbId: messageData.id,
            _sendId: messageData.sendId,
            _isAIMessage: false // 标记为人工客服消息，用于显示正确的头像
        })
            scrollToBottom()
    } catch (error) {
        console.error('🔍 [客服消息] 处理客服消息失败:', error, message)
    }
}

// 发送消息给客服
const sendToCustomerService = async (message) => {
    try {
        sending.value = true

        // 确保当前是人工客服模式
        if (chatMode.value !== 'human') {
            console.warn('🔍 [客服消息] 当前不是人工客服模式，跳过发送')
            sending.value = false
            return
        }

        // 如果没有会话，先初始化
        if (!customerServiceSession.value || !conversationId.value) {
            await initCustomerServiceSession()
            // 等待一下让会话创建完成
            await new Promise(resolve => setTimeout(resolve, 500))
        }

        if (!conversationId.value) {
            ElMessage.error('客服会话未创建，请稍后重试')
            sending.value = false
            return
        }

        // 获取当前用户ID和接收者ID（客服用户ID）
        const currentUserId = userStore.userInfo?.id || userStore.userInfo?.user?.id
        let recvId = customerServiceSession.value?.staffUserId

        // 如果没有客服，尝试从会话中获取（可能客服刚分配）
        if (!recvId && customerServiceSession.value) {
            // 重新获取会话信息
            try {
                const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id
                const sessionsRes = await customerServiceAPI.getSessionsByUserId(userId, 'SERVING')
                if (sessionsRes.code === 200 && sessionsRes.data && sessionsRes.data.length > 0) {
                    const updatedSession = sessionsRes.data.find(s => s.conversationId === conversationId.value)
                    if (updatedSession && updatedSession.staffUserId) {
                        customerServiceSession.value = updatedSession
                        recvId = updatedSession.staffUserId
                    }
                }
            } catch (error) {
                console.log('获取会话信息失败:', error)
            }
        }

        // 构建消息数据
        // 注意：不设置 recvId 的fallback值，让后端从 conversationId 中解析
        // 这样可以确保 recvId 和 recvRole 正确设置（从会话ID格式：userId1_userId2_clientType1_clientType2）
        const messageData = {
            content: message,
            // 如果前端能获取到客服ID，则提供；否则不设置recvId，让后端从conversationId中解析
            ...(recvId && { recvId: recvId }), // 只有当recvId存在时才设置
            contentType: 'text',
            conversationId: conversationId.value
        }

        console.log('🔍 [客服消息] 准备发送消息:', {
            conversationId: conversationId.value,
            currentUserId: currentUserId,
            recvId: messageData.recvId || '(未设置，将由后端从conversationId解析)',
            session: customerServiceSession.value,
            messageData: messageData
        })

        // 先显示用户消息（使用临时ID，后续会被WebSocket返回的真实ID替换）
        const tempUserMessageId = 'temp_cs_' + Date.now()
        messages.value.push({
            id: tempUserMessageId,
            type: 'user',
            content: message,
            timestamp: new Date().toISOString()
        })
        scrollToBottom()

        // 通过WebSocket发送消息（会自动保存到数据库）
        if (stompClient.isConnected) {
            console.log('🔍 [客服消息] 通过WebSocket发送消息:', conversationId.value, messageData)
            const success = stompClient.sendPrivateMessage(conversationId.value, messageData)
            if (success) {
                // 消息已通过WebSocket发送并保存到数据库
                // WebSocket会通过回调返回消息，我们会在handleCustomerServiceMessage中更新消息ID
                if (!recvId) {
                    ElMessage.info('消息已保存，客服分配后会看到')
                } else {
                    // 静默成功，不显示提示（避免频繁提示）
                }
            } else {
                ElMessage.warning('消息发送失败，请检查网络连接')
            }
        } else {
            ElMessage.warning('WebSocket未连接，正在尝试连接...')
            await initWebSocket()
            // 重试发送
            if (stompClient.isConnected) {
                const success = stompClient.sendPrivateMessage(conversationId.value, messageData)
                if (success) {
                    if (!recvId) {
                        ElMessage.info('消息已保存，客服分配后会看到')
                    }
                } else {
                    ElMessage.warning('消息发送失败')
                }
            } else {
                ElMessage.error('WebSocket连接失败，请刷新页面重试')
            }
        }
    } catch (error) {
        console.error('发送消息给客服失败:', error)
        ElMessage.error('发送消息失败: ' + (error.message || '未知错误'))
    } finally {
        sending.value = false
    }
}

// 加载聊天历史
const loadChatHistory = async () => {
    // 根据当前模式选择conversationId
    let targetConversationId = null
    if (chatMode.value === 'ai') {
        // AI模式：使用AI对话的conversationId
        await initAIConversation()
        targetConversationId = aiConversationId.value
    } else {
        // 人工客服模式：使用客服会话的conversationId
        targetConversationId = conversationId.value
    }

    if (!targetConversationId) {
        console.log('🔍 [加载历史] conversationId为空，跳过加载')
        return
    }

    try {
        console.log('🔍 [加载历史] 加载聊天历史，conversationId:', targetConversationId, '模式:', chatMode.value)
        const res = await chatAPI.getChatHistory(targetConversationId, 1, 50)
        if (res.code === 200 && res.data && res.data.records) {
            const currentUserId = userStore.userInfo?.id || userStore.userInfo?.user?.id
            
            // 转换消息格式，使用数据库返回的真实ID和时间戳
            const historyMessages = res.data.records
                .map(msg => {
                    // 判断消息类型：用户发送的或AI发送的
                    // 注意：由于后端接口会强制设置sendId为当前用户ID，所以需要通过recvId来判断
                    const sendIdStr = String(msg.sendId || '')
                    const recvIdStr = String(msg.recvId || '')
                    const currentUserIdStr = String(currentUserId || '')
                    const aiUserIdStr = String(AI_USER_ID)
                    
                    let messageType = 'bot' // 默认为bot
                    
                    // 在AI对话模式下，判断逻辑：
                    if (chatMode.value === 'ai') {
                        // 1. 如果sendId是AI_USER_ID，肯定是AI消息
                        if (sendIdStr === aiUserIdStr || sendIdStr === 'AI' || sendIdStr === '0') {
                            messageType = 'bot'
                        }
                        // 2. 如果sendId是当前用户ID，且recvId是AI_USER_ID，说明是用户发送的消息
                        else if (sendIdStr === currentUserIdStr && (recvIdStr === aiUserIdStr || recvIdStr === '0')) {
                            messageType = 'user'
                        }
                        // 3. 如果sendId是当前用户ID，且recvId也是当前用户ID，说明是AI发送的消息（后端强制设置了sendId）
                        else if (sendIdStr === currentUserIdStr && recvIdStr === currentUserIdStr) {
                            messageType = 'bot'
                        }
                        // 4. 其他情况，默认显示为bot
                        else {
                            messageType = 'bot'
                        }
                    } else {
                        // 人工客服模式下，使用原有逻辑
                        messageType = sendIdStr === currentUserIdStr ? 'user' : 'bot'
                    }
                    
                    console.log('🔍 [加载历史] 消息类型判断:', {
                        messageId: msg.id,
                        sendId: sendIdStr,
                        recvId: recvIdStr,
                        currentUserId: currentUserIdStr,
                        aiUserId: aiUserIdStr,
                        chatMode: chatMode.value,
                        messageType,
                        content: msg.content?.substring(0, 20)
                    })
                    
                    // 判断是否为AI消息（用于显示正确的头像）
                    const isAIMessage = (sendIdStr === aiUserIdStr || sendIdStr === 'AI' || sendIdStr === '0') ||
                                       (sendIdStr === currentUserIdStr && recvIdStr === currentUserIdStr && chatMode.value === 'ai')
                    
                    return {
                        id: msg.id, // 使用数据库返回的真实ID
                        type: messageType, // 根据判断结果显示为user或bot
                        content: msg.content,
                        timestamp: msg.timestamp || msg.createTime || new Date().toISOString(),
                        // 保存原始消息数据，用于去重
                        _dbId: msg.id,
                        _sendId: msg.sendId,
                        _recvId: msg.recvId,
                        // 标记消息来源（AI或人工客服），用于显示正确的头像
                        _isAIMessage: messageType === 'bot' ? isAIMessage : false
                    }
                })
                .sort((a, b) => {
                    // 按时间升序排序
                    const timeA = new Date(a.timestamp).getTime()
                    const timeB = new Date(b.timestamp).getTime()
                    return timeA - timeB
                })

            // 如果有历史消息，进行去重合并
            if (historyMessages.length > 0) {
                // 获取当前已显示的消息ID集合（用于去重）
                const existingMessageIds = new Set(
                    messages.value
                        .filter(m => m.id && typeof m.id === 'number') // 只考虑数据库ID
                        .map(m => m.id)
                )
                
                // 过滤掉已存在的消息（基于数据库ID）
                const newMessages = historyMessages.filter(msg => 
                    !existingMessageIds.has(msg.id)
                )
                
                // 检查是否已有欢迎消息
                const hasWelcomeMessage = messages.value.some(m => 
                    m.type === 'bot' && (m.content.includes('智能人-畅畅') || m.content.includes('客服'))
                )
                
                if (chatMode.value === 'ai') {
                    // AI模式：合并历史消息和当前消息
                    if (newMessages.length > 0) {
                        // 如果有新消息，合并到现有消息列表
                        const allMessages = [...messages.value, ...newMessages]
                        // 去重：基于ID
                        const uniqueMessages = []
                        const seenIds = new Set()
                        for (const msg of allMessages) {
                            // 如果是数据库消息（有数字ID），使用ID去重
                            if (msg.id && typeof msg.id === 'number') {
                                if (!seenIds.has(msg.id)) {
                                    seenIds.add(msg.id)
                                    uniqueMessages.push(msg)
                                }
                            } else {
                                // 临时消息（如欢迎消息），保留
                                uniqueMessages.push(msg)
                            }
                        }
                        // 按时间排序
                        uniqueMessages.sort((a, b) => {
                            const timeA = new Date(a.timestamp).getTime()
                            const timeB = new Date(b.timestamp).getTime()
                            return timeA - timeB
                        })
                        
                        // 如果没有欢迎消息，在开头添加
                        if (!hasWelcomeMessage) {
                            uniqueMessages.unshift({
                                id: 'welcome_ai',
                                type: 'bot',
                                content: '您好，我是智能人-畅畅，请问有什么可以帮您？',
                                timestamp: new Date().toISOString()
                            })
                        }
                        
                        messages.value = uniqueMessages
                    } else if (!hasWelcomeMessage) {
                        // 没有新消息但有历史消息，只添加欢迎消息
                    messages.value = [
                        {
                                id: 'welcome_ai',
                            type: 'bot',
                            content: '您好，我是智能人-畅畅，请问有什么可以帮您？',
                            timestamp: new Date().toISOString()
                        },
                        ...historyMessages
                    ]
                    }
                } else {
                    // 人工客服模式：直接使用历史消息
                    if (newMessages.length > 0 || messages.value.length === 0) {
                        if (!hasWelcomeMessage && historyMessages.length === 0) {
                            // 没有历史消息，显示客服欢迎消息
                            messages.value = [
                                {
                                    id: 'welcome_human',
                                    type: 'bot',
                                    content: '您好，我是客服，请问有什么可以帮您？',
                                    timestamp: new Date().toISOString()
                                }
                            ]
                        } else {
                            // 有历史消息，使用历史消息（已去重）
                    messages.value = historyMessages
                        }
                    }
                }
            } else if (chatMode.value === 'human') {
                // 人工客服模式，如果没有历史消息，显示客服欢迎消息
                const hasWelcomeMessage = messages.value.some(m => 
                    m.type === 'bot' && m.content.includes('客服')
                )
                if (!hasWelcomeMessage) {
                messages.value = [
                    {
                            id: 'welcome_human',
                        type: 'bot',
                        content: '您好，我是客服，请问有什么可以帮您？',
                        timestamp: new Date().toISOString()
                    }
                ]
            }
            } else if (chatMode.value === 'ai') {
                // AI模式，如果没有历史消息，显示AI欢迎消息
                const hasWelcomeMessage = messages.value.some(m => 
                    m.type === 'bot' && m.content.includes('智能人-畅畅')
                )
                if (!hasWelcomeMessage) {
                    messages.value = [
                        {
                            id: 'welcome_ai',
                            type: 'bot',
                            content: '您好，我是智能人-畅畅，请问有什么可以帮您？',
                            timestamp: new Date().toISOString()
                        }
                    ]
                }
            }
            
            console.log('🔍 [加载历史] 历史记录加载完成，消息数量:', messages.value.length)
            scrollToBottom()
        } else {
            console.log('🔍 [加载历史] 没有历史记录')
        }
    } catch (error) {
        console.error('🔍 [加载历史] 加载聊天历史失败:', error)
        // 如果加载失败，至少显示欢迎消息
        if (messages.value.length === 0) {
            messages.value = [
                {
                    id: chatMode.value === 'ai' ? 'welcome_ai' : 'welcome_human',
                    type: 'bot',
                    content: chatMode.value === 'ai' 
                        ? '您好，我是智能人-畅畅，请问有什么可以帮您？'
                        : '您好，我是客服，请问有什么可以帮您？',
                    timestamp: new Date().toISOString()
                }
            ]
        }
    }
}

// 显示客服电话卡片
const showPhoneCard = () => {
    chatMode.value = 'phone'
    messages.value.push({
        id: Date.now(),
        type: 'bot',
        content: '',
        timestamp: new Date().toISOString(),
        isPhoneCard: true
    })
    scrollToBottom()
}

// 复制客服电话
const copyPhone = () => {
    const phone = '400-835-5782'
    navigator.clipboard.writeText(phone).then(() => {
        ElMessage.success('客服电话已复制到剪贴板')
    }).catch(() => {
        ElMessage.error('复制失败，请手动复制：' + phone)
    })
}

// 格式化消息内容（支持Markdown）
const formatMessageContent = (content) => {
    if (!content) return ''
    
    try {
        // 使用 Markdown 解析器将 Markdown 转换为 HTML
        const html = md.render(content)
        // 使用 DOMPurify 清理 HTML，防止 XSS 攻击
        return DOMPurify.sanitize(html, {
            ALLOWED_TAGS: ['p', 'br', 'strong', 'b', 'em', 'i', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote', 'code', 'pre', 'a', 'span', 'div'],
            ALLOWED_ATTR: ['href', 'target', 'rel', 'class']
        })
    } catch (error) {
        console.error('格式化消息内容失败:', error)
        // 如果解析失败，返回转义后的纯文本
        const div = document.createElement('div')
        div.textContent = content
        return div.innerHTML.replace(/\n/g, '<br>')
    }
}

// 组件挂载时，根据模式初始化会话
onMounted(() => {
    console.log('🔍 [组件挂载] 初始化，chatMode:', chatMode.value)
    if (chatMode.value === 'human') {
        initCustomerServiceSession()
    } else if (chatMode.value === 'ai') {
        // AI模式：初始化AI会话并加载历史
        initAIConversation().then(() => {
            loadChatHistory()
        })
    }
})

// 组件卸载时，清理资源
onUnmounted(() => {
    // 停止轮询检查会话状态
    stopSessionStatusCheck()
    // 注意：不要在这里断开WebSocket，因为可能其他组件也在使用
    // 如果需要，可以取消订阅
})

// 暴露方法给父组件
defineExpose({
    sendQuestion
})
</script>

<style lang="scss" scoped>
.chat-base-box {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    margin: 21px 0;
    gap: 10px;
    height: calc(100% - 82px);
    .qr{
        img{
            width:350px;
            height: 454px;
        }
    }
    .chat-content {
        display: flex;
        flex-direction: column;
        gap: 22px;
        height: 77%;
        flex-shrink: 0;
        overflow: auto;
        padding: 24px;
        background: #f2f4f7;
        border-radius: 30px 0px 0px 30px;

        .time-item {
            flex-shrink: 0;
            text-align: center;
            font-size: 14px;
        }

        .chat-item {
            display: flex;
            align-items: start;
            gap: 8px;

            &.left {
                flex-direction: row;
                justify-content: start;
            }

            &.right {
                flex-direction: row-reverse;
                justify-content: end;

                .chat-text {
                    border-radius: 8px 0px 8px 8px;
                    background-image: var(--background-golden);
                }
            }

            .avatar {
                flex-shrink: 0;
                width: 42px;
                height: 42px;
                border-radius: 50%;
                background-color: transparent;
                overflow: hidden;

                img {
                    width: 100%;
                    height: 100%;
                }
            }

            .chat-text {
                flex-shrink: 0;
                max-width: 70%;
                padding: 12px;
                display: flex;
                align-items: center;
                font-size: 16px;
                white-space: pre-line;
                background: #ffffff;
                border-radius: 0px 8px 8px 8px;
                
                &.formatted-content {
                    align-items: flex-start;
                    white-space: normal;
                    line-height: 1.6;
                    
                    :deep(p) {
                        margin: 0 0 8px 0;
                        &:last-child {
                            margin-bottom: 0;
                        }
                    }
                    
                    :deep(strong), :deep(b) {
                        font-weight: 600;
                        color: #333;
                    }
                    
                    :deep(em), :deep(i) {
                        font-style: italic;
                    }
                    
                    :deep(ul), :deep(ol) {
                        margin: 8px 0;
                        padding-left: 24px;
                        
                        li {
                            margin: 4px 0;
                            line-height: 1.6;
                        }
                    }
                    
                    :deep(h1), :deep(h2), :deep(h3), :deep(h4), :deep(h5), :deep(h6) {
                        margin: 12px 0 8px 0;
                        font-weight: 600;
                        line-height: 1.4;
                        
                        &:first-child {
                            margin-top: 0;
                        }
                    }
                    
                    :deep(h1) {
                        font-size: 20px;
                    }
                    
                    :deep(h2) {
                        font-size: 18px;
                    }
                    
                    :deep(h3) {
                        font-size: 16px;
                    }
                    
                    :deep(blockquote) {
                        margin: 8px 0;
                        padding: 8px 12px;
                        border-left: 3px solid #DFBD81;
                        background: #f9f9f9;
                        color: #666;
                    }
                    
                    :deep(code) {
                        padding: 2px 6px;
                        background: #f5f5f5;
                        border-radius: 3px;
                        font-family: 'Courier New', monospace;
                        font-size: 14px;
                    }
                    
                    :deep(pre) {
                        margin: 8px 0;
                        padding: 12px;
                        background: #f5f5f5;
                        border-radius: 4px;
                        overflow-x: auto;
                        
                        code {
                            padding: 0;
                            background: none;
                        }
                    }
                    
                    :deep(a) {
                        color: #DFBD81;
                        text-decoration: none;
                        
                        &:hover {
                            text-decoration: underline;
                        }
                    }
                }
            }

            .chat-card {
                display: flex;
                flex-direction: column;
                min-height: 188px;
                border-radius: 10px;
                background-image: linear-gradient(180deg, #ffe9c4, #ffffff 30%);
                border-radius: 10px;

                .phone-box {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    padding: 16px;
                    flex-shrink: 0;
                    min-width: 285px;
                    width: 100%;


                    .phone-top {
                        display: flex;
                        gap: 8px;

                        .phone-icon {
                            width: 46px;
                            height: 46px;

                            background-image: url('@/assets/images/电话 icon@2x.png');
                            background-size: contain;
                        }

                        .phone-info {
                            h3 {
                                font-size: 16px;
                            }
                        }
                    }

                    .phone-tip {
                        display: flex;
                        flex-direction: column;
                        gap: 2px;

                        span {
                            color: #666666;
                            font-size: 14px;
                        }
                    }

                    .phone-sub-btn {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background-image: var(--background-lightGolden4);
                        border-radius: 4px;
                        height: 32px;
                        font-size: 14px;
                    }
                }
            }
        }
    }

    .chat-edit-box {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: start;
        flex: 1;
        background: #ffffff;
        margin-right: 24px;
        padding: 24px;
        padding-top: 0px;
        border-radius: 0px 0px 30px 30px;

        .top {
            flex-shrink: 0;
            display: flex;
            margin-top: 8px;
            padding-top: 10px;
            padding-bottom: 18px;
            gap: 10px;

            .item {
                display: inline-block;
                padding: 1px 16px;
                border: 1px solid #f1f3f8;
                border-radius: 4px;

                &.select {
                    border: 1px solid #DFBD81;

                    span {
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }

                span {
                    font-size: 16px;
                    color: #666666;
                }
            }
        }

        .text-edit {
            flex-shrink: 0;
            width: 100%;
            height: 90px;

            .text-ctx {
                outline: none;
                border: none;
                resize: none;
                width: 100%;
                height: 100%;
                font-size: 16px;
                font-family: 'PingFang SC', 'PingFang SC-400';
            }
        }

        .btn-box {
            flex-shrink: 0;
            width: 100%;
            display: flex;
            justify-content: end;

            .sub {
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 14px;
                background-image: var(--background-golden);
                border-radius: 4px;
                color: #fff;
                width: 76px;
                height: 32px;
                gap: 2px;

                img {
                    width: 14px;
                    height: 14px;
                }
            }
        }
    }
}
</style>