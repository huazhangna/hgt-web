<template>
    <div  class="w">
        <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;个人用户（求职者端）

         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;1. 创建与管理简历
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;路径 A（首次创建）： 顶部导航栏 【简历】 → 进入引导页 → 点击 [立即创建简历] → 右侧滑出填写抽屉 → 填写基础信息保存。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;路径 B（编辑/管理）： 顶部导航栏 【简历】 → 进入 [简历管理工作台] → 编辑个人优势/工作经历/上传附件。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;路径 C（被动触发）： 职位详情页 → 点击 [立即申请] → （若无简历）自动弹出 [创建简历抽屉]。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;2. 职位申请与顾问对接
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;浏览职位： 顶部导航栏 【职位】 → 筛选城市/行业 → 进入职位详情页。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;申请职位（核心）： 职位详情页 → 点击 [立即申请] 或页面上的 [统一扫码入口] → 扫码添加专属顾问（企业微信）。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;联系顾问（备选入口）： 点击头像 → 进入 【个人中心】 → 点击 [我的顾问] → 扫码添加。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;3.网站客服与帮助
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;路径： 顶部导航栏 【客服】 
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;智能客服： 自动回答“如何发简历”、“审核时间”等基础问题。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;在线客服： 仅处理 网站Bug、账号登录失败 等技术问题（不负责推荐工作）。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;二、 企业用户（招聘端）
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;1. 企业入驻与认证
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;路径： 注册/登录 → 进入企业后台首页 → 侧边栏/快捷入口 【企业认证】。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;审核机制： 提交营业执照资料 → 调用工商局接口自动审核 → 审核通过即可发布职位。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;2. 发布职位
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;路径： 企业后台 → 【职位管理】 → [发布新职位]。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;类型： 全职引进 / 灵活用工（兼职）。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;3. 寻找与预约人才
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;路径： 左侧导航栏 → 【搜索人才】 → 浏览人才列表。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;操作： 点击 [查看简历] → 点击 [预约人才]。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;交付流程： 点击预约后 → 后台通知平台顾问 → 顾问人工联系人才核实意向 → 顾问通过微信向企业反馈结果。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;4. 账号管理
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;现状： 目前阶段，一个企业仅支持一个HR账号。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;说明：多账号协作功能将在后续版本开放。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;5.职位管理
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;在【职位管理】 列表中，可对职位进行以下操作：
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;[编辑]：修改职位描述或薪资。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;[关闭]：暂停该职位的招聘（简历通道关闭）。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;[删除]：永久删除该职位记录。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;三、 核心服务体系说明
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;双通道服务机制：
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;企业微信（顾问）： 是 “业务通道”。负责推人、约面试、谈薪资。入口在职位页二维码和个人中心。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;在线客服（网页）： 是 “技术通道”。负责修Bug、教怎么用网站。入口在导航栏。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;人才交付逻辑：
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;浏览： 企业可以自由搜索查看去敏简历。
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;
         <br> <br>&nbsp;&nbsp;&nbsp;&nbsp;触达： 企业不能直接打电话，必须点击“预约”，由平台顾问作为中间人进行撮合，保护双方隐私，确保匹配精准度。
    </div>
  </template>
  
  <script>
  export default {
  
  }
  </script>
  
  <style>
  
  </style>