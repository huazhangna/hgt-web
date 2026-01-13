<!-- 管理员系统后台 访问根页面 -->
<template>
    <div class="admin-content">
        <!-- 顶部导航栏 -->
        <div class="nav-admin-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
            <div class="nav-bar">
                <div class="logo-container">
                    <img src="@/assets/images/和光通35@2x.png" @click="$router.push('/home')" alt="和光通" class="logo">
                </div>
                <div class="nav-title">管理后台</div>
                <div class="nav-control">
                    <!-- 通知入口 -->
                    <div class="notify-box" @click="openNotify">
                        <el-badge :value="totalNotifyUnreadCount" :hidden="totalNotifyUnreadCount === 0" :max="99">
                            <el-icon class="notify-icon"><Bell /></el-icon>
                        </el-badge>
                    </div>
                    <div class="userBox" :class="{ active: openUserFn }" @click.stop="openUserFn = !openUserFn">
                        <span class="user-name">{{ userInfo?.nickname || userInfo?.username || '管理员' }}</span>
                        <el-avatar 
                            :size="32" 
                            :src="userInfo?.avatar" 
                            class="user-avatar"
                        >
                            {{ (userInfo?.nickname || userInfo?.username || '管理员')?.charAt(0) }}
                        </el-avatar>
                        <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
                        <div class="show-user-detail" v-show="openUserFn" @click.stop
                            v-click-outside="() => openUserFn = false">
                            <div class="show-top">
                                <el-avatar 
                                    :size="56" 
                                    :src="userInfo?.avatar" 
                                    class="show-pic"
                                >
                                    {{ (userInfo?.nickname || userInfo?.username || '管理员')?.charAt(0) }}
                                </el-avatar>
                                <div class="show-user">
                                    <h3>{{ userInfo?.nickname || userInfo?.username || '管理员' }}</h3>
                                    <div class="user-role">
                                        <el-tag size="small" type="info" effect="plain">
                                            <el-icon><UserFilled /></el-icon>
                                            系统管理员
                                        </el-tag>
                                    </div>
                                    <div class="user-email" v-if="userInfo?.email">
                                        <el-icon><Message /></el-icon>
                                        <span>{{ userInfo.email }}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="show-content">
                                <div class="item">
                                    <div class="menu-text" @click="() => { openUserFn = false; $router.push('/home') }">
                                        <img src="@/assets/images/个人中心 icon@2x.png" class="menu-icon">
                                        返回首页
                                    </div>
                                    <img src="@/assets/images/后@2x.png" class="goto">
                                </div>
                                <div class="item">
                                    <div class="menu-text" @click="handleEditProfile">
                                        <el-icon class="menu-icon"><Edit /></el-icon>
                                        修改个人信息
                                    </div>
                                    <img src="@/assets/images/后@2x.png" class="goto">
                                </div>
                                <div class="item">
                                    <div class="menu-text" @click="handleChangePassword">
                                        <el-icon class="menu-icon"><Lock /></el-icon>
                                        重置密码
                                    </div>
                                    <img src="@/assets/images/后@2x.png" class="goto">
                                </div>
                                <div class="item">
                                    <div class="menu-text" @click="handleChangePhone">
                                        <el-icon class="menu-icon"><Iphone /></el-icon>
                                        修改手机号
                                    </div>
                                    <img src="@/assets/images/后@2x.png" class="goto">
                                </div>
                                <!-- 切换到客服登录页面（如果用户有SUPPORT角色） -->
                                <div class="item" v-if="userStore.hasRole('SUPPORT')">
                                    <div class="menu-text" @click="goToCustomerServiceLogin">
                                        <el-icon class="menu-icon"><Headset /></el-icon>
                                        切换到客服登录页面
                                    </div>
                                    <img src="@/assets/images/后@2x.png" class="goto">
                                </div>
                                <div class="item">
                                    <div class="menu-text logout" @click="logoutFn">
                                        <img src="@/assets/images/退出登录 icon@2x.png" class="menu-icon">
                                        退出登录
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="admin-layout">
            <!-- 左侧菜单栏 -->
            <div class="sidebar" :class="{ 'collapsed': isCollapsed }">
                <el-menu
                    :default-active="activeMenu"
                    :collapse="isCollapsed"
                    :collapse-transition="false"
                    router
                    class="admin-menu"
                    background-color="#1a1a1a"
                    text-color="#fff"
                    active-text-color="#1890ff"
                >
                    <!-- 数据中心 -->
                    <el-sub-menu index="data-center">
                        <template #title>
                            <el-icon><DataAnalysis /></el-icon>
                            <span>数据中心</span>
                        </template>
                        <el-menu-item index="/admin/dashboard">
                            <el-icon><Odometer /></el-icon>
                            <span>数据看板</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 账户治理 -->
                    <el-sub-menu index="account-governance">
                        <template #title>
                            <el-icon><UserFilled /></el-icon>
                            <span>账户治理</span>
                        </template>
                        <el-menu-item index="/admin/users">
                            <el-icon><User /></el-icon>
                            <span>用户查看</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/users/all">
                            <el-icon><UserFilled /></el-icon>
                            <span>用户管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/users/companies">
                            <el-icon><OfficeBuilding /></el-icon>
                            <span>公司管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/roles">
                            <el-icon><Lock /></el-icon>
                            <span>角色权限</span>
                        </el-menu-item>
                        <el-sub-menu index="permission-management">
                            <template #title>
                                <el-icon><Key /></el-icon>
                                <span>权限管理</span>
                            </template>
                            <el-menu-item index="/admin/permissions/list">
                                <el-icon><List /></el-icon>
                                <span>权限列表</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/permissions/assign">
                                <el-icon><Connection /></el-icon>
                                <span>权限分配</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/permissions/statistics">
                                <el-icon><DataAnalysis /></el-icon>
                                <span>权限统计</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/path-role-mapping">
                                <el-icon><Link /></el-icon>
                                <span>路径角色映射</span>
                            </el-menu-item>
                        </el-sub-menu>
                    </el-sub-menu>

                    <!-- 客服中心 -->
                    <el-sub-menu index="customer-service-center">
                        <template #title>
                            <el-icon><Service /></el-icon>
                            <span>客服中心</span>
                        </template>
                        <el-menu-item index="/admin/complaints">
                            <el-icon><Warning /></el-icon>
                            <span>投诉管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/feedback">
                            <el-icon><ChatDotRound /></el-icon>
                            <span>意见反馈</span>
                        </el-menu-item>
                        <el-sub-menu index="customer-service-management">
                            <template #title>
                            <el-icon><Headset /></el-icon>
                                <span>客服系统</span>
                            </template>
                            <el-menu-item index="/admin/customer-service/staff">
                                <el-icon><User /></el-icon>
                                <span>客服人员管理</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/customer-service/sessions">
                                <el-icon><ChatLineRound /></el-icon>
                                <span>客服会话管理</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/customer-service/workbench">
                                <el-icon><Monitor /></el-icon>
                                <span>客服工作台</span>
                        </el-menu-item>
                        </el-sub-menu>
                    </el-sub-menu>

                    <!-- 顾问服务 -->
                    <el-sub-menu index="consultant-service">
                        <template #title>
                            <el-icon><UserFilled /></el-icon>
                            <span>顾问服务</span>
                        </template>
                        <el-menu-item index="/admin/consultant/applications">
                            <el-icon><Document /></el-icon>
                            <span>求职申请管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/consultant/talent-intentions">
                            <el-icon><Star /></el-icon>
                            <span>人才意向记录</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/consultant/statistics">
                            <el-icon><DataAnalysis /></el-icon>
                            <span>顾问服务统计</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 内容管理 -->
                    <el-sub-menu index="content-management">
                        <template #title>
                            <el-icon><Document /></el-icon>
                            <span>内容管理</span>
                        </template>
                        <el-menu-item index="/admin/content/articles">
                            <el-icon><DocumentCopy /></el-icon>
                            <span>文章管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/content/categories">
                            <el-icon><Folder /></el-icon>
                            <span>分类管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/content/positions">
                            <el-icon><Briefcase /></el-icon>
                            <span>职位管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/content/resumes">
                            <el-icon><Document /></el-icon>
                            <span>简历管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/content/collaboration">
                            <el-icon><Connection /></el-icon>
                            <span>共创管理</span>
                        </el-menu-item>
                        <el-sub-menu index="cms-management">
                            <template #title>
                                <el-icon><Setting /></el-icon>
                                <span>CMS管理</span>
                            </template>
                            <el-menu-item index="/admin/cms/homepage">
                                <el-icon><HomeFilled /></el-icon>
                                <span>首页管理</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/cms/pages">
                                <el-icon><Files /></el-icon>
                                <span>页面管理</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/cms/templates">
                                <el-icon><Grid /></el-icon>
                                <span>模板管理</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/cms/banners">
                                <el-icon><Picture /></el-icon>
                                <span>轮播图管理</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/cms/announcements">
                                <el-icon><Bell /></el-icon>
                                <span>公告管理</span>
                            </el-menu-item>
                        </el-sub-menu>
                    </el-sub-menu>

                    <!-- 沟通管理 -->
                    <el-sub-menu index="communication-management">
                        <template #title>
                            <el-icon><ChatLineRound /></el-icon>
                            <span>沟通管理</span>
                        </template>
                        <el-menu-item index="/admin/conversations">
                            <el-icon><ChatLineRound /></el-icon>
                            <span>会话管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/chat-messages">
                            <el-icon><Message /></el-icon>
                            <span>聊天消息管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/notifications/list">
                            <el-icon><Bell /></el-icon>
                            <span>通知列表</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/notifications/send">
                            <el-icon><Promotion /></el-icon>
                            <span>发送通知</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 系统监控 -->
                    <el-sub-menu index="system-monitoring">
                        <template #title>
                            <el-icon><Monitor /></el-icon>
                            <span>系统监控</span>
                        </template>
                        <el-menu-item index="/admin/login-logs">
                            <el-icon><Document /></el-icon>
                            <span>登录日志</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/external-api-logs">
                            <el-icon><Connection /></el-icon>
                            <span>外部接口调用记录</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/permissions/audit">
                            <el-icon><Document /></el-icon>
                            <span>审计日志</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/bailian">
                            <el-icon><MagicStick /></el-icon>
                            <span>百炼模型测试</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 系统设置 -->
                    <el-sub-menu index="system-settings">
                        <template #title>
                            <el-icon><Tools /></el-icon>
                            <span>系统设置</span>
                        </template>
                        <el-menu-item index="/admin/dict">
                            <el-icon><Collection /></el-icon>
                            <span>字典管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/system">
                            <el-icon><Setting /></el-icon>
                            <span>系统配置</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/config">
                            <el-icon><Setting /></el-icon>
                            <span>配置管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/deploy">
                            <el-icon><Upload /></el-icon>
                            <span>部署记录管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/wechat-mapping">
                            <el-icon><Connection /></el-icon>
                            <span>企微映射管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/sql">
                            <el-icon><Document /></el-icon>
                            <span>SQL执行</span>
                        </el-menu-item>
                        <el-sub-menu index="obs-management">
                            <template #title>
                                <el-icon><FolderOpened /></el-icon>
                                <span>OBS管理</span>
                            </template>
                            <el-menu-item index="/admin/obs">
                                <el-icon><Setting /></el-icon>
                                <span>OBS配置</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/obs/files">
                                <el-icon><Files /></el-icon>
                                <span>文件管理</span>
                            </el-menu-item>
                        </el-sub-menu>
                    </el-sub-menu>
                </el-menu>
                
                <!-- 折叠按钮 -->
                <div class="collapse-btn" @click="isCollapsed = !isCollapsed">
                    <el-icon>
                        <component :is="isCollapsed ? 'Expand' : 'Fold'" />
                    </el-icon>
                </div>
            </div>

            <!-- 右侧内容区域 -->
            <div class="content">
                <div class="nav-admin-bar">
                    <div class="now_path" @click="() => $route.path.split('/').length > 3 ? $router.back() : null">
                        <img v-show="$route.path.split('/').length > 3" src="@/assets/images/前 icon@2x.png" class="left"> {{
                            routeName }}
                    </div>
                </div>
                <div class="router-content">
                    <RouterView></RouterView>
                </div>
            </div>
        </div>

        <!-- 通知抽屉 -->
        <NotifyDrawer v-model="notifyDrawerVisible" @unreadCountChange="handleNotifyUnreadCountChange"></NotifyDrawer>

        <!-- 修改个人信息对话框 -->
        <el-dialog 
            v-model="editProfileDialogVisible" 
            title="修改个人信息" 
            width="600px"
        >
            <el-form 
                :model="editProfileForm" 
                :rules="editProfileRules" 
                ref="editProfileFormRef" 
                label-width="100px"
            >
                <el-form-item label="昵称" prop="nickname">
                    <el-input v-model="editProfileForm.nickname" placeholder="请输入昵称" />
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input v-model="editProfileForm.email" placeholder="请输入邮箱" />
                </el-form-item>
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="editProfileForm.username" placeholder="请输入用户名" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="editProfileDialogVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSubmitEditProfile" :loading="editProfileLoading">确定</el-button>
            </template>
        </el-dialog>

        <!-- 重置密码对话框 -->
        <el-dialog 
            v-model="changePasswordDialogVisible" 
            title="重置密码" 
            width="500px"
        >
            <el-form 
                :model="changePasswordForm" 
                :rules="changePasswordRules" 
                ref="changePasswordFormRef" 
                label-width="100px"
            >
                <el-form-item label="旧密码" prop="oldPassword">
                    <el-input 
                        v-model="changePasswordForm.oldPassword" 
                        type="password"
                        placeholder="请输入旧密码"
                        show-password
                        clearable
                    />
                </el-form-item>
                <el-form-item label="新密码" prop="newPassword">
                    <el-input 
                        v-model="changePasswordForm.newPassword" 
                        type="password"
                        placeholder="请输入新密码（6-22位，支持字母、数字和特殊字符）"
                        show-password
                        clearable
                    />
                </el-form-item>
                <el-form-item label="确认密码" prop="confirmPassword">
                    <el-input 
                        v-model="changePasswordForm.confirmPassword" 
                        type="password"
                        placeholder="请再次输入新密码"
                        show-password
                        clearable
                    />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="changePasswordDialogVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSubmitChangePassword" :loading="changePasswordLoading">确定</el-button>
            </template>
        </el-dialog>

        <!-- 修改手机号对话框 -->
        <el-dialog 
            v-model="changePhoneDialogVisible" 
            title="修改手机号" 
            width="500px"
        >
            <el-form 
                :model="changePhoneForm" 
                :rules="changePhoneRules" 
                ref="changePhoneFormRef" 
                label-width="100px"
            >
                <el-form-item label="新手机号" prop="newPhone">
                    <el-input 
                        v-model="changePhoneForm.newPhone" 
                        placeholder="请输入新手机号"
                        maxlength="11"
                    />
                </el-form-item>
                <el-form-item label="验证码" prop="code">
                    <div style="display: flex; gap: 10px;">
                        <el-input 
                            v-model="changePhoneForm.code" 
                            placeholder="请输入验证码"
                            maxlength="6"
                        />
                        <el-button 
                            @click="handleSendPhoneCode" 
                            :disabled="codeCountdown > 0"
                            :loading="sendingCode"
                        >
                            {{ codeCountdown > 0 ? `${codeCountdown}秒后重试` : '发送验证码' }}
                        </el-button>
                    </div>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="changePhoneDialogVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSubmitChangePhone" :loading="changePhoneLoading">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import { onMounted, ref, computed, watch, nextTick, onUnmounted } from 'vue';
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { ElMessageBox, ElMessage } from 'element-plus';
import { updateUserInfo, updatePhoneCode, updatePhone } from '@/apis/user';
import http from '@/utils/http';
import { handleApiError } from '@/utils/errorHandler';
import NotifyDrawer from '@/views/Other/Notify/NotifyDrawer.vue';
import { notifyAPI } from '@/apis/notify';
import {
    UserFilled,
    Message,
    ArrowDown,
    DataAnalysis,
    Odometer,
    User,
    Lock,
    Service,
    Warning,
    ChatDotRound,
    ChatLineRound,
    Monitor,
    Headset,
    Document,
    DocumentCopy,
    Folder,
    FolderOpened,
    Bell,
    Promotion,
    Setting,
    Upload,
    Files,
    Grid,
    Picture,
    Key,
    List,
    Connection,
    Link,
    Tools,
    Collection,
    Expand,
    Fold,
    Iphone,
    Edit,
    OfficeBuilding,
    Briefcase,
    Star,
    HomeFilled,
    MagicStick
} from '@element-plus/icons-vue';

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

// 将角色类型映射到客户端类型（必须在所有使用之前定义）
const mapRoleToClientType = (roleType) => {
    if (!roleType) return null;
    const role = roleType.toUpperCase();
    // JOBSEEKER -> JOBSEEKER
    if (role === 'JOBSEEKER' || role === 'ROLE_JOBSEEKER') {
        return 'JOBSEEKER';
    }
    // RECRUITER -> RECRUITER
    if (role === 'RECRUITER' || role === 'ROLE_RECRUITER') {
        return 'RECRUITER';
    }
    // ADMIN, CONSULTANT, SUPPORT -> ADMIN
    if (role === 'ADMIN' || role === 'ROLE_ADMIN' ||
        role === 'CONSULTANT' || role === 'ROLE_CONSULTANT' ||
        role === 'SUPPORT' || role === 'ROLE_SUPPORT') {
        return 'ADMIN';
    }
    return null;
};

const routeName = ref('')
const openUserFn = ref(false)
const isCollapsed = ref(false)

// 通知相关
const notifyDrawerVisible = ref(false)
const totalNotifyUnreadCount = ref(0)
let notifyInterval = null

// 修改个人信息相关
const editProfileDialogVisible = ref(false)
const editProfileLoading = ref(false)
const editProfileFormRef = ref(null)
const editProfileForm = ref({
    nickname: '',
    email: '',
    username: ''
})

const editProfileRules = {
    nickname: [
        { required: true, message: '请输入昵称', trigger: 'blur' },
        { min: 2, max: 10, message: '昵称长度在2到10个字符', trigger: 'blur' }
    ],
    email: [
        { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
    ],
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 2, max: 20, message: '用户名长度在2到20个字符', trigger: 'blur' },
        { pattern: /^[\u4e00-\u9fa5A-Za-z0-9_*&$#@]{2,20}$/, message: '用户名只能包含英文字母、数字和特殊字符(_*&$#@)', trigger: 'blur' }
    ]
}

// 重置密码相关
const changePasswordDialogVisible = ref(false)
const changePasswordLoading = ref(false)
const changePasswordFormRef = ref(null)
const changePasswordForm = ref({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
    if (!value) {
        callback(new Error('请再次输入密码'))
    } else if (value !== changePasswordForm.value.newPassword) {
        callback(new Error('两次输入的密码不一致'))
    } else {
        callback()
    }
}

const changePasswordRules = {
    oldPassword: [
        { required: true, message: '请输入旧密码', trigger: 'blur' }
    ],
    newPassword: [
        { required: true, message: '请输入新密码', trigger: 'blur' },
        { min: 6, max: 22, message: '密码长度在 6 到 22 个字符', trigger: 'blur' },
        { pattern: /^[A-Za-z0-9_*&$#@]{6,22}$/, message: '密码只能包含字母、数字和特殊字符(_*&$#@)', trigger: 'blur' }
    ],
    confirmPassword: [
        { required: true, message: '请再次输入密码', trigger: 'blur' },
        { validator: validateConfirmPassword, trigger: 'blur' }
    ]
}

// 修改手机号相关
const changePhoneDialogVisible = ref(false)
const changePhoneLoading = ref(false)
const changePhoneFormRef = ref(null)
const sendingCode = ref(false)
const codeCountdown = ref(0)
const changePhoneForm = ref({
    newPhone: '',
    code: ''
})

const changePhoneRules = {
    newPhone: [
        { required: true, message: '请输入新手机号', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
    ],
    code: [
        { required: true, message: '请输入验证码', trigger: 'blur' },
        { pattern: /^\d{6}$/, message: '验证码为6位数字', trigger: 'blur' }
    ]
}

// 计算当前激活的菜单
const activeMenu = computed(() => {
    const path = route.path
    // 处理子路由，返回父路由路径
    if (path.includes('/admin/users')) {
        return '/admin/users'
    }
    return path
})

// 获取用户信息
const userInfo = computed(() => {
    return userStore.userInfo?.user || userStore.userInfo || {}
})

// 获取路由名
onMounted(async () => {
    // 检查用户角色：必须有 ADMIN 角色才能访问管理后台
    const currentUser = userStore.userInfo
    if (!currentUser || !currentUser.id) {
        ElMessage.warning('请先登录')
        router.push({ path: '/admin/login', query: { userType: 'admin' } })
        return
    }

    const isAdmin = userStore.hasRole('ADMIN')
    
    if (!isAdmin) {
        ElMessage.error('您没有管理员权限，请使用管理员账号登录')
        // 跳转到管理员登录页，并传递登录入口类型
        router.push({ path: '/admin/login', query: { userType: 'admin' } })
        return
    }

    // 检查当前角色：如果不是 ADMIN，提示需要重新登录
    const currentRole = userStore.currentRole?.toUpperCase()
    if (currentRole !== 'ADMIN' && currentRole !== 'ROLE_ADMIN') {
        console.log('🔍 [管理后台] 当前角色不是 ADMIN，需要重新登录', {
            currentRole,
            requiredRole: 'ADMIN'
        })
        ElMessage.warning('当前角色不匹配，请使用管理员账号登录')
        router.push({ path: '/admin/login', query: { userType: 'admin' } })
        return
    }

    routeName.value = route.meta.title || '管理后台'
})

onBeforeRouteUpdate(async (to) => {
    routeName.value = to.meta.title || '管理后台'
})

// 从头像菜单跳转到客服工作台登录页（先退出当前账号）
const goToCustomerServiceLogin = async () => {
    openUserFn.value = false
    
    try {
        // 先退出当前账号
        userStore.clearInfo()
        ElMessage.success('已退出登录')
        
        // 跳转到客服登录页面
        router.push({ path: '/support/login', query: { userType: 'support' } })
    } catch (error) {
        console.error('退出登录失败:', error)
        // 即使退出失败，也跳转到登录页面
        router.push({ path: '/support/login', query: { userType: 'support' } })
    }
}

// 退出登录
const logoutFn = () => {
    ElMessageBox.confirm('确定要退出登录吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        userStore.clearInfo()
        ElMessage.success('已退出登录')
        router.replace({ name: 'home' })
    }).catch(() => {
        // 取消操作
    })
}

// 修改个人信息
const handleEditProfile = () => {
    openUserFn.value = false
    editProfileForm.value = {
        nickname: userInfo.value?.nickname || '',
        email: userInfo.value?.email || '',
        username: userInfo.value?.username || ''
    }
    editProfileDialogVisible.value = true
    nextTick(() => {
        if (editProfileFormRef.value) {
            editProfileFormRef.value.clearValidate()
        }
    })
}

const handleSubmitEditProfile = async () => {
    if (!editProfileFormRef.value) return
    
    try {
        await editProfileFormRef.value.validate()
        editProfileLoading.value = true
        
        await updateUserInfo(editProfileForm.value)
        
        ElMessage.success('个人信息修改成功')
        editProfileDialogVisible.value = false
        // 刷新用户信息
        await userStore.fetchUserInfo()
    } catch (error) {
        if (error !== false) {
            handleApiError(error, { defaultMessage: '个人信息修改失败' })
        }
    } finally {
        editProfileLoading.value = false
    }
}

// 重置密码
const handleChangePassword = () => {
    openUserFn.value = false
    changePasswordForm.value = {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    }
    changePasswordDialogVisible.value = true
    nextTick(() => {
        if (changePasswordFormRef.value) {
            changePasswordFormRef.value.clearValidate()
        }
    })
}

const handleSubmitChangePassword = async () => {
    if (!changePasswordFormRef.value) return
    
    try {
        await changePasswordFormRef.value.validate()
        changePasswordLoading.value = true
        
        await http.put('/user/change_password', {
            oldPassword: changePasswordForm.value.oldPassword,
            newPassword: changePasswordForm.value.newPassword,
            confirmPassword: changePasswordForm.value.confirmPassword
        })
        
        ElMessage.success('密码修改成功')
        changePasswordDialogVisible.value = false
        changePasswordForm.value = {
            oldPassword: '',
            newPassword: '',
            confirmPassword: ''
        }
    } catch (error) {
        if (error !== false) {
            handleApiError(error, { defaultMessage: '密码修改失败' })
        }
    } finally {
        changePasswordLoading.value = false
    }
}

// 修改手机号
const handleChangePhone = () => {
    openUserFn.value = false
    changePhoneForm.value = {
        newPhone: '',
        code: ''
    }
    codeCountdown.value = 0
    changePhoneDialogVisible.value = true
    nextTick(() => {
        if (changePhoneFormRef.value) {
            changePhoneFormRef.value.clearValidate()
        }
    })
}

const handleSendPhoneCode = async () => {
    if (!changePhoneForm.value.newPhone) {
        ElMessage.warning('请先输入新手机号')
        return
    }
    
    if (!/^1[3-9]\d{9}$/.test(changePhoneForm.value.newPhone)) {
        ElMessage.warning('请输入正确的手机号')
        return
    }
    
    try {
        sendingCode.value = true
        await updatePhoneCode({ newPhone: changePhoneForm.value.newPhone })
        ElMessage.success('验证码已发送')
        
        // 开始倒计时
        codeCountdown.value = 60
        const timer = setInterval(() => {
            codeCountdown.value--
            if (codeCountdown.value <= 0) {
                clearInterval(timer)
            }
        }, 1000)
    } catch (error) {
        handleApiError(error, { defaultMessage: '验证码发送失败' })
    } finally {
        sendingCode.value = false
    }
}

const handleSubmitChangePhone = async () => {
    if (!changePhoneFormRef.value) return
    
    try {
        await changePhoneFormRef.value.validate()
        changePhoneLoading.value = true
        
        await updatePhone({
            newPhone: changePhoneForm.value.newPhone,
            code: changePhoneForm.value.code
        })
        
        ElMessage.success('手机号修改成功')
        changePhoneDialogVisible.value = false
        changePhoneForm.value = {
            newPhone: '',
            code: ''
        }
        // 刷新用户信息
        await userStore.fetchUserInfo()
    } catch (error) {
        if (error !== false) {
            handleApiError(error, { defaultMessage: '手机号修改失败' })
        }
    } finally {
        changePhoneLoading.value = false
    }
}

// 打开通知抽屉
const openNotify = () => {
    if (!userStore.userInfo) {
        ElMessage.warning('请先登录');
        return;
    }
    notifyDrawerVisible.value = true;
};

// 处理通知未读数量变化
const handleNotifyUnreadCountChange = (count) => {
    totalNotifyUnreadCount.value = count;
};

// 获取通知未读数量
const fetchNotifyUnreadCount = async () => {
    if (!userStore.userInfo) return;
    
    const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id;
    if (!userId) return;

    try {
        // 获取当前角色类型，映射到客户端类型
        const roleType = userStore.currentRole || 
                        userStore.userInfo?.currentRole || 
                        userStore.userInfo?.user?.currentRole;
        const clientType = mapRoleToClientType(roleType);
        const res = await notifyAPI.getUnreadCount(userId, clientType);
        if (res.code === 200) {
            totalNotifyUnreadCount.value = res.data || 0;
        }
    } catch (error) {
        console.error('获取通知未读数量失败:', error);
    }
};

// 监听角色变化，刷新通知未读数量
watch(() => userStore.currentRole, (newRole, oldRole) => {
    if (newRole !== oldRole && userStore.userInfo) {
        const oldClientType = mapRoleToClientType(oldRole);
        const newClientType = mapRoleToClientType(newRole);
        console.log('角色切换，刷新通知未读数量:', { oldRole, newRole, oldClientType, newClientType });
        fetchNotifyUnreadCount();
    }
});

// 组件挂载时获取通知未读数量
onMounted(() => {
    if (userStore.userInfo) {
        fetchNotifyUnreadCount();
        // 定时刷新通知未读数量（每30秒）
        notifyInterval = setInterval(() => {
            if (userStore.userInfo) {
                fetchNotifyUnreadCount();
            } else {
                clearInterval(notifyInterval);
                notifyInterval = null;
            }
        }, 30000);
    }
});

// 组件卸载时清理定时器
onUnmounted(() => {
    if (notifyInterval) {
        clearInterval(notifyInterval);
        notifyInterval = null;
    }
});
</script>

<style lang="scss" scoped>
.admin-content {
            display: flex;
            flex-direction: column;
    min-height: 100vh;
    background-color: #f5f5f5;

    .nav-admin-title {
        background-color: #1a1a1a;
        color: #fff;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        position: sticky;
        top: 0;
        z-index: 100;

        .nav-bar {
                    display: flex;
                    align-items: center;
            padding: 0 24px;
            height: 64px;

            .logo-container {
                margin-right: 24px;
                        cursor: pointer;

                .logo {
                    height: 40px;
                }
            }

            .nav-title {
                flex: 1;
                font-size: 18px;
                font-weight: 500;
            }

            .nav-control {
                display: flex;
                align-items: center;
                gap: 16px;
                position: relative;
            }

            .customer-service-btn {
                margin-right: 8px;
                font-weight: 500;
                box-shadow: 0 2px 8px rgba(24, 144, 255, 0.3);
                transition: all 0.3s ease;
                
                &:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(24, 144, 255, 0.4);
                }
            }

            .notify-box {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                cursor: pointer;
                transition: all 0.3s ease;
                position: relative;
                background: rgba(255, 255, 255, 0.08);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);

                &:hover {
                    background: rgba(255, 255, 255, 0.15);
                    border-color: rgba(255, 255, 255, 0.2);
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                }

                .notify-icon {
                    font-size: 20px;
                    color: #fff;
                    transition: transform 0.3s ease;
                }

                &:hover .notify-icon {
                    transform: scale(1.1);
                }

                :deep(.el-badge__content) {
                    border: 2px solid #1a1a1a;
                    font-size: 11px;
                    font-weight: 600;
                    min-width: 18px;
                    height: 18px;
                    line-height: 14px;
                    padding: 0 4px;
                }
            }

            .userBox {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 6px 12px 6px 16px;
                border-radius: 24px;
                cursor: pointer;
                transition: all 0.3s ease;
                position: relative;
                background: rgba(255, 255, 255, 0.08);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);

                &:hover {
                    background: rgba(255, 255, 255, 0.15);
                    border-color: rgba(255, 255, 255, 0.2);
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                }

                .user-name {
                    font-size: 14px;
                    font-weight: 500;
                    color: #fff;
                    max-width: 120px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }

                .user-avatar {
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
                    transition: all 0.3s ease;
                    flex-shrink: 0;
                    
                    &:hover {
                        border-color: rgba(255, 255, 255, 0.5);
                        transform: scale(1.05);
                    }
                }

                .dropdown-icon {
                    font-size: 12px;
                    color: rgba(255, 255, 255, 0.7);
                    transition: transform 0.3s ease;
                    flex-shrink: 0;
                }

                &.active .dropdown-icon {
                    transform: rotate(180deg);
                }

                .show-user-detail {
                    position: absolute;
                    top: calc(100% + 12px);
                    right: 0;
                    width: 280px;
                    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
                    border-radius: 12px;
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08);
                    z-index: 1001;
                    overflow: hidden;
                    animation: slideDown 0.3s ease-out;
                    border: 1px solid rgba(0, 0, 0, 0.06);

                    @keyframes slideDown {
                        from {
                            opacity: 0;
                            transform: translateY(-10px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    .show-top {
                        display: flex;
                        align-items: flex-start;
                        padding: 20px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        border-bottom: none;
                        position: relative;
                        overflow: hidden;

                        &::before {
                            content: '';
                            position: absolute;
                            top: 0;
                            left: 0;
                            right: 0;
                            bottom: 0;
                            background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
                            opacity: 0.3;
                        }

                        .show-pic {
                            width: 56px;
                            height: 56px;
                            border-radius: 50%;
                            margin-right: 14px;
                            border: 3px solid rgba(255, 255, 255, 0.3);
                            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
                            position: relative;
                            z-index: 1;
                            flex-shrink: 0;
                        }

                        .show-user {
                            flex: 1;
                            position: relative;
                            z-index: 1;
                            min-width: 0;

                            h3 {
                                margin: 0 0 8px 0;
                                font-size: 18px;
                                font-weight: 600;
                                color: #fff;
                                text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                                line-height: 1.4;
                                overflow: hidden;
                                text-overflow: ellipsis;
                                white-space: nowrap;
                            }

                            .user-role {
                                margin-bottom: 8px;

                                :deep(.el-tag) {
                                    background: rgba(255, 255, 255, 0.2);
                                    border-color: rgba(255, 255, 255, 0.3);
                                    color: #fff;
                                    backdrop-filter: blur(10px);
                                    
                                    .el-icon {
                                        margin-right: 4px;
                                    }
                                }
                            }

                            .user-email {
                                display: flex;
                                align-items: center;
                                gap: 6px;
                                font-size: 13px;
                                color: rgba(255, 255, 255, 0.9);
                                margin-top: 4px;

                                .el-icon {
                                    font-size: 14px;
                                    flex-shrink: 0;
                                }

                                span {
                                    overflow: hidden;
                                    text-overflow: ellipsis;
                                    white-space: nowrap;
                                }
                            }
                        }
                    }

                    .show-content {
                        padding: 8px 0;
                        background: #fff;

                        .item {
                            display: flex;
                            align-items: center;
                            justify-content: space-between;
                            padding: 14px 20px;
                            cursor: pointer;
                            transition: all 0.3s ease;
                            position: relative;
                            margin: 0 8px;
                            border-radius: 8px;

                            &:hover {
                                background: linear-gradient(90deg, #f0f4ff 0%, #e8f0fe 100%);
                                transform: translateX(4px);
                                
                                .menu-text {
                                    color: #1890ff;
                                }
                            }

                            .menu-text {
                                display: flex;
                                align-items: center;
                                font-size: 14px;
                                font-weight: 500;
                                color: #333;
                                transition: color 0.3s ease;
                                flex: 1;
                                min-width: 0;

                                &.logout {
                                    color: #ff4d4f;
                                    
                                    &:hover {
                                        color: #ff7875;
                                    }
                                }

                                .menu-icon {
                                    width: 20px;
                                    height: 20px;
                                    margin-right: 10px;
                                    transition: transform 0.3s ease;
                                    flex-shrink: 0;
                                    
                                    &.el-icon {
                                        font-size: 18px;
                                        color: inherit;
                                    }
                                }
                            }

                            &:hover .menu-text .menu-icon {
                                transform: scale(1.1);
                            }

                            .goto {
                                width: 16px;
                                height: 16px;
                                opacity: 0.5;
                                transition: opacity 0.3s ease;
                                flex-shrink: 0;
                            }

                            &:hover .goto {
                                opacity: 1;
                            }
                        }
                            }
                        }
                    }
                }
            }

    .admin-layout {
        display: flex;
        flex: 1;
        overflow: hidden;

        .sidebar {
            width: 240px;
            background-color: #1a1a1a;
            display: flex;
            flex-direction: column;
            transition: width 0.3s;
            position: relative;

            &.collapsed {
                width: 64px;

                .admin-menu {
                    :deep(.el-sub-menu__title),
                    :deep(.el-menu-item) {
                        padding-left: 20px !important;
                    }
                }
            }

            .admin-menu {
                flex: 1;
                border-right: none;
                overflow-y: auto;
                overflow-x: hidden;

                :deep(.el-menu-item),
                :deep(.el-sub-menu__title) {
                    height: 48px;
                    line-height: 48px;
                    color: rgba(255, 255, 255, 0.8);

                    &:hover {
                        background-color: rgba(255, 255, 255, 0.1);
                        color: #fff;
                    }

                    &.is-active {
                        background-color: rgba(24, 144, 255, 0.2);
                        color: #1890ff;
                    }
                }

                :deep(.el-sub-menu) {
                    .el-menu {
                        background-color: rgba(0, 0, 0, 0.3);
                    }
                }
            }

            .collapse-btn {
                height: 48px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
                color: rgba(255, 255, 255, 0.8);
                transition: all 0.3s;

                &:hover {
                    background-color: rgba(255, 255, 255, 0.1);
                    color: #fff;
                }

                .el-icon {
                    font-size: 18px;
                }
            }
        }

        .content {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;

            .nav-admin-bar {
                display: flex;
                align-items: center;
                padding: 16px 24px;
                background-color: #fff;
                border-bottom: 1px solid #e8e8e8;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

                .now_path {
                    display: flex;
                    align-items: center;
                    font-size: 16px;
                    font-weight: 500;
                    color: #333;
                    cursor: pointer;

                    .left {
                        width: 20px;
                        height: 20px;
                        margin-right: 8px;
                        cursor: pointer;
                    }
                }
            }


            .router-content {
                flex: 1;
                padding: 24px;
                overflow-y: auto;
                background-color: #f5f5f5;
            }
        }
    }
}
</style>

