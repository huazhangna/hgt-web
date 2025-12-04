import http from "@/utils/http"

// 获取广场用户信息(当前登录用户)
export const getSquareUserInfo = () => {
    return http.get('/square/userInfo/detail')
}

// 获取指定用户的广场信息
export const getSquareUserInfoById = (userId) => {
    return http.get(`/square/userInfo/${userId}`)
}

// 关注用户 (GET 请求)
export const followUser = (userId) => {
    return http.get(`/square/userInfo/follow/${userId}`)
}

// 取消关注用户（单个）(DELETE 请求)
export const unfollowUser = (userId) => {
    return http.delete(`/square/userInfo/unfollow/${userId}`)
}

// 批量取消关注用户
export const batchUnfollowUsers = (userIds) => {
    // user Ids 可以是数组或逗号分隔的字符串
    const ids = Array.isArray(userIds) ? userIds.join(',') : userIds
    return http.delete(`/square/userInfo/unfollows/${ids}`)
}

// 更新广场用户信息（昵称、头像、简介）
export const updateSquareUserInfo = (updateData) => {
    return http.put('/square/userInfo/update-nick', {
        nickName: updateData.nickName,
        avatar: updateData.avatar,
        description: updateData.description
    })
}

// 获取作品列表
export const getArticleList = (page = 1, size = 10) => {
    return http.get('/square/article/list', {
        page,
        size
    })
}

// 获取我的动态列表（个人中心）
export const getMyArticles = (page = 1, size = 10) => {
    return http.get('/square/article/page', {
        page,
        size
    })
}

// 发布作品
export const publishArticle = (articleData) => {
    return http.post('/square/article', {
        topic: articleData.topic || '',
        title: articleData.title || '',
        content: articleData.content,
        images: articleData.images || '',
        videos: articleData.videos || '',
        originalArticleId: articleData.originalArticleId || '',
        forwardComment: articleData.forwardComment || ''
    })
}

// 转发作品
export const forwardArticle = (articleId, forwardComment = '') => {
    return http.post('/square/article', {
        topic: '',
        title: '',
        content: forwardComment,  // 转发评论作为内容
        images: '',
        videos: '',
        originalArticleId: articleId,  // 原文章ID
        forwardComment: forwardComment  // 转发评论
    })
}

// 点赞/取消点赞作品
export const likeArticle = (articleId) => {
    return http.post(`/square/interaction/article/${articleId}/like`)
}

// 收藏/取消收藏作品
export const favoriteArticle = (articleId) => {
    return http.post(`/square/interaction/article/${articleId}/favorite`)
}

// 发表评论
export const postComment = (commentData) => {
    return http.post('/square/comment', {
        articleId: commentData.articleId,
        content: commentData.content,
        parentId: commentData.parentId || null  // null表示一级评论，有值表示回复评论
    })
}

// 获取文章评论列表
export const getArticleComments = (articleId) => {
    return http.get(`/square/comment/article/${articleId}`)
}

// 点赞/取消点赞评论
export const likeComment = (commentId) => {
    return http.post(`/square/comment/${commentId}/like`)
}

// 删除评论
export const deleteComment = (commentId) => {
    return http.delete(`/square/comment/${commentId}`)
}

// 获取我的关注列表（分页）
export const getFollowList = (page = 1, size = 10) => {
    return http.get('/square/userInfo/follow-page', {
        page,
        size
    })
}

// 获取最近联系人列表（分页）
export const getRecentContacts = (page = 1, size = 10, type = 'all') => {
    return http.get('/square/recent-contacts', {
        page,
        size,
        type  // chat: 仅聊天, interaction: 仅互动, all: 全部(默认)
    })
}

// 获取我的收藏列表（分页）
export const getMyFavorites = (page = 1, size = 10) => {
    return http.get('/square/user-data/my-favorites', {
        page,
        size
    })
}

// 获取我的动态列表（分页）
export const getMyDynamicList = (page = 1, size = 10) => {
    return http.get('/square/article/page', {
        page,
        size
    })
}

// 删除作品
export const deleteArticle = (id) => {
    return http.delete(`/square/article/${id}`)
}