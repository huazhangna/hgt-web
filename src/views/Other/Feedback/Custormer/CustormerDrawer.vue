<template>
    <el-drawer @before-close="closeFn" size="66%" class="roundedDrawer removeTitle" v-model="openDrawer">
        <template #default>
            <UserChat v-model="openDrawer"></UserChat>
        </template>
    </el-drawer>
</template>

<script setup>
import { ref, watch } from 'vue';
import UserChat from '../../Chat/User/UserChat.vue';
import { customerServiceAPI } from '@/apis/customerService';
import { useUserStore } from '@/stores/user';
import { ElMessage } from 'element-plus';

const openDrawer = defineModel()
const userStore = useUserStore()

// 当抽屉打开时，检查并创建客服会话
watch(openDrawer, async (newVal) => {
  if (newVal) {
    await ensureCustomerServiceSession()
  }
})

const ensureCustomerServiceSession = async () => {
  try {
    const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id
    if (!userId) {
      ElMessage.warning('请先登录')
      return
    }

    // 检查是否已有客服会话
    try {
      const sessionsRes = await customerServiceAPI.getSessionsByUserId(userId, 'SERVING')
      if (sessionsRes.code === 200 && sessionsRes.data && sessionsRes.data.length > 0) {
        // 已有服务中的会话
        return
      }

      // 检查是否有等待中的会话
      const waitingRes = await customerServiceAPI.getSessionsByUserId(userId, 'WAITING')
      if (waitingRes.code === 200 && waitingRes.data && waitingRes.data.length > 0) {
        // 有等待中的会话
        ElMessage.info('您的咨询正在排队中，客服会尽快为您服务')
        return
      }
    } catch (error) {
      console.log('检查客服会话失败，尝试创建新会话:', error)
    }

    // 没有现有会话，创建新的客服会话
    ElMessage.info('正在为您连接客服...')
    const res = await customerServiceAPI.createSession({
      userId: userId,
      priority: 'NORMAL',
      initialMessage: '您好，我需要帮助'
    })

    if (res.code === 200 && res.data) {
      ElMessage.success('客服会话创建成功，正在为您分配客服...')
    } else {
      ElMessage.error(res.message || '创建客服会话失败')
    }
  } catch (error) {
    console.error('联系客服失败:', error)
    ElMessage.error(error.message || '联系客服失败，请稍后重试')
  }
}

const closeFn = function () {
    console.log('关闭客服抽屉');
}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;
    height: 100%;

    .custormer-box {
        display: flex;
        height: 100%;
        background-color: #f2f4f7;

        .left {
            flex-shrink: 0;
            flex: 1;
            height: 100%;
        }

        .right {
            flex-shrink: 0;
            flex: 2;
            height: 100%;
        }
    }
}
</style>