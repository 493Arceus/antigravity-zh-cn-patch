/**
 * AntiGravity Client Chinese Localization Engine (zh-CN.js)
 * Fully exhaustive, deep-inspected runtime UI translator
 * Auto-generated: 2026-11-25T18:05:00.000Z
 */
(function() {
  'use strict';

  if (window.__AGY_ZH_CN_INITIALIZED__) return;
  window.__AGY_ZH_CN_INITIALIZED__ = true;

  // 1. Comprehensive Master Dictionary
  const DICT = {
  "New Conversation": "新建对话",
  "Conversation History": "对话历史",
  "Automations": "自动化任务",
  "Customizations": "自定义扩展",
  "Projects": "项目列表",
  "Conversations": "所有对话",
  "Settings": "设置",
  "No Project": "未关联项目",
  "Select a project": "选择项目",
  "Select Project": "选择项目",
  "New Project": "新建项目",
  "Create New Project": "创建新项目",
  "Search Projects": "搜索项目...",
  "Archive project": "归档项目",
  "Project Folders": "项目文件夹",
  "Project Settings": "项目设置",
  "Project Name": "项目名称",
  "Overview": "概览",
  "Files": "文件",
  "Terminal": "终端",
  "Terminals": "终端列表",
  "Open Terminal": "打开终端",
  "Split Terminal": "拆分终端",
  "Delete Terminal": "删除终端",
  "Add Terminal": "新建终端",
  "No active terminals": "没有活动的终端",
  "Standalone Terminals": "独立终端",
  "Standalone terminals": "独立终端",
  "Code Review": "代码审查",
  "Review": "审查",
  "Artifacts": "产物",
  "Context": "上下文",
  "History": "历史记录",
  "Feedback": "意见反馈",
  "Provide Feedback": "提供反馈",
  "Documentation": "官方文档",
  "Docs": "文档",
  "Learn more": "了解详情",
  "Learn more about": "了解更多关于",
  "Modified in": "修改于项目：",
  "See less": "收起",
  "Show more": "显示更多",
  "Show less": "收起",
  "Show Less": "收起",
  "Show All": "显示全部",
  "View Details": "查看详情",
  "Hide Details": "收起详情",
  "Toggle Sidebar": "切换左侧栏",
  "Toggle Auxiliary Pane": "切换辅助侧栏",
  "Toggle Overview Panel": "切换概览面板",
  "Auxiliary Pane": "辅助侧栏",
  "Sidecar View": "侧栏视图",
  "Custom View": "自定义视图",
  "Not in Project": "未归属项目",
  "Outside of Project": "项目外部",
  "Shortcuts": "快捷键",
  "Workspace": "工作区",
  "Workspaces": "工作区列表",
  "New Workspace": "新建工作区",
  "Workspace Name": "工作区名称",
  "Search workspaces...": "搜索工作区...",
  "Search Recent Workspaces": "搜索最近工作区",
  "Select workspace...": "选择工作区...",
  "Workspace name cannot be empty": "工作区名称不能为空",
  "Add Workspace": "添加工作区",
  "Open Workspace": "打开工作区",
  "Close Workspace": "关闭工作区",
  "Recent Workspaces": "最近工作区",
  "No workspace open": "未打开工作区",
  "Open Folder": "打开文件夹",
  "Open File": "打开文件",
  "Create fork in current workspace": "在当前工作区创建分支",
  "Create fork in shared workspace": "在共享工作区创建分支",
  "Create fork in new workspace": "在新工作区创建分支",
  "Failed to create workspace": "创建工作区失败",
  "Delete workspace": "删除工作区",
  "Ask anything, @ to mention, / for actions": "输入任何问题，按 @ 引用，输入 / 触发操作",
  "Ask anything, @ to mention": "输入任何问题，按 @ 引用",
  ", / for actions": "，输入 / 触发操作",
  "Ask anything...": "输入任何问题...",
  "Ask a question": "向智能体提问",
  "Send a message...": "发送消息...",
  "Send a message": "发送消息",
  "Type a message...": "输入消息...",
  "Search...": "搜索...",
  "Search": "搜索",
  "Search files": "搜索文件",
  "Search files...": "搜索文件...",
  "Search conversation...": "搜索对话...",
  "Search Conversations": "搜索对话",
  "Search settings": "搜索设置...",
  "Search commands": "搜索命令",
  "Search file contents...": "搜索文件内容...",
  "Search for files in the project...": "在项目中搜索文件...",
  "Type to search file contents": "输入以搜索文件内容",
  "Recent Files": "最近文件",
  "Recent files": "最近文件",
  "Files Changed": "已修改文件",
  "Searched files": "已检索文件",
  "Searched for files": "已检索文件",
  "Model": "模型选择",
  "Models": "模型管理",
  "Model Selection": "模型选择",
  "Select Model": "选择模型",
  "New": "新",
  "Notice": "提示",
  "Unavailable": "不可用",
  "View Usage": "查看用量",
  "Turbo": "极速模式",
  "Turbo Mode": "极速模式",
  "Turbo mode": "极速模式",
  "Thinking": "思考中",
  "Thinking Process": "思考过程",
  "Thinking...": "思考中...",
  "High": "深度思考 (High)",
  "Medium": "平衡思考 (Medium)",
  "Low": "精简思考 (Low)",
  "Fast": "快速模式",
  "Normal": "常规模式",
  "Autonomous Mode": "自主智能体模式",
  "Plan Mode": "规划模式",
  "Models & Usage": "模型与用量",
  "Manage your model quota and credits.": "管理您的模型配额与额度。",
  "Plan": "当前套餐",
  "Your Plan:": "当前套餐：",
  "Your Plan: Google AI Pro": "当前套餐：Google AI Pro",
  "You can upgrade to a Google AI Ultra plan to receive higher rate limits.": "您可以升级到 Google AI Ultra 套餐以获取更高的速率上限。",
  "Upgrade": "升级套餐",
  "Model Credits": "模型额外额度",
  "Enable AI Credit Overages": "启用 AI 超额抵扣额度",
  "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "开启后，当模型基础配额耗尽时，AntiGravity 将使用您的 AI 额外额度继续响应请求。AntiGravity 始终会优先消耗免费/基础套餐配额。",
  "Gemini Models": "Gemini 模型系列",
  "Claude and GPT models": "Claude 与 GPT 模型系列",
  "Weekly Limit Remaining": "每周剩余额度",
  "Five Hour Limit Remaining": "5小时滚动剩余额度",
  "Application": "应用设置",
  "Manage Antigravity app settings.": "管理 AntiGravity 客户端应用设置。",
  "Appearance": "外观偏好",
  "Notifications": "通知设置",
  "Notification Settings": "通知设置",
  "Developer": "开发者选项",
  "Editor": "编辑器设置",
  "Tab": "代码补全 (Tab)",
  "Jetski Chat": "聊天设置",
  "General": "常规设置",
  "Account": "账号与身份",
  "Keyboard Shortcuts": "键盘快捷键",
  "Advanced": "高级选项",
  "Advanced Settings": "高级设置",
  "Editor Settings": "编辑器设置",
  "Open Editor Settings": "打开编辑器设置",
  "Open Settings": "打开设置",
  "Close Settings": "关闭设置",
  "Experimental Features": "实验性功能",
  "Agent Security Settings": "智能体安全设置",
  "Skills and Rules Settings": "技能与规则设置",
  "About": "关于 AntiGravity",
  "Execution": "执行管理",
  "Queued Messages": "排队消息",
  "Configure when follow-up messages are sent.": "配置何时发送后续追加的消息。",
  "Keyboard shortcuts": "键盘快捷键",
  "Queue": "排队",
  "Send Immediately": "立即发送",
  "Configure agent execution, queued message delivery, and permissions.": "配置智能体执行、排队消息发送以及全局权限。",
  "Global Permissions": "全局权限",
  "Security Preset": "安全预设",
  "Controls the actions the agent can take.": "控制智能体可执行的操作权限。",
  "Tool Permissions": "工具权限",
  "Modify permissions for file, terminal, and MCP tools.": "修改文件、终端以及 MCP 工具的使用权限。",
  "Agent always asks for review.": "智能体始终请求代码审查。",
  "Every command requires approval.": "所有命令均需手动批准。",
  "Ask before sensitive operations.": "执行敏感操作前进行确认。",
  "Security agent decides if commands run.": "由安全决策智能体判断命令是否可执行。",
  "Automatically decide if commands run.": "自动判断并决定命令是否允许执行。",
  "Run all commands without restrictions.": "无限制运行所有命令 (极速模式)。",
  "Agent Behavior": "智能体行为",
  "Plan Review Policy": "规划审查策略",
  "Whether the agent asks you to review its documents.": "智能体是否要求您审查其规划文档。",
  "Always Proceed": "始终执行",
  "Always Ask": "始终询问",
  "Type": "输入",
  "and select": "并选择",
  "to have the agent generate a plan.": "以让智能体生成规划。",
  "Network Permissions": "网络访问权限",
  "Network Access Rules": "网络访问规则",
  "Configure allowed and denied URLs for reading.": "配置允许和禁止读取的 URL 地址。",
  "Terminal & Tooling Permissions": "终端与工具权限",
  "Terminal Commands": "终端命令",
  "Allow/deny specific terminal commands.": "允许或拒绝特定的终端命令。",
  "Commands Outside Sandbox": "沙盒外终端命令",
  "Configure allowed commands outside the sandbox.": "配置允许在沙盒外部运行的命令。",
  "Allow/deny agent command execution outside the sandbox.": "允许或拒绝智能体在沙盒外执行命令。",
  "Run terminal commands with sandbox restrictions.": "在沙盒隔离限制下运行终端命令。",
  "Allow sandboxed commands to make network requests.": "允许沙盒中的命令发起网络请求。",
  "A shell setup script run before every command the agent executes.": "在智能体执行每条命令前运行的 Shell 初始化脚本。",
  "The agent auto-executes commands matched by an allow list entry.": "智能体自动执行匹配允许列表的命令。",
  "The agent asks for permission before executing commands matched by a deny list entry.": "智能体执行匹配拒绝列表的命令前需征得许可。",
  "Browser": "浏览器智能体 (Browser)",
  "Configure the browser subagent. It requires Google Chrome to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "配置浏览器子智能体。此功能需要系统中安装 Google Chrome。您可以通过在对话框中键入 /browser 来调用浏览器子智能体。",
  "Browser Javascript Execution Policy": "浏览器 JavaScript 执行策略",
  "Controls whether the agent can run custom JavaScript to automate complex browser actions.": "控制智能体是否可以运行自定义 JavaScript 脚本以实现复杂浏览器操作自动化。",
  "Browser Actuation Rules": "浏览器操作控制规则",
  "Configure allowed and denied URLs for browser actuation.": "配置允许和禁止浏览器执行操作的 URL 网址。",
  "Edit": "编辑",
  "Remote Control": "远程控制",
  "Enable Remote Control": "启用远程控制",
  "Work with local agents from another device.": "通过其他设备远程连接并使用本地智能体。",
  "To modify notification settings, open your operating system's system preferences.": "如需修改系统通知偏好，请打开操作系统的系统设置。",
  "Open System Preferences": "打开系统设置",
  "App version": "客户端版本号",
  "Prevent Sleep": "防止系统休眠",
  "Prevent the computer from sleeping while the app is running.": "在应用运行期间防止计算机进入睡眠状态。",
  "Keep In Menu Bar": "保持在托盘菜单栏",
  "Keep the app accessible from the menu bar and running in the background when all windows are closed.": "在所有窗口关闭后，保持应用在后台运行并可通过菜单栏托盘访问。",
  "Automatic Check for Updates": "自动检查更新",
  "Automatically prompt you to restart and update when a new version is available.": "有新版本可用时自动提示您重启以更新应用。",
  "Contrast": "对比度",
  "Strong": "增强对比",
  "Light Theme": "浅色主题配色",
  "Dark Theme": "深色主题配色",
  "Preset": "配色预设",
  "Background": "背景色",
  "Foreground": "前景色",
  "Accent": "强调高亮色",
  "Chat Settings": "聊天界面偏好",
  "Narrow": "紧凑居中",
  "Wide": "宽屏居中",
  "Verbose Agent Chat": "详细思考过程",
  "Display and preserve intermediate thinking steps.": "展示并保留思考过程步骤。",
  "Custom Context Menus": "自定义右键快捷菜单",
  "Replace the default browser right-click menu with quick actions.": "使用右键快捷菜单替换默认浏览器右键菜单。",
  "Conversation Width": "对话面板宽度",
  "Configure the maximum width of the conversation panel.": "设置对话面板的最大宽度。",
  "Configure the default width of markdown artifacts.": "配置 Markdown 产物视图的默认宽度。",
  "Theme": "界面主题",
  "Dark": "深色",
  "Light": "浅色",
  "System": "跟随系统",
  "Default Dark": "默认深色",
  "Default Light": "默认浅色",
  "Suggestions in Editor": "编辑器行内建议",
  "Show suggestions when typing in the editor": "在编辑器中键入时显示代码建议",
  "Tab to Jump": "Tab 跳转建议",
  "Predict the location of your next edit and navigate you there with a tab keypress.": "预测下一次编辑位置，按 Tab 键即可快速跳转。",
  "Tab to Import": "Tab 导入代码",
  "Quickly add and update imports with a tab keypress.": "按 Tab 键快速添加和更新导入语句 (Imports)。",
  "Tab Speed": "Tab 建议响应速度",
  "Set the speed of tab suggestions": "设置 Tab 代码补全建议的触发响应速度",
  "Highlight After Accept": "接受后高亮新代码",
  "Highlight newly inserted text after accepting a Tab completion.": "接受 Tab 补全后高亮显示新插入的代码。",
  "Tab Gitignore Access": "Tab 访问 .gitignore 文件",
  "Allow Tab to view and edit the files in .gitignore. Use with caution if your .gitignore lists files containing credentials, secrets, or other sensitive information.": "允许 Tab 查看和编辑 .gitignore 中指定的文件。若包含机密请谨慎使用。",
  "Confirm Window Reload": "确认重载窗口",
  "Toggle if a confirmation is shown when using the \"Reload Window\" button.": "使用“重新加载窗口”时是否弹出确认提示。",
  "Enable Demo Mode (Beta)": "演示模式 (测试版)",
  "Show Selection Actions": "显示选区快捷按钮",
  "Show \"Edit\" and \"Chat\" buttons when selecting text in the editor.": "在编辑器中选中文本时显示“编辑”和“对话”快捷操作按钮。",
  "Play a sound when the agent finishes generating a response.": "当智能体完成回复生成时播放提示音。",
  "Show browser notifications when your action is needed or execution finishes.": "当需要您操作或执行完成时显示系统通知。",
  "Automatically expand the Changes Overview toolbar when the agent finishes generating a response.": "当智能体完成回复生成时，自动展开更改概览工具栏。",
  "Accept all": "全部接受",
  "Reject all": "全部拒绝",
  "Accept": "接受",
  "Reject": "拒绝",
  "Save": "保存",
  "Cancel": "取消",
  "Delete": "删除",
  "Delete Conversation": "删除会话",
  "Delete Task": "删除任务",
  "Delete Skill": "删除技能",
  "Delete MCP Server": "删除 MCP 服务",
  "Delete Permanently": "永久删除",
  "Confirm": "确认",
  "Proceed": "继续执行",
  "Deny": "拒绝执行",
  "Dismiss": "忽略",
  "Skip": "跳过",
  "Submit": "提交",
  "Clear": "清除",
  "Reset": "重置",
  "Retry": "重试",
  "Try again": "重试",
  "Stop": "停止",
  "Stop generating": "停止生成",
  "Send": "发送",
  "Copy": "复制",
  "Copied": "已复制",
  "Copied!": "已复制！",
  "Copied to clipboard": "已复制到剪贴板",
  "Copy Path": "复制完整路径",
  "Copy link": "复制链接",
  "Copy error": "复制错误信息",
  "Copy value": "复制值",
  "Copy Config File Path": "复制配置文件路径",
  "Close": "关闭",
  "Back": "返回",
  "Next": "下一步",
  "Previous": "上一步",
  "Finish": "完成",
  "Apply": "应用",
  "Refresh": "刷新",
  "Manage": "管理",
  "Install": "安装",
  "Uninstall": "卸载",
  "Enable": "启用",
  "Disable": "禁用",
  "Enabled": "已启用",
  "Disabled": "已禁用",
  "Rename": "重命名",
  "Create": "创建",
  "Installed": "已安装",
  "Global": "全局",
  "Inherit Global": "继承全局",
  "Default": "默认",
  "Unknown": "未知",
  "Other": "其他",
  "Running": "运行中",
  "Idle": "空闲",
  "Done": "已完成",
  "Failed": "失败",
  "Error": "错误",
  "Warning": "警告",
  "Info": "提示",
  "Success": "成功",
  "Open": "打开",
  "Open in editor": "在编辑器中打开",
  "Open in new tab": "在新标签页打开",
  "Open in Code Search": "在代码搜索中打开",
  "Code Search": "代码搜索",
  "Reveal in File Explorer": "在系统资源管理器中显示",
  "Agent": "智能体",
  "Agents": "智能体列表",
  "Subagent": "子智能体",
  "Subagents": "子智能体",
  "Child Subagents": "下级子智能体",
  "No subagents": "无子智能体",
  "Stop Subagent": "停止子智能体",
  "Invoked subagent": "调用子智能体",
  "Fix with Agent": "让智能体排查修复",
  "Project Agent": "项目智能体",
  "Custom Agents": "自定义智能体",
  "Agent Stopped": "智能体已停止",
  "Agent is analyzing": "智能体正在分析",
  "Queue message": "消息加入排队",
  "Plugins": "插件中心",
  "Plugin": "插件",
  "No plugins available": "暂无可用插件",
  "Loading plugin...": "正在加载插件...",
  "Create plugin": "创建插件",
  "Create a Plugin with the Agent": "通过智能体创建插件",
  "Loading installed plugins...": "正在加载已安装插件...",
  "No matching plugins found": "未找到匹配插件",
  "MCP Servers": "MCP 服务器",
  "MCP Tools": "MCP 工具",
  "Unknown Server": "未知服务器",
  "Background Tasks": "后台任务",
  "Background Task": "后台任务",
  "Background Task Output": "后台任务输出",
  "Cancel Task": "取消任务",
  "Scheduled Tasks": "定时计划任务",
  "Skills": "技能库",
  "Skill": "技能",
  "Rules": "自定义规则",
  "Staged Changes": "暂存更改",
  "Branch Changes": "分支更改",
  "Diff": "差异对比",
  "All changes saved": "所有更改已保存",
  "No changes detected": "未检测到代码更改",
  "Request Review": "发起代码审查",
  "all agent edits": "智能体全部修改",
  "Canceled edit to": "已取消对以下文件的编辑：",
  "File Diff Comments": "代码比对评论",
  "File Comments": "文件评论",
  "Are you sure you want to delete this conversation? This action cannot be undone.": "您确定要删除此会话吗？此操作无法撤销。",
  "Are you sure you want to delete": "确定要删除吗：",
  "Just now": "刚刚",
  "Untitled Conversation": "未命名对话",
  "Walkthrough": "实施总结",
  "Antigravity Localization Plan": "汉化规划方案",
  "Loading...": "加载中...",
  "Creating...": "创建中...",
  "Removing...": "移除中...",
  "Saving...": "保存中...",
  "Searching...": "搜索中...",
  "Version": "客户端版本",
  "Release channel": "发布通道",
  "Check for updates": "检查更新...",
  "Checking for updates...": "正在检查更新...",
  "Update Available": "发现新版本可用",
  "Update Anyway": "仍然更新",
  "Update": "更新",
  "Last Updated": "最后更新时间",
  "Sign in with Google": "使用 Google 账号登录",
  "Sign In": "登录",
  "Sign Out": "退出登录",
  "Signed in as": "当前登录账号：",
  "Your Plan: ": "当前套餐：",
  "Your Plan: Google AI Ultra": "当前套餐：Google AI Ultra",
  "Gemini 4 Argon": "Gemini 4 Argon",
  "Gemini 4 Argon Weekly Limit": "Gemini 4 Argon 每周额度",
  "Gemini 4 Argon 5-Hour Limit": "Gemini 4 Argon 5小时滚动额度",
  "Gemini 4 Argon Five Hour Limit": "Gemini 4 Argon 5小时滚动额度",
  "Weekly Limit": "每周额度",
  "Five Hour Limit": "5小时滚动额度",
  "5-Hour Limit": "5小时滚动额度",
  "Daily Limit": "每日额度",
  "Monthly Limit": "每月额度",
  "Refreshing...": "正在刷新...",
  "Refreshing": "正在刷新",
  "Your quota for this model is running low.": "该模型的可用配额即将耗尽。",
  "New models have been enabled for you!": "已为您启用新模型！",
  "Select a model in the model selector": "请在模型选择器中选择模型",
  "Dismiss Tip": "忽略提示",
  "Custom models are only supported on Linux machines.": "自定义模型仅支持在 Linux 系统上运行。",
  "Edit Model": "编辑模型",
  "Add Model": "添加模型",
  "Loading models...": "正在加载模型列表...",
  "No models available": "无可用的模型",
  "GPT-OSS will be removed from Antigravity on November 2, 2026.": "GPT-OSS 将于 2026 年 11 月 2 日从 AntiGravity 中下线。",
  "Refresh quota and credits data": "刷新配额与额度数据",
  "No quota information available.": "暂无可用配额信息。",
  "No token data available.": "暂无可用 Token 数据。",
  "Model Quota": "模型配额",
  "No Model Selected": "未选择模型",
  "Fill": "占满全宽",
  "Markdown Artifact Width": "Markdown 产物宽度",
  "Configure the agent's visual theme and display preferences.": "配置智能体的界面主题与显示偏好。",
  "Layout Controls": "界面布局控件",
  "Manage Jetski app settings.": "管理 Jetski 客户端应用设置。",
  "Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.": "有新版本可用时自动提示重启应用。禁用后，您可在应用菜单中手动检查更新。",
  "Manage your conversations from the companion website.": "通过配套网站远程管理您的对话。",
  "Continue your work from another device with Remote Control. Scan the QR code or open the link below.": "使用远程控制在其他设备上继续工作。扫描二维码或打开下方链接。",
  "Open in Remote Control": "在远程控制中打开",
  "Scan the code to open this device in Remote Control, or": "扫描二维码在远程控制中打开此设备，或",
  "A label for this computer when you connect from another device. Changing it reconnects.": "从其他设备连接时此计算机的名称标识。修改后将重新连接。",
  "Device Name": "设备名称",
  "Nickname": "设备别名",
  "Enter device name...": "输入设备名称...",
  "These settings can only be changed on the computer running the app, not from a remote session.": "这些设置只能在运行该应用的计算机上修改，无法在远程会话中更改。",
  "Manage your notification preferences.": "管理您的通知偏好设置。",
  "Enable Notifications for Agent": "为智能体启用系统通知",
  "Sound": "提示音",
  "Enable Sounds for Agent": "为智能体启用提示音",
  "When enabled, Antigravity will play a sound when Agent finishes generating a response.": "启用后，当智能体生成完回复时 AntiGravity 将播放提示音。",
  "Set the volume of agent sounds.": "设置智能体提示音音量。",
  "Volume": "音量",
  "Auto-Expand Changes Overview": "自动展开更改概览",
  "When enabled, the Changes Overview toolbar will automatically expand when Agent finishes generating a response.": "启用后，智能体完成回复时将自动展开更改概览工具栏。",
  "Enable Browser Tools": "启用浏览器工具",
  "Let the agent use browser tools to open URLs, read web pages, and interact with browser content. This gives the agent access to important (and often critical) knowledge and methods of validation, but any browser integration does increase exposure to external malicious parties for security exploits.": "允许智能体使用浏览器工具打开 URL、读取网页以及与网页内容交互。这为智能体提供了关键的信息检索与验证能力，但也会增加暴露给外部恶意站点的风险。",
  "Browser Actuation Permissions": "浏览器操作权限",
  "Chrome Binary Path": "Chrome 可执行文件路径",
  "Path to the Chrome/Chromium executable. Leave empty for auto-detection.": "Chrome 或 Chromium 可执行文件的路径。留空则自动检测。",
  "Browser User Profile Path": "浏览器用户配置目录路径",
  "Custom path for the browser user profile directory. Leave empty for default (~/.gemini/antigravity-browser-profile).": "浏览器用户配置文件目录的自定义路径。留空则使用默认路径 (~/.gemini/antigravity-browser-profile)。",
  "Browser CDP Port": "浏览器 CDP 调试端口",
  "Port number for Chrome DevTools Protocol remote debugging. Leave empty for default (9222).": "Chrome DevTools Protocol (CDP) 远程调试端口号。留空则使用默认端口 (9222)。",
  "Inline Actions": "行内操作浮卡",
  "Show a floating notification card when background conversations need your input. Answer questions, approve commands, and grant permissions without leaving your current conversation. Share feedback at go/inline-actions-feedback.": "当后台对话需要您的输入时显示悬浮通知卡片。无需离开当前对话即可回答问题、批准命令和授予权限。",
  "Adds an Autonomous Mode switch to the modes dropdown below the input box. Turns sent with it on run non-interactively: the agent does not ask questions or request new permissions.": "在输入框下方的模式下拉菜单中添加自主模式开关。开启后以非交互方式运行：智能体不会提问或请求新权限。",
  "Let the agent access past conversations to inform its responses.": "允许智能体访问过去的对话历史以作为回答参考。",
  "When enabled, the agent will be able to access past conversations to inform its responses.": "启用后，智能体将能够访问过往对话历史以辅助回答。",
  "Auto-Open Edited Files": "自动打开编辑过的文件",
  "Open files in the background if the agent creates or edits them": "当智能体创建或编辑文件时在后台自动打开文件",
  "Open files in the background if Agent creates or edits them": "当智能体创建或编辑文件时在后台自动打开",
  "Open Agent on Reload": "重载时打开智能体",
  "Open the agent panel on window reload": "在窗口重新加载时自动打开智能体面板",
  "Open Agent panel on window reload": "在窗口重新加载时自动打开智能体面板",
  "Permission Settings": "权限设置",
  "Permissions": "权限管理",
  "Permission Details": "权限详情",
  "Permission Preset": "权限预设",
  "File Permissions": "文件访问权限",
  "Commands the agent can run outside the sandbox in this workspace.": "智能体在此工作区内可在沙盒外部运行的命令。",
  "Commands the agent can run outside the sandbox.": "智能体可在沙盒外部运行的命令。",
  "Configure allowed terminal commands.": "配置允许执行的终端命令。",
  "Configure allowed and denied paths for file reads and writes.": "配置允许和禁止读取与写入的文件路径。",
  "Paths the agent can read.": "智能体可读取的文件路径。",
  "Paths the agent can modify.": "智能体可修改的文件路径。",
  "Paths the agent can read inside this workspace.": "智能体在此工作区内可读取的文件路径。",
  "Paths the agent can modify inside this workspace.": "智能体在此工作区内可修改的文件路径。",
  "File Access Rules": "文件访问规则",
  "File Reads": "文件读取",
  "File Writes": "文件写入",
  "Read Files": "读取文件",
  "Write Files": "写入文件",
  "Read URLs": "读取网页 URL",
  "Execute URLs": "执行网页 URL",
  "All tools (*)": "所有工具 (*)",
  "Browser tools (browser_.*)": "浏览器工具 (browser_.*)",
  "External tools the agent can call via Model Context Protocol.": "智能体可通过模型上下文协议 (MCP) 调用的外部工具。",
  "Agent security mode": "智能体安全模式",
  "Agent will always ask to review in strict mode.": "在严格模式下，智能体将始终请求审查。",
  "Agent cannot modify files outside of the workspace in strict mode.": "在严格模式下，智能体不能修改工作区外部的文件。",
  "Strict Mode": "严格模式",
  "Enforce settings that prevent the agent from autonomously running targeted exploits and require human review for all agent actions. Visit antigravity.google/docs/strict-mode for details.": "强制启用安全策略，防止智能体自主执行潜在危险操作，并对所有操作强制要求人工审查。详情请参阅 antigravity.google/docs/strict-mode。",
  "Agent Non-Workspace File Access": "智能体跨工作区文件访问",
  "Allows the agent to access files outside of your current workspace.": "允许智能体访问当前工作区外部的文件。",
  "Allow the agent to automatically view and edit files outside the current workspace. Use with caution: this gives the agent access to additional potentially-relevant information, but also allows the agent to access credential files, secrets, and other files outside of the workspace that could be targeted in prompt injection attacks or other exploits by malicious actors.": "允许智能体自动查看和编辑当前工作区之外的文件。请谨慎使用：虽然这能为智能体提供更多相关信息，但也可能使其接触到凭据、密钥等敏感文件，存在提示词注入等安全风险。",
  "Outside of folders file access policy": "工作区文件夹外文件访问策略",
  "Configures how the agent tries to access files outside of its working folders.": "配置智能体访问工作文件夹外部文件的方式。",
  "Enable Terminal Sandbox": "启用终端沙盒",
  "Sandbox Allow Network": "沙盒允许网络连接",
  "When enabled, sandboxed commands are allowed to make network requests.": "启用后，沙盒中的命令将被允许发起网络请求。",
  "Restricts agent tools to a secure, isolated local sandbox.": "将智能体工具限制在安全隔离的本地沙盒中运行。",
  "Enable Sandbox Mode (Preview)": "启用沙盒模式 (预览)",
  "Command Setup Script": "命令初始化脚本",
  "Enable Shell Integration": "启用 Shell 集成",
  "Use the IDE's shell integration to detect and report terminal command execution. When disabled, the agent uses its own shell. Restart the application for this to take effect.": "使用 IDE 的 Shell 集成来检测并报告终端命令执行。禁用时，智能体将使用独立 Shell。需重启应用生效。",
  "When enabled, Agent will use IDE's shell integration to detect and report terminal command execution.": "启用后，智能体将使用 IDE 的 Shell 集成检测并报告终端命令执行。",
  "Terminal Command Auto Execution": "终端命令自动执行",
  "Allow List Terminal Commands": "终端命令允许白名单",
  "Deny List Terminal Commands": "终端命令拒绝黑名单",
  "Terminal commands the agent can execute in this workspace.": "智能体在此工作区中可执行的终端命令。",
  "Terminal commands the agent can execute.": "智能体可执行的终端命令。",
  "Controls whether terminal commands require your approval before running.": "控制终端命令在运行前是否需要您的批准。",
  "Modify permissions for file and terminal tools.": "修改文件与终端工具的使用权限。",
  "Agent never asks for review. This maximizes the autonomy of the Agent, but also has the highest risk of the Agent operating over unsafe or injected Artifact content.": "智能体从不请求审查。这最大化了智能体的自主性，但也有执行不安全内容的最高风险。",
  "The agent never asks for confirmation before executing terminal commands (except those in the Deny list). This provides the agent with the maximum ability to operate over long periods without intervention, but also has the highest risk of the agent executing an unsafe terminal command.": "智能体在执行终端命令前从不请求确认（拒绝列表中的命令除外）。这使智能体能够长时间自主运行，但也具有执行不安全命令的高风险。",
  "The agent always asks for confirmation before executing terminal commands (except those in the Allow list).": "智能体在执行终端命令前始终请求确认（允许列表中的命令除外）。",
  "Active environment: os=": "当前环境: 系统=",
  "Add": "添加",
  "Add MCP": "添加 MCP 服务",
  "Advanced Command Access": "高级命令访问权限",
  "Advanced File Access": "高级文件访问权限",
  "Advanced Web Access": "高级网页访问权限",
  "Agent Auto-Fix Lints": "智能体自动修复 Lint 代码检查错误",
  "Also includes": "同时包含",
  "Ask about your code or any topic, get clear answers.": "就您的代码或任何话题提问，获得清晰准确的解答。",
  "Auto (detected)": "自动 (已检测)",
  "Automatically reproduce bugs, trace causes, test fixes.": "自动复现问题 Bug、排查根本原因并测试修复方案。",
  "Automation": "自动化任务",
  "Best of N": "Best of N 多方案对比",
  "Binary": "可执行文件类型",
  "Build new features": "构建新功能",
  "Build with Google": "通过 Google 技术构建",
  "By using this app, you agree to its": "使用此应用程序即表示您同意其",
  "Choose the experience that fits how you work.": "选择最契合您工作流的操作体验。",
  "Command:": "命令：",
  "Configure GitHub access policies.": "配置 GitHub 访问策略。",
  "Configure editor-specific behaviors and shortcuts.": "配置编辑器特定的行为与快捷键。",
  "Configure external tools via Model Context Protocol.": "通过模型上下文协议 (MCP) 配置外部工具。",
  "Configure tab completion, suggestions, and navigation behavior.": "配置 Tab 代码补全、智能建议和导航行为。",
  "Configure workspace-specific permissions, resources, and customizations.": "配置工作区特定的权限、资源和自定义扩展。",
  "Conversation": "对话",
  "Current parameter: ": "当前参数：",
  "Custom Flags": "自定义特性开关 (Flags)",
  "Debug and fix": "调试与修复",
  "Delete Hook": "删除 Hook 钩子",
  "Developer-only tools. These settings are stored locally in this browser and do not affect other users.": "开发者专用工具。这些设置仅保存在本地当前浏览器中，不会影响其他用户。",
  "Draft documents, emails, and notes that sound like you.": "起草符合您风格与语气的技术文档、邮件或备忘录。",
  "Electron (Android Desktop)": "Electron (安卓桌面端)",
  "Electron (Desktop)": "Electron (桌面原生端)",
  "Electron (Gemini App)": "Electron (Gemini 应用)",
  "Email": "电子邮箱",
  "Enable Telemetry": "启用遥测数据收集",
  "Enter Google Cloud Project Details": "输入 Google Cloud 项目详情",
  "Enter URL pattern...": "输入 URL 匹配模式...",
  "Enter command (e.g., git, blaze)...": "输入终端命令 (例如 git, npm)...",
  "Enter file or directory path...": "输入文件或目录路径...",
  "Enter tool name or server...": "输入工具名称或服务标识...",
  "Enterprise": "企业版",
  "Error: ": "错误：",
  "Explain and Fix in Current Conversation": "在当前对话中解释并修复",
  "Extension": "编辑器扩展插件",
  "Extension (Cider)": "扩展插件 (Cider)",
  "Extension (Eclipse)": "扩展插件 (Eclipse)",
  "Extension (VS Code)": "扩展插件 (VS Code)",
  "Extension (Visual Studio)": "扩展插件 (Visual Studio)",
  "External": "外部公开用户",
  "Failed to parse settings. Fix and restart.": "解析配置文件失败，请修复后重启客户端。",
  "Feature Environment Override": "特性运行环境覆盖",
  "File Access": "文件访问权限",
  "Flags come from Mendel experiments and from the host app. Overrides are local to this browser and change how every feature gated on the flag resolves. Some features are only read at startup — reload the window if a change does not take effect.": "特性开关来自 Mendel 灰度实验和宿主应用。覆盖项仅作用于本地浏览器，可更改受门控控制的各个特性的表现。部分特性仅在启动时读取，若未生效请重新加载窗口。",
  "Follow the guide at": "参考操作指南：",
  "For Antigravity Business consumption options, see": "关于 AntiGravity 商业版额度使用方案，请参阅",
  "For a full list of available locations and deployment endpoints, please refer to the": "如需查看可用区域与部署端点的完整列表，请参考",
  "Get Anything Done with ": "借助 AI 高效搞定任何任务：",
  "GitHub": "GitHub",
  "Google (internal)": "Google (内部)",
  "Google Chrome": "Google Chrome",
  "Google Cloud Project ID": "Google Cloud 项目 ID",
  "Google3 chats will be regrouped into their workspaces in the sidebar.": "Google3 对话将在侧栏中按对应的工作区进行重新归类分组。",
  "Hand off a feature and come back to working code.": "下发功能需求给智能体，稍后直接收获已实现并经过验证的代码。",
  "Hook will only trigger if the tool name matches run_command or view_file.": "仅当工具名称匹配 run_command 或 view_file 时触发 Hook。",
  "Hook will only trigger if the tool name matches run_command.": "仅当工具名称匹配 run_command 时触发 Hook。",
  "Hook will only trigger if the tool name starts with browser_.": "仅当工具名称以 browser_ 开头时触发 Hook。",
  "Hook will trigger if any tool is executed.": "执行任何工具时均触发 Hook。",
  "Host Environment": "宿主环境",
  "Hub": "中心 Hub",
  "IDE (editor)": "IDE (代码编辑器)",
  "Installed MCP Servers": "已安装的 MCP 服务",
  "Keyboard shortcuts for quick navigation and control.": "用于快速导航与全局控制的键盘快捷键。",
  "Labs": "实验室",
  "Learn more.": "了解详情。",
  "Linux": "Linux",
  "Loading MCP servers...": "正在加载 MCP 服务器...",
  "Loading custom agents...": "正在加载自定义智能体...",
  "Loading licenses...": "正在加载许可协议...",
  "Loading plugins...": "正在加载插件列表...",
  "Local Permissions": "本地权限",
  "Local Windows environment": "本地 Windows 环境",
  "Location": "位置",
  "Location: ": "位置：",
  "MCP Configuration Error:": "MCP 配置错误：",
  "MCP Servers Disabled": "MCP 服务器已禁用",
  "MacOS": "macOS",
  "Manage your plan, credentials, and general preferences.": "管理您的方案套餐、身份凭证与通用偏好。",
  "Managed by Enterprise Gateway": "由企业网关托管",
  "Marketing Emails": "营销与产品资讯邮件",
  "Marketplace": "插件市场",
  "Marketplace Gallery URL": "插件市场服务地址 (Gallery URL)",
  "Marketplace Item URL": "插件市场详情地址 (Item URL)",
  "Navigation": "导航",
  "Next Pane Tab": "下一个分栏标签页",
  "No Custom Agents or Plugins": "暂无自定义智能体或插件",
  "No MCP servers installed": "未安装 MCP 服务器",
  "No Plugins Available": "暂无可用插件",
  "No matching flags": "未找到匹配的特性开关",
  "No matching project folders. Apply to use the custom URI.": "未找到匹配的项目文件夹。点击应用以使用自定义 URI。",
  "No plugins available.": "暂无可用插件。",
  "Not Signed In": "未登录",
  "Not referenced by any feature (": "未被任何特性引用 (",
  "Open File Search": "打开文件搜索",
  "Open MCP Config": "打开 MCP 配置",
  "Operating System": "操作系统",
  "Options": "选项",
  "Organization Allowed Domains (Read-Only)": "组织允许的域名 (只读)",
  "Other License": "其他软件许可",
  "Override feature environment": "覆盖特性运行环境",
  "Paste auth code": "在此粘贴授权码",
  "Path copied!": "路径已复制！",
  "Planning": "规划中",
  "Plugin Operation Error:": "插件操作错误：",
  "Plugin: ": "插件：",
  "Plugins are packaged collections of skills and MCPs to help the Agent": "插件是打包的技能与 MCP 集合，用于扩展智能体能力",
  "Plugins are packaged collections of skills and MCPs to help the Agent in ": "插件是打包的技能与 MCP 集合，用于扩展智能体在特定场景下的能力：",
  "Previous Pane Tab": "上一个分栏标签页",
  "Project 4K": "知识办公",
  "Project ID: ": "项目 ID：",
  "Recommended": "推荐",
  "Refresh MCP servers": "刷新 MCP 服务器",
  "Regroup Google3 Chats": "重组 Google3 对话",
  "Reopen Locally": "在本地重新打开",
  "Research anything": "研究任何知识与技术",
  "Run the app against a Linux environment. Connecting relaunches the app into the selected WSL distro.": "在 Linux 环境中运行此应用。连接后将重新启动应用并挂载至所选 WSL 发行版。",
  "Search flags": "搜索特性开关...",
  "Select one of the ": "选择以下选项之一：",
  "Select or enter a workspace URI": "选择或输入工作区 URI",
  "Select your license": "选择您的软件许可",
  "Selection Actions": "选区快捷操作",
  "Setup script failed.": "初始化脚本执行失败。",
  "Setup script ran successfully.": "初始化脚本执行成功。",
  "Sign in with a different account": "使用其他账号登录",
  "Simulate a different host (Electron, desktop or mobile Web, Extension, remote control, or installed PWA).": "模拟不同的宿主环境（Electron、桌面端/移动端 Web、扩展插件、远程控制或已安装的 PWA）。",
  "Simulate a different user cohort (Google, External, Enterprise).": "模拟不同的用户群体类型（Google 内部、外部公开用户、企业用户）。",
  "Simulate running on a different OS.": "模拟在不同的操作系统上运行。",
  "Terms of Service": "服务条款",
  "The app is currently connected to a WSL distro. Reopening locally relaunches it directly on Windows.": "应用当前已连接到 WSL 发行版。选择“在本地重新打开”将直接在 Windows 原生环境中重启应用。",
  "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.": "下方明细显示了规则、技能和 MCP 等扩展占用的 Token 用量。若超出限额，较长的规则将降级为路径指针，过大的扩展项将被自动排除。",
  "There are currently no Build with ": "目前暂无可用的 Build with ",
  "There are no customizations enabled.": "当前未启用任何自定义扩展。",
  "These MCP allowlist rules are enforced by your organization's administrator.": "这些 MCP 允许列表规则由组织管理员强制执行。",
  "These allowed domain rules are set by your organization's administrator and cannot be removed.": "这些域名允许规则由您的组织管理员设置，无法移除。",
  "This Google Cloud project is not supported. Input a different project, or sign in with another account.": "不支持此 Google Cloud 项目。请输入其他项目或使用其他账号登录。",
  "This migration may mess up your settings, chats, and sidebar.": "此迁移可能会影响您的偏好设置、历史对话以及侧栏布局。",
  "This project was created for": "此项目创建用于：",
  "This sign-in option is only available to invited teams.": "此登录选项目前仅对受邀团队开放。",
  "Timeout:": "超时时间：",
  "To modify editor settings, open Settings within the editor window.": "如需修改编辑器设置，请在编辑器窗口内打开“设置”。",
  "Try out early-stage features before they ship. These may be changed or removed at any time. These features are experimental, and we make no guarantees about performance or functionality.": "在早期功能公开发布前抢先体验。这些功能可能随时更改或移除，属于实验性质，官方不作功能可用性承诺。",
  "Turn on a flag you don't have": "开启未分配的特性开关",
  "UI Actions": "界面快捷操作",
  "URLs the agent can actuate on in this workspace.": "智能体在此工作区内可执行自动化交互的 URL。",
  "URLs the agent can actuate on using the browser.": "智能体可通过浏览器执行自动化交互的 URL。",
  "URLs the agent can read or open in the browser.": "智能体可通过浏览器读取或打开的 URL。",
  "URLs the agent can read or open in this workspace.": "智能体在此工作区内可读取或打开的 URL。",
  "Use theme to be imported with settings": "使用随设置导入的主题",
  "User Type": "用户群体类型",
  "Validate": "验证",
  "Validating setup script…": "正在验证初始化脚本…",
  "We'll tailor the experience to you.": "我们将为您定制个性化的使用体验。",
  "Web (desktop)": "Web (桌面网页端)",
  "Web (desktop, PWA)": "Web (桌面 PWA 应用)",
  "Web (desktop, remote control)": "Web (桌面远程控制)",
  "Web (desktop, remote control, PWA)": "Web (桌面远程控制 PWA)",
  "Web (mobile)": "Web (移动网页端)",
  "Web (mobile, PWA)": "Web (移动端 PWA 应用)",
  "Web (mobile, remote control)": "Web (移动端远程控制)",
  "Web (mobile, remote control, PWA)": "Web (移动端远程控制 PWA)",
  "What best describes you?": "哪项最符合您的使用需求？",
  "When enabled, 'Explain and Fix' actions will continue in the current conversation instead of starting a new one.": "启用后，“解释并修复”操作将在当前对话中继续，而不是启动新对话。",
  "When enabled, Agent is given awareness of lint errors created by its edits and may fix them without explicit user prompting.": "启用后，智能体将感知其修改产生的 Lint 错误并尝试自动修复。",
  "When enabled, the values below replace the auto-detected OS, host, binary, and user type used for feature gating.": "启用后，下方设置将覆盖自动检测到的操作系统、宿主环境、可执行文件及用户类型等特性门控判定参数。",
  "Windows": "Windows",
  "Windows Subsystem for Linux": "适用于 Linux 的 Windows 子系统 (WSL)",
  "Workspace Command Access": "工作区命令权限",
  "Workspace Creation": "工作区创建",
  "Workspace File Access": "工作区文件权限",
  "Workspace URI Switcher": "工作区 URI 切换器",
  "Workspace URI query parameter": "工作区 URI 查询参数",
  "Workspace Web Access": "工作区网络权限",
  "Write and edit docs": "编写与编辑技术文档",
  "You don't have any custom agents or plugins configured. Create agent scripts in the agents/ directory or add plugins to the plugins/ directory inside your Gemini configuration folder.": "您尚未配置任何自定义智能体或插件。可在 Gemini 配置目录下的 agents/ 目录创建智能体脚本，或在 plugins/ 目录添加插件。",
  "Your administrator has disabled MCP servers for this workspace.": "您的管理员已在此工作区中禁用了 MCP 服务器。",
  "Your agent’s ability to execute commands is also controlled by enterprise security policies.": "您的智能体执行命令的权限同时受企业安全策略管控。",
  "documentation": "官方文档",
  "official documentation": "官方文档",
  "plan": "规划 (plan)",
  "run_command": "运行命令 (run_command)",
  "run_command or view_file": "运行命令或查看文件",
  "the ": " ",
  "Flags come from Mendel experiments and from the host app. Overrides are local to this browser and change how every feature gated on the flag resolves. Some features are only read at startup \\u2014 reload the window if a change does not take effect.": "特性开关来自 Mendel 灰度实验和宿主应用。覆盖项仅作用于本地浏览器，可更改受门控控制的各个特性的表现。部分特性仅在启动时读取，若未生效请重新加载窗口。",
  "Validating setup script\\u2026": "正在验证初始化脚本…",
  "Your agent\\u2019s ability to execute commands is also controlled by enterprise security policies.": "您的智能体执行命令的权限同时受企业安全策略管控。",
  "go/jetski-projects-migration": "项目迁移指南 (go/jetski-projects-migration)",
  "e.g., curl": "例如: curl",
  "e.g., npm test": "例如: npm test",
  "my-project-id": "我的项目ID",
  "File": "文件",
  "View": "视图",
  "Window": "窗口",
  "Help": "帮助",
  "Antigravity": "AntiGravity",
  "Check for Updates": "检查更新...",
  "Create Project": "创建项目",
  "Create Cloud Project": "创建云端项目",
  "Command Palette": "命令面板",
  "Toggle Fullscreen": "切换全屏",
  "Zoom In": "放大",
  "Zoom Out": "缩小",
  "Reset Zoom": "重置缩放",
  "Minimize": "最小化",
  "Maximize": "最大化",
  "Configure the browser subagent. It requires": "配置浏览器子智能体。此功能需要系统中已安装 ",
  "to be installed.": "。",
  "The browser subagent can be invoked by typing /browser in the conversation input box.": "您可以在对话输入框中输入 /browser 来调用浏览器子智能体。",
  "The browser subagent has been disabled by your administrator. Contact your administrator to enable browser use.": "您的管理员已禁用浏览器子智能体。请联系管理员以启用浏览器功能。",
  "not visible in the agent's sandbox and is shared across all your projects.": "在智能体沙盒中不可见，并在所有项目中共享。",
  "Create a token": "创建 Token 凭据",
  "Discover and install more skills at": "💡 在以下网址发现并安装更多技能：",
  ". Learn more about skills at": "；了解关于技能的更多详情：",
  "Show more results on Agent Marketplace": "在 Agent Marketplace 市场查看更多结果",
  "Click to Open Docs": "点击打开官方文档",
  "Click to open docs": "点击打开官方文档",
  "Open Drive bundle": "打开 Drive 资源包",
  "Download PDF": "下载 PDF 文档",
  "Pin": "置顶",
  "Unpin": "取消置顶",
  "Pin tab": "固定标签页",
  "Unpin tab": "取消固定标签页",
  "Pin This Conversation": "置顶此会话",
  "Unpin This Conversation": "取消置顶此会话",
  "Pin conversation": "置顶会话",
  "Unpin conversation": "取消置顶会话",
  "Mark Read": "标记为已读",
  "Mark Unread": "标记为未读",
  "Mark as Read": "标记为已读",
  "Mark as Unread": "标记为未读",
  "Mark This Conversation as Read": "将此会话标记为已读",
  "Mark This Conversation as Unread": "将此会话标记为未读",
  "Split": "拆分",
  "Split Right": "向右拆分",
  "Split Down": "向下拆分",
  "Replace With New": "替换为新建",
  "Remove From Split": "从拆分视图中移除",
  "Equalize Split Panes": "均分拆分面板",
  "Split Conversation Vertically": "垂直拆分会话",
  "Split Conversation Horizontally": "水平拆分会话",
  "Fork": "分支",
  "Fork conversation": "创建分支会话",
  "Forked conversation": "已创建分支的会话",
  "Fork conversation in this folder": "在此文件夹中创建分支会话",
  "Fork in Current Workspace": "在当前工作区创建分支",
  "Fork in Shared Workspace": "在共享工作区创建分支",
  "Fork in New Workspace": "在新工作区创建分支",
  "Move to Group": "移动到分组",
  "Move to New Group": "移动到新分组",
  "New Group": "新建分组",
  "Remove from Group": "从分组中移除",
  "Archive": "归档",
  "Archive / Restore": "归档 / 恢复",
  "Archive This Conversation": "归档此会话",
  "Archive Workspace": "归档工作区",
  "Archive conversation": "归档会话",
  "Restore conversation": "恢复会话",
  "Delete conversation": "删除会话",
  "Restore": "恢复",
  "Delete Handler": "删除处理器",
  "Conversation Name": "会话名称",
  "Conversation ID": "会话 ID",
  "Worktree Name": "工作树名称",
  "View Debug": "查看调试信息",
  "Telemetry": "遥测记录",
  "More options": "更多选项",
  "Stop execution": "停止执行",
  "Share Conversation (Preview)": "共享会话 (预览)",
  "Downloading Update": "正在下载更新",
  "Downloading Update...": "正在下载更新...",
  "Downloading update": "正在下载更新",
  "Downloading update...": "正在下载更新...",
  "Downloading...": "正在下载...",
  "Downloading update (already in progress)": "正在下载更新 (已在进行中)",
  "Install Update": "安装更新",
  "Install update": "安装更新",
  "Installing Update": "正在安装更新",
  "Installing update": "正在安装更新",
  "Installing Update...": "正在安装更新...",
  "Installing update...": "正在安装更新...",
  "Updating…": "正在更新…",
  "Updating...": "正在更新...",
  "Updating": "正在更新",
  "Downloading": "正在下载",
  "Loading": "正在加载",
  "Installing": "正在安装",
  "Restarting": "正在重启",
  "Restart to Update": "重启以更新",
  "Restart to update": "重启以更新",
  "Restart to Update →": "重启以更新 →",
  "Restart to update →": "重启以更新 →",
  "Restart to Apply": "重启以应用",
  "Restart to apply": "重启以应用",
  "Restart to Apply Update": "重启以应用更新",
  "Restart to apply update": "重启以应用更新",
  "Restart and Update": "重启并更新",
  "Restart and update": "重启并更新",
  "Restart & Update": "重启并更新",
  "Restart now": "立即重启",
  "Restart Now": "立即重启",
  "Restart Later": "稍后重启",
  "Restart later": "稍后重启",
  "Restart app": "重启应用",
  "Restart App": "重启应用",
  "Restart client": "重启客户端",
  "Restart Client": "重启客户端",
  "Restart": "重启",
  "Checking for Updates...": "正在检查更新...",
  "Checking for update": "正在检查更新",
  "Checking for update...": "正在检查更新...",
  "Checking for update (already in progress)": "正在检查更新 (已在进行中)",
  "Update available": "发现新版本可用",
  "No updates available": "当前已是最新版本",
  "A new update is ready to install": "新版本已准备就绪，可供安装",
  "Auto install update on quit": "退出时自动安装更新",
  "Nothing is able to perform the update.": "无法执行更新。",
  "No update service found": "未找到更新服务",
  "To update:": "更新方法：",
  "Updating will restart the server and apply the latest changes.": "更新将重启服务器并应用最新更改。",
  "Active Tasks & Conversations:": "活跃任务与会话：",
  "You have a conversation in progress. Updating will interrupt it, and it will automatically resume once the update completes.": "您有正在进行中的会话。更新将中断该会话，并在更新完成后自动恢复。",
  "You have a conversation in progress. Updating will cancel it and you'll need to manually restart it.": "您有正在进行中的会话。更新将取消该会话，您需要手动重新开始。",
  "Updates to your sidebar": "侧边栏更新说明",
  "Sidebar Updates": "侧边栏更新",
  "Did restarting the desktop app help?": "重启桌面应用是否解决了问题？",
  "Dismiss artifact update notice": "忽略产物更新通知",
  "Artifact updated by agent": "智能体已更新产物",
  "Restart Main Language Server": "重启主语言服务器 (Language Server)",
  "MCP Restart Error:": "MCP 重启错误：",
  "Download SVG": "下载 SVG",
  "Download image": "下载图片",
  "Download video": "下载视频",
  "Download feature is not available.": "下载功能暂不可用。",
  "Download the bundle manually and share it instead:": "手动下载资源包并进行共享：",
  "Give Feedback": "意见反馈",
  "Give feedback": "意见反馈",
  "Show system notifications when your action is needed or the agent finishes.": "当需要您操作或智能体完成任务时显示系统通知。",
  "Play a sound when your action is needed or the agent finishes.": "当需要您操作或智能体完成任务时播放提示音。",
  "Chime volume": "提示声音量",
  "Enable Notifications": "启用系统通知",
  "Get notified when the agent needs your attention or completes a task.": "在智能体需要您的关注或完成任务时接收通知。",
  "Download this site as an app to get notified when the agent needs your attention or completes a task.": "将此网站下载为应用，以便在智能体需要您的关注或完成任务时接收通知。",
  "Got it": "知道了",
  "Block": "阻止",
  "Allow": "允许",
  "Configure global allowed and denied resource permissions.": "配置全局允许和禁止的资源权限。",
  "Configure global allowed and denied resource permissions": "配置全局允许和禁止的资源权限",
  "when working": "在",
  "when working ": "在 ",
  "in this project": "此项目中工作时生效",
  "in this project.": "此项目中工作时生效。",
  "in these conversations": "这些会话中工作时生效",
  "in these conversations.": "这些会话中工作时生效。",
  "when working in this project": "在此项目中工作时生效",
  "when working in this project.": "在此项目中工作时生效。",
  "when working in these conversations": "在这些会话中工作时生效",
  "when working in these conversations.": "在这些会话中工作时生效。",
  "Inherits your Global Permissions when working in this project.": "在此项目中工作时继承您的全局权限。",
  "Inherits your Global Permissions when working in these conversations.": "在这些会话中工作时继承您的全局权限。",
  "Inherits your Global Permissions": "继承您的全局权限",
  "Manually customize individual settings.": "手动自定义各项权限设置。",
  "Manage project folders, agent settings, and permissions.": "管理项目文件夹、智能体设置及权限。",
  "Manage project resources, agent settings, and permissions.": "管理项目资源、智能体设置及权限。",
  "Agent settings and permissions for conversations outside of projects.": "项目外部会话的智能体设置及权限。",
  "A project with this name already exists.": "已存在同名项目。",
  "Edit project name": "编辑项目名称",
  "Edit workspace name": "编辑工作区名称",
  "Folders": "项目文件夹",
  "Add Folder": "添加文件夹",
  "+ Add Folder": "+ 添加文件夹",
  "Add Resource": "添加资源",
  "+ Add Resource": "+ 添加资源",
  "No folders added yet.": "尚未添加任何文件夹。",
  "No resources added yet.": "尚未添加任何资源。",
  "All Workspaces": "所有工作区",
  "A shell setup script run before every command the agent executes in this project. Overrides the global script.": "智能体在此项目中执行每条命令前运行的 Shell 初始化脚本。将覆盖全局脚本。",
  "Auto (Preview)": "自动 (预览)",
  "Auto": "自动",
  "Ask before all commands.": "所有命令均需手动批准。",
  "Require Review": "需要审查",
  "Proceed in Sandbox": "在沙盒中执行",
  "Yes, save rule in this conversation": "是，在此会话中保存规则",
  "Yes, and always allow in this conversation": "是，且在此会话中始终允许",
  "Yes, save rule in this project": "是，在此项目中保存规则",
  "Yes, and always allow in this project": "是，且在此项目中始终允许",
  "Yes, save rule when not in a project": "是，在项目外部保存规则",
  "Yes, and always allow when not in a project": "是，且在项目外部始终允许",
  "Yes, save rule in this workspace": "是，在此工作区中保存规则",
  "Yes, and always allow in this workspace": "是，且在此工作区中始终允许",
  "Yes, save rule globally": "是，全局保存规则",
  "Yes, and always allow": "是，始终允许",
  "Allow Once": "仅允许一次",
  "Allow once": "仅允许一次",
  "Always Allow": "始终允许",
  "Always run": "始终运行",
  "Ask first": "询问后再执行",
  "Close Tab": "关闭标签页",
  "Close Other Tabs": "关闭其他标签页",
  "Close Tabs to the Right": "关闭右侧标签页",
  "Close Terminal Tab": "关闭终端标签页",
  "New Tab": "新建标签页",
  "New Terminal Tab": "新建终端标签页",
  "New Window": "新建窗口",
  "Copy File Path": "复制文件路径",
  "Copy File Name": "复制文件名",
  "Copy Image": "复制图片",
  "Copy Image Address": "复制图片地址",
  "Copy Link Address": "复制链接地址",
  "Copy Message": "复制消息",
  "Copy command": "复制命令",
  "Copy output": "复制输出内容",
  "Copy thinking": "复制思考过程",
  "Mark All as Read": "全部标记为已读",
  "Pinned Conversations": "已置顶会话",
  "Find in Conversation": "在会话中查找",
  "Find in Pane": "在面板中查找",
  "Proceed with Plan": "继续执行规划",
  "Quote Selection": "引用所选内容",
  "Add to Chat": "添加到对话",
  "Add to Chat/Quote": "添加到对话/引用",
  "Add inline comment": "添加行内评论",
  "Comment on Selection": "对所选内容发表评论",
  "Cancel Generation": "取消生成",
  "Capture Screenshot": "截取屏幕",
  "Clear Search": "清空搜索",
  "Clear search": "清空搜索",
  "Click to copy URL": "点击复制链接",
  "Click to copy full command": "点击复制完整命令",
  "Double-click to reset panel sizes": "双击重置面板尺寸",
  "Drag to resize, double-click to reset": "拖动调整大小，双击重置",
  "Danger Zone": "危险区域",
  "Save Image": "保存图片",
  "Save Video": "保存视频",
  "Save Configuration": "保存配置",
  "Upload Files": "上传文件",
  "Write a comment...": "写下评论...",
  "Sign out": "退出登录",
  "Signing Out...": "正在退出登录...",
  "Sign in": "登录",
  "Sign-in required": "需要登录",
  "Action required": "需要操作",
  "Input required": "需要输入",
  "Verification required": "需要验证",
  "Manage Skills": "管理技能",
  "Installed Skills": "已安装技能",
  "Discover helpful skills & plugins": "发现实用技能与插件",
  "Explore the plugin marketplace": "浏览插件市场",
  "Open Preferences": "打开偏好设置",
  "Open Keyboard Shortcuts": "打开快捷键",
  "Open Link in New Tab": "在新标签页中打开链接",
  "Open Link in External Browser": "在外部浏览器中打开链接",
  "Open in External Browser": "在外部浏览器中打开",
  "Open in Built-in Browser": "在内置浏览器中打开",
  "Open Image in New Tab": "在新标签页中打开图片",
  "Next Page": "下一页",
  "Previous Page": "上一页",
  "Next match": "下一个匹配项",
  "Previous match": "上一个匹配项",
  "Toggle Terminal": "切换终端面板",
  "Toggle Editor": "切换编辑器",
  "Toggle Status Bar": "切换状态栏",
  "Toggle File Viewer": "切换文件查看器",
  "Toggle Model Selector": "切换模型选择器",
  "Toggle Project Selector": "切换项目选择器",
  "Sort By": "排序方式",
  "Sort Conversations": "排序会话",
  "Token Usage": "Token 用量",
  "Step Details": "步骤详情",
  "Step Type": "步骤类型",
  "Tool Execution": "工具执行",
  "Tool Call Generation": "工具调用生成",
  "Allow/deny agent read access to specific files or directories.": "允许/禁止智能体读取特定文件或目录。",
  "Allow/deny agent write access to specific files or directories.": "允许/禁止智能体写入特定文件或目录。",
  "Allow/deny agent read access to specific URLs or domains.": "允许/禁止智能体读取特定 URL 或域名。",
  "Allow/deny agent browser actuation access to specific URLs.": "允许/禁止智能体在特定 URL 上执行浏览器自动化操作。",
  "Give the agent awareness of lint errors created by its edits so it can fix them without explicit prompting.": "让智能体感知其编辑产生的代码 Lint 检查错误，无需显式提示即可自动修复。",
  "Extensions": "扩展",
  "Android Compose Preview": "Android Compose 预览",
  "Android Device Hub": "Android 设备中心",
  "Goals": "目标",
  "Customize Sections": "自定义面板区域",
  "Documents": "文档",
  "Links": "链接",
  "Modified Files": "已修改文件",
  "Uploads": "上传文件",
  "No agents running": "暂无运行中的智能体",
  "No artifacts generated": "未生成任何工件",
  "No background tasks": "暂无后台任务",
  "No documents": "暂无文档",
  "No links": "暂无链接",
  "No uploads": "暂无上传文件",
  "No file changes": "无文件变更",
  "No changes to review": "没有需要审查的更改",
  "No changes to amend": "没有可修正的更改",
  "No commits to push": "没有需要推送的提交",
  "No commit to amend": "没有可修正的提交",
  "No comments yet": "暂无评论",
  "No branches": "暂无分支",
  "No conversations available": "暂无可用对话",
  "No conversations found": "未找到相关对话",
  "No conversations yet": "暂无对话",
  "No pinned conversations": "暂无置顶对话",
  "No conversation selected": "未选择对话",
  "No browser pages open": "没有打开的浏览器标签页",
  "No skills available": "暂无可用的技能",
  "No resources available": "暂无可用的资源",
  "No environments found": "未找到相关环境",
  "No files or folders found": "未找到文件或文件夹",
  "No folder selected": "未选择文件夹",
  "No project selected": "未选择项目",
  "No projects created": "尚未创建项目",
  "No Models Available": "无可用的模型",
  "No results found": "未找到结果",
  "No results": "无结果",
  "No Results": "无结果",
  "No matching items": "没有匹配的项",
  "No matching results": "没有匹配的结果",
  "No remote configured": "未配置远程仓库",
  "No workspaces found": "未找到工作区",
  "No previous worktrees": "暂无历史工作树",
  "No data available": "暂无数据",
  "No description": "无描述",
  "No description available": "暂无描述",
  "No more older messages": "没有更多历史消息",
  "No answer provided": "未提供回答",
  "No access": "无权限",
  "No events recorded": "未记录任何事件",
  "Close tab": "关闭标签页",
  "Close other tabs": "关闭其他标签页",
  "Close tabs to the right": "关闭右侧标签页",
  "Collapse All Folders": "全部折叠",
  "Expand All Folders": "全部展开",
  "Capture screenshot": "截取屏幕截图",
  "Capture console logs": "捕获控制台日志",
  "Amend": "修正",
  "Amend succeeded": "修正成功",
  "Failed to Amend": "修正失败",
  "Commit succeeded": "提交成功",
  "Failed to Commit": "提交失败",
  "Push succeeded": "推送成功",
  "Failed to Push": "推送失败",
  "Failed to continue": "继续失败",
  "Failed to create terminal": "创建终端失败",
  "Failed to create worktree": "创建 Worktree 失败",
  "Failed to delete conversation": "删除对话失败",
  "Failed to fork conversation": "派生对话失败",
  "Failed to proceed": "继续操作失败",
  "Failed to rename conversation": "重命名对话失败",
  "Failed to save project": "保存项目失败",
  "Failed to start conversation": "启动对话失败",
  "Failed to stop agent": "停止智能体失败",
  "Failed to stop conversation": "停止对话失败",
  "Copy Conversation ID": "复制对话 ID",
  "Copy Conversation Markdown": "复制对话 Markdown",
  "Copy Link": "复制链接",
  "Copy Trajectory ID": "复制轨迹 ID",
  "Copy trajectory ID": "复制轨迹 ID",
  "Copy debug info": "复制调试信息",
  "Copy description": "复制描述",
  "Copy email address": "复制邮箱地址",
  "Copy error to clipboard": "复制错误信息到剪贴板",
  "Copy full URL to clipboard": "复制完整链接到剪贴板",
  "Copy path": "复制路径",
  "Copy raw string value": "复制原始字符串",
  "Copy schema JSON": "复制 Schema JSON",
  "Copy section content": "复制区域内容",
  "Copy this subtree JSON": "复制子树 JSON",
  "Rename Conversation": "重命名对话",
  "Rename Group": "重命名分组",
  "Rename This Conversation": "重命名此对话",
  "Renamed": "已重命名",
  "Confirm Undo": "确认撤销",
  "Confirm Quit": "确认退出",
  "Are you sure you want to quit?": "确定要退出吗？",
  "There may be agents or background tasks running.": "可能仍有智能体或后台任务正在运行。",
  "Open workspace": "打开工作区",
  "Open workspaces": "打开多个工作区",
  "Cannot open folder": "无法打开文件夹",
  "Folder is on the Windows filesystem": "文件夹位于 Windows 文件系统上",
  "Open Command Palette": "打开命令面板",
  "Open Commit Graph": "打开提交图谱",
  "Open Conversation": "打开对话",
  "Open Conversation History": "打开对话历史",
  "Open Conversation Picker": "打开对话选择器",
  "Open Launchpad": "打开 Launchpad",
  "Open Preview": "打开预览",
  "Open Search": "打开搜索",
  "Open Trajectory Debug View": "打开轨迹调试视图",
  "Open Workspace Selector": "打开工作区选择器",
  "Open in Preview Pane": "在预览面板中打开",
  "Open in Preview Tab": "在预览标签页中打开",
  "Open in external browser": "在外部浏览器中打开",
  "Open with External Browser": "在外部浏览器中打开",
  "Open project settings": "打开项目设置",
  "Start Voice Recording": "开始录音",
  "Stop Voice Recording": "停止录音",
  "Toggle Voice Recording": "切换录音",
  "Select All": "全选",
  "Select branch": "选择分支",
  "Select another model": "选择其他模型",
  "Select Next Conversation": "选择下一个对话",
  "Select Previous Conversation": "选择上一个对话",
  "Select Model to Send Message": "选择发送消息的模型",
  "UI Extensions": "UI 扩展",
  "UI extensions": "UI 扩展",
  "Undo To Here": "撤销到此处",
  "Revert file changes": "还原文件更改",
  "Reset State": "重置状态",
  "See all": "查看全部",
  "See more results": "查看更多结果",
  "See Plans": "查看方案",
  "Search MCP servers by name": "按名称搜索 MCP 服务器",
  "System Prompt": "系统提示词",
  "System Instruction": "系统指令",
  "Trajectory ID": "轨迹 ID",
  "Trajectory Metadata": "轨迹元数据",
  "View child subagents": "查看子智能体",
  "Next Aux Pane Tab": "下一个辅助面板标签页",
  "Previous Aux Pane Tab": "上一个辅助面板标签页",
  "Notification Preferences": "通知偏好设置",
  "Include unstaged changes": "包含未暂存的更改",
  "Accept Step": "接受步骤",
  "Reject Step": "拒绝步骤",
  "Access grants": "访问授权",
  "Actions": "操作",
  "Activity": "活动",
  "Agent Edits": "智能体编辑",
  "Baseline model quota reached": "已达到基础模型配额",
  "Model quota reached": "已达到模型配额",
  "Insufficient AI Credits": "AI 额度不足",
  "Purchase Credits": "购买额度",
  "Pay As You Go": "按量付费",
  "Blocked": "已阻止",
  "Built In": "内置",
  "Current workspace": "当前工作区",
  "Custom Order": "自定义排序",
  "Discard": "放弃",
  "Download Diagnostics": "下载诊断信息",
  "Focus Input": "聚焦输入框",
  "Group By": "分组依据",
  "Group By Project": "按项目分组",
  "Group By Workspace": "按工作区分组",
  "Group name": "分组名称",
  "Manage Hooks": "管理钩子",
  "Mention Page": "提及页面",
  "Quick Start": "快速入门",
  "Review pending conversations": "审查待处理对话",
  "Screen Recording": "屏幕录制",
  "Send feedback as": "发送反馈身份",
  "Setup required": "需要设置",
  "Sidebar grouped by project": "侧边栏按项目分组",
  "Sidebar grouped by workspace": "侧边栏按工作区分组",
  "Uncommitted": "未提交",
  "Zoom in": "放大",
  "Zoom out": "缩小",
  "Enable Overages": "启用超额抵扣",
  "Get More AI Credits": "获取更多 AI 额度",
  "AI Credits Used to Generate Response": "生成回复消耗的 AI 额度",
  "Your AI credits balance is too low to continue.": "您的 AI 额度余额过低，无法继续。",
  "Audio file size exceeds 20MB limit": "音频文件大小超过 20MB 限制",
  "Document file size exceeds 10MB limit": "文档文件大小超过 10MB 限制",
  "PDF file size exceeds 10MB limit": "PDF 文件大小超过 10MB 限制",
  "Text file size exceeds 1MB limit": "文本文件大小超过 1MB 限制",
  "Zip file size exceeds 20MB limit": "Zip 文件大小超过 20MB 限制",
  "Usage": "用量",
  "5h limit": "5小时额度",
  "5h Limit": "5小时额度",
  "5H Limit": "5小时额度",
  "5h limit remaining": "5小时剩余额度",
  "5h Limit Remaining": "5小时剩余额度",
  "5H Limit Remaining": "5小时剩余额度",
  "to be installed": "。",
  "Go Back": "后退",
  "Go Forward": "前进",
  "File Picker": "文件选择器",
  "Go Back in Pane": "在面板中后退",
  "Go Forward in Pane": "在面板中前进",
  "Toggle Between Light/Dark Themes": "切换浅色/深色主题",
  "Terminal: Add to Chat": "终端：添加到聊天",
  "Complete Onboarding Step": "完成新手引导步骤",
  "Feedback Type": "反馈类型",
  "Bug Report": "问题报告",
  "Feature Request": "功能建议",
  "Auth and Billing": "认证与账单",
  "Remote Control Issue": "远程控制问题",
  "General Feedback": "通用反馈",
  "Description": "描述",
  "Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:": "请详细描述该问题。您的反馈越具体，我们的团队就能越快处理您的请求。有帮助的信息包括：",
  "Steps to reproduce the issue": "复现问题的步骤",
  "Expected behavior": "预期行为",
  "Actual behavior": "实际行为",
  "Any error messages": "任何错误信息",
  "Any relevant information": "任何相关信息",
  "Describe the bug you encountered...": "请描述您遇到的问题...",
  "Describe the feature you would like to see...": "请描述您期望看到的功能...",
  "Describe your auth or billing issue...": "请描述您的认证或账单问题...",
  "Describe your Remote Control issue...": "请描述您的远程控制问题...",
  "Enter your feedback here...": "请在此输入您的反馈...",
  "Steps to Reproduce": "复现步骤",
  "Please list the steps to reproduce the issue": "请列出复现此问题的步骤",
  "Attach a screenshot (optional)": "附加屏幕截图（可选）",
  "Screenshot must be under 10 MB": "截图大小必须在 10 MB 以内",
  "Attach Antigravity server logs": "附带 AntiGravity 服务端日志",
  "Attaching logs requires an email address": "附带日志需要提供邮箱地址",
  "Submitting...": "正在提交...",
  "Thank you! Your feedback has been submitted successfully.": "感谢您！您的反馈已成功提交。",
  "An error occurred while submitting your feedback. Please try again.": "提交反馈时出错，请重试。",
  "We recommend attaching logs. Attaching logs will help the Antigravity team act on and prioritize your feedback.": "我们建议附带日志。附带日志有助于 AntiGravity 团队处理并优先考虑您的反馈。",
  "Please describe the feature you'd like to see. The more detailed the requirements, the easier it will be for our team to incorporate your ideas. Some helpful information includes:": "请描述您期望看到的功能。需求越详细，我们的团队就越容易采纳您的想法。有帮助的信息包括：",
  "What is missing in your workflow": "您的工作流中缺少了什么",
  "What you would like to see to address this gap in your workflow": "您希望通过什么功能来弥补这一工作流缺失",
  "How this feature would help you and other users": "该功能将如何帮助您和其他用户",
  "Please describe your auth or billing issue. More details will help our support team resolve your issue quicker. Some helpful information includes:": "请描述您的认证或账单问题。更详细的信息将帮助我们的支持团队更快解决您的问题。有帮助的信息包括：",
  "What quota or feature is being incorrectly limited": "哪个配额或功能被错误地限制了",
  "What functionality you expect your account tier to have available that is missing": "您期望您的账户层级拥有哪些缺失的功能",
  "Any error messages seen when trying to log in": "尝试登录时看到的任何错误信息",
  "Use this form if you cannot connect to Remote Control. If your instance is already connected and you are experiencing issues in the browser, report directly from the Remote Control web page so that relevant logs are included. Some helpful information includes:": "如果您无法连接到远程控制，请使用此表单。如果您的实例已连接且您在浏览器中遇到问题，请直接在远程控制网页中报告，以便包含相关日志。有帮助的信息包括：",
  "Whether it never connects or is intermittent/flaky": "是始终无法连接还是断断续续/不稳定",
  "For any feedback that does not fit into the above categories.": "适用于不属于以上类别的任何反馈。",
  "When toggled on, Antigravity collects usage data to help Google enhance performance and features.": "开启后，AntiGravity 将收集使用数据以协助 Google 提升性能和功能。",
  "When toggled on, AntiGravity collects usage data to help Google enhance performance and features.": "开启后，AntiGravity 将收集使用数据以协助 Google 提升性能和功能。",
  "When toggled on, Google Antigravity collects usage data to help Google enhance performance and features.": "开启后，Google AntiGravity 将收集使用数据以协助 Google 提升性能和功能。",
  "Receive product updates, tips, and promotions from Google Antigravity via email.": "通过电子邮件接收来自 Google AntiGravity 的产品更新、使用技巧和促销信息。",
  "Receive product updates, tips, and promotions from Google AntiGravity via email.": "通过电子邮件接收来自 Google AntiGravity 的产品更新、使用技巧和促销信息。",
  "Receive product updates, tips, and promotions from Antigravity via email.": "通过电子邮件接收来自 AntiGravity 的产品更新、使用技巧和促销信息。",
  "Receive product updates, tips, and promotions from AntiGravity via email.": "通过电子邮件接收来自 AntiGravity 的产品更新、使用技巧和促销信息。",
  "Authenticated via Enterprise Gateway": "通过企业网关认证",
  "Project Required": "需要选择项目",
  "License Required": "需要许可证",
  "A Google Cloud project is required to use Antigravity.": "使用 AntiGravity 需要关联 Google Cloud 项目。",
  "A Google Cloud project is required to use AntiGravity.": "使用 AntiGravity 需要关联 Google Cloud 项目。",
  "A license or project selection is required to use Antigravity.": "使用 AntiGravity 需要许可证或选择项目。",
  "A license or project selection is required to use AntiGravity.": "使用 AntiGravity 需要许可证或选择项目。",
  "Manage License": "管理许可证",
  "You cannot sign out from Remote Control. Please sign out on your local application.": "您无法从远程控制退出登录，请在本地应用程序中退出登录。",
  "Built-in Browser": "内置浏览器",
  "Configure link opening and built-in browser preferences.": "配置链接打开方式与内置浏览器偏好设置。",
  "Side Panel Preview": "侧边栏预览",
  "Configure link opening and side panel preview preferences.": "配置链接打开方式与侧边栏预览偏好设置。",
  "Open Links In": "默认链接打开方式",
  "Choose where links open by default when clicked.": "选择点击链接时的默认打开方式。",
  "External Browser": "外部浏览器",
  "to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "。您可以在对话输入框中输入 /browser 来调用浏览器子智能体。",
  "Search shortcuts...": "搜索快捷键...",
  "Search tasks...": "搜索任务...",
  "Search automations...": "搜索自动化...",
  "Reopen Closed Tab": "重新打开关闭的标签页",
  "Move Conversation Up": "向上移动对话",
  "Move Conversation Down": "向下移动对话",
  "Mute Live Chat Mic": "静音实时语音对话麦克风",
  "Toggle Maximize Auxiliary Pane": "切换最大化辅助面板",
  "Toggle Environment Selector": "切换环境选择器",
  "Continue Response": "继续响应",
  "Refresh gcert Credentials": "刷新 gcert 凭证",
  "Cut": "剪切",
  "Paste": "粘贴",
  "Forward": "前进",
  "Reload": "重新加载",
  "Edit Shortcut": "编辑快捷键",
  "Add Shortcut": "添加快捷键",
  "Remove Shortcut": "移除快捷键",
  "Reset to Default": "恢复默认设置",
  "Context Providers": "上下文提供者",
  "Open in Side Panel": "在侧边栏中打开",
  "This Computer": "此计算机",
  "In Progress": "进行中",
  "Undo to Here": "撤销至此处",
  "Commands": "命令",
  "Output": "输出",
  "Errors": "错误",
  "Other Customizations": "其他扩展",
  "Hide breakdown": "收起明细",
  "Hide breakdowns": "收起明细",
  "Show 1 breakdown": "显示 1 项明细",
  "Customization token budget exceeded. Large customizations are excluded from context.": "超出扩展 Token 限额。过大的扩展项已从上下文中排除。",
  "Rules and customization token budgets exceeded. Large rules are demoted to path pointers and large customizations are excluded from context.": "超出规则与扩展 Token 限额。较长的规则已降级为路径指针，过大的扩展项已从上下文中排除。",
  "Rules token budget exceeded. Large rules are demoted to path pointers.": "超出规则 Token 限额。较长的规则已降级为路径指针。",
  "Local Checkout": "本地检出",
  "New Worktree": "新建工作树",
  "Select Worktree": "选择工作树",
  "Select Environment": "选择工作环境",
  "Loading worktrees...": "正在加载工作树...",
  "Search past workspaces...": "搜索历史工作区...",
  "Search past worktrees...": "搜索历史工作树...",
  "Previous Worktrees": "历史工作树",
  "Unknown Environment": "未知环境",
  "Background Commands": "后台命令",
  "Background Command": "后台命令",
  "Browser Subagent": "浏览器子智能体",
  "Browser Subagents": "浏览器子智能体",
  "Browser Subagent Viewer": "浏览器子智能体查看器",
  "Browser Task": "浏览器任务",
  "Visit": "请访问",
  "Legal Help": "法律帮助中心",
  "to ask for content changes for legal reasons.": "以出于法律原因申请修改内容。",
  "Visit Legal Help to ask for content changes for legal reasons.": "请访问法律帮助中心以出于法律原因申请修改内容。",
  "Search Across Conversations": "跨对话搜索",
  "This page is going away soon": "此页面即将停用",
  "Search conversations with": "通过左上角的",
  "in the top left.": "搜索对话。",
  "in the top left": "搜索对话",
  "View archived in the sidebar": "在侧边栏中查看已归档内容",
  "View archived in the sidebar (": "在侧边栏中查看已归档内容 (",
  "View archived in the sidebar(": "在侧边栏中查看已归档内容 (",
  "View archived in the sidebar (〒 menu).": "在侧边栏中查看已归档内容 (〒 菜单)。",
  "View archived in the sidebar (〒 menu)": "在侧边栏中查看已归档内容 (〒 菜单)",
  "View archived in the sidebar (〒 菜单)。": "在侧边栏中查看已归档内容 (〒 菜单)。",
  "View archived in the sidebar (〒 菜单)": "在侧边栏中查看已归档内容 (〒 菜单)",
  "View archived in the sidebar ( menu).": "在侧边栏中查看已归档内容 (菜单)。",
  "View archived in the sidebar ( menu)": "在侧边栏中查看已归档内容 (菜单)",
  "View archived in the sidebar (menu).": "在侧边栏中查看已归档内容 (菜单)。",
  "View archived in the sidebar (menu)": "在侧边栏中查看已归档内容 (菜单)",
  "menu)": "菜单)",
  "menu).": "菜单)。",
  "Display Options": "显示选项",
  "Auto Pin": "自动置顶",
  "Archived Only": "仅查看已归档",
  "Conversation Archived": "对话已归档",
  "Search conversations...": "搜索对话...",
  "Search conversations, commands, and code...": "搜索对话、命令和代码...",
  "Select category to search...": "选择搜索分类...",
  "Search for commands...": "搜索命令...",
  "Search across files...": "在文件中搜索...",
  "Type to search for code across your workspace.": "输入内容以在工作区中搜索代码。",
  "View archived in the sidebar (Display options menu).": "在侧边栏中查看已归档内容（“显示选项”菜单）。",
  "View archived in the sidebar (![filter](icon://filter_list) menu).": "在侧边栏中查看已归档内容（![filter](icon://filter_list) 菜单）。",
  "Toggle Side Panel": "切换侧边面板",
  "Toggle Maximize Side Panel": "切换最大化侧边面板",
  "Previous Side Panel Tab": "上一个侧边面板标签页",
  "Next Side Panel Tab": "下一个侧边面板标签页",
  "Open in side pane": "在侧边面板中打开",
  "UI Extension (SidePanel)": "UI 扩展 (侧边面板)",
  "The aux pane is not supported here": "此处不支持辅助面板",
  "Voice mode": "语音模式",
  "Voice mode in progress": "语音模式进行中",
  "Start Voice mode": "开启语音模式",
  "End Voice mode": "结束语音模式",
  "Mute Voice Mic": "静音语音麦克风",
  "Mute Voice Speaker": "静音语音扬声器",
  "Listening. Ask anything.": "正在倾听，请随时提问。",
  "Voice transcript": "语音转写",
  "Live transcript": "实时转写记录",
  "Voice speed": "语速",
  "Voice Speed": "语速",
  "The voice used in Voice mode. Powered by Gemini Live.": "语音模式所使用的音色。由 Gemini Live 提供支持。",
  "How loud Antigravity's voice is.": "AntiGravity 的语音音量大小。",
  "Type a voice variant name, such as rev27.": "输入音色变体名称，例如 rev27。",
  "Voice engine": "语音引擎",
  "Voice preview failed to play:": "语音试听播放失败：",
  "Chief of Staff voice mode is active": "幕僚长语音模式已激活",
  "Chief of Staff voice message failed": "幕僚长语音消息处理失败",
  "Chief of Staff voice mode stopped": "幕僚长语音模式已停止",
  "Sent to Chief of Staff": "已发送至幕僚长",
  "Chief of Staff Dashboard": "幕僚长仪表盘",
  "Chief of Staff canvas": "幕僚长画布",
  "Chief of Staff": "幕僚长",
  "Microphone": "麦克风",
  "Input device for voice mode and dictation.": "语音模式与听写所使用的输入设备。",
  "Using system default microphone": "使用系统默认麦克风",
  "Switch mic": "切换麦克风",
  "Microphone open timed out": "打开麦克风超时",
  "No mic audio detected": "未检测到麦克风音频",
  "Dismiss microphone warning": "忽略麦克风警告",
  "Save audio recordings": "保存录音",
  "Only stored on your machine.": "仅保存在您的本地设备上。",
  "Recordings": "录音列表",
  "Delete all recordings?": "删除所有录音？",
  "No recordings": "暂无录音",
  "Deep and velvety": "低沉醇厚",
  "Clear and friendly": "清晰亲切",
  "Confident and clear": "自信明晰",
  "Light and precise": "清亮细腻",
  "Warm and approachable": "温暖平易",
  "Warm and engaging": "热情生动",
  "Arlo": "Arlo",
  "Cleo": "Cleo",
  "Finn": "Finn",
  "Fola": "Fola",
  "Gero": "Gero",
  "Lora": "Lora",
  "Neno": "Neno",
  "Olin": "Olin",
  "Tari": "Tari",
  "Ask a side question without interrupting the main conversation": "在不打断主对话的前提下提出附加问题",
  "Ask a quick question without interrupting the main conversation.": "在不打断主对话的前提下快速提问。",
  "Enter a side question after /btw": "在 /btw 后输入附加问题",
  "Stop Side Question": "停止附加问题",
  "Stop side question": "停止附加问题",
  "Cannot promote while side question is running": "附加问题运行期间无法提升为主对话",
  "Failed to send side question": "发送附加问题失败",
  "Failed to start side question": "启动附加问题失败",
  "Promote to Conversation": "提升为独立对话",
  "Promote to conversation": "提升为独立对话",
  "Close split view and go to forked conversation": "关闭拆分视图并前往分支对话",
  "Add filter": "添加筛选条件",
  "Add schedule": "添加执行计划",
  "Add trigger": "添加触发器",
  "All runs": "所有运行记录",
  "Always on": "始终开启",
  "Approximate; may start a few minutes later": "大致时间；可能会推迟数分钟启动",
  "Creates a local automation that runs on this computer": "创建在此计算机本地运行的自动化任务",
  "Custom schedule": "自定义计划",
  "Day of the month": "每月几号",
  "Day of the week": "星期几",
  "Edit schedule and model": "编辑执行计划与模型",
  "Every day": "每天",
  "Every hour": "每小时",
  "Every week": "每周",
  "Every weekday": "每个工作日",
  "How often": "执行频率",
  "Last run": "上次运行",
  "Next run": "下次运行",
  "No runs yet": "暂无运行记录",
  "No upcoming run.": "没有即将执行的运行计划。",
  "On a schedule": "按固定计划运行",
  "When something happens": "当事件发生时触发",
  "Paused. Resume it to schedule the next run.": "已暂停。恢复以安排下次运行。",
  "Repeat every": "重复间隔",
  "Repeat unit": "重复单位",
  "Number of hours": "小时数",
  "Schedule type": "计划类型",
  "Where it runs": "运行位置",
  "Where should it run?": "应在何处运行？",
  "When it runs": "运行时间",
  "When should it run?": "何时运行？",
  "What should it do?": "应该执行什么任务？",
  "What should the agent do on each run?": "智能体每次运行应执行什么操作？",
  "What should the agent do on each run? For example: summarize new bugs assigned to me and anything that changed overnight.": "智能体每次运行应执行什么操作？例如：汇总分配给我的新 Bug 以及昨夜的所有变更。",
  "For example: Morning bug summary": "例如：早晨 Bug 摘要",
  "For example: every morning, summarize new bugs assigned to me and anything that changed overnight.": "例如：每天早晨汇总分配给我的新 Bug 以及昨夜的所有变更。",
  "Prompt to run when triggered...": "触发时运行的提示词...",
  "Change schedule": "修改执行计划",
  "Change model": "更换模型",
  "Remove trigger": "移除触发器",
  "Search triggers…": "搜索触发器…",
  "Search filters…": "搜索筛选条件…",
  "Run a prompt on a schedule, like a morning summary of yesterday": "按计划定时运行提示词，例如每天早晨汇总昨日动态",
  "Connect an account so the agent can run automations.": "连接账号以便智能体执行自动化任务。",
  "Refreshed credentials for all automations.": "已刷新所有自动化任务的身份凭据。",
  "Failed to refresh credentials": "刷新身份凭据失败",
  "Task": "任务",
  "Where": "位置",
  "When": "触发时间",
  "Time Zone": "时区",
  "Schedule": "执行计划",
  "Reads": "读取权限",
  "Downloads": "下载项",
  "Downloads, in progress": "正在下载...",
  "Close downloads": "关闭下载面板",
  "Cancel download": "取消下载",
  "Show in folder": "在文件夹中显示",
  "Remove from list": "从列表中移除",
  "No recent downloads": "最近没有下载内容",
  "Download Location": "下载保存位置",
  "Folder where files downloaded in the built-in browser are saved.": "内置浏览器中下载文件的保存目录。",
  "Browsing History": "浏览历史",
  "Clear visited URLs and autocomplete suggestions from the built-in browser.": "清除内置浏览器的历史访问 URL 和自动补全建议。",
  "Clear visited URLs and autocomplete suggestions from side panel preview.": "清除侧边面板预览的历史访问 URL 和自动补全建议。",
  "Address bar suggestions": "地址栏搜索建议",
  "Search or enter a URL": "搜索或输入网址",
  "Browser steps": "浏览器操作步骤",
  "Browser is currently being operated by this conversation in another Hub window": "浏览器当前正在另一个 Hub 窗口中的此会话里被操作",
  "Using browser": "正在使用浏览器",
  "View site information": "查看网站信息",
  "This site can’t be reached": "无法访问此网站",
  "This site can't be reached": "无法访问此网站",
  "This page isn’t working": "此页面无法正常工作",
  "This page isn't working": "此页面无法正常工作",
  "This site cannot provide a secure connection.": "此网站无法提供安全连接。",
  "This site uses an unsupported TLS protocol or cipher suite.": "此网站使用了不受支持的 TLS 协议或加密套件。",
  "Your connection to this site is not fully secure": "您与此网站的连接未完全加密安全",
  "Certificate is not valid": "安全证书无效",
  "You're viewing a blank page": "您正在查看空白页面",
  "You're viewing a local or shared file": "您正在查看本地或共享文件",
  "Password Prompt Blocked": "已拦截密码提示",
  "Password prompt blocked to prevent a Chrome Password Alert reset.": "已拦截密码输入提示，以防止 Chrome 密码警报重置。",
  "CitC workspace paths cannot be used as a browser download directory": "CitC 工作区路径无法作为浏览器下载目录",
  "This link wants to open an app on your device.": "此链接想要打开您设备上的外部应用程序。",
  "This page says": "此页面提示：",
  "An embedded page on this page says": "此页面上的嵌入网页提示：",
  "Enter a URL (e.g. http://localhost:8080)": "输入网址 (例如 http://localhost:8080)",
  "You should not enter any sensitive information on this site (for example, passwords or credit cards), because it could be stolen by attackers.": "您不应在此网站上输入任何敏感信息（例如密码或信用卡号），因为这些信息可能会被攻击者盗取。",
  "Attackers might be able to see the images you're looking at on this site and trick you by modifying them.": "攻击者可能会窥探您在此网站上查看的图片，并可能通过篡改图片来欺骗您。",
  "Your information (for example, passwords or credit card numbers) is private when it is sent to this site.": "当您的信息（例如密码或信用卡号）发送到此网站时，处于加密私密状态。",
  "Script execution is disabled (enable-browser-subagent-webview-script is off)": "脚本执行已停用 (enable-browser-subagent-webview-script 开关已关闭)",
  "Navigation timeout of": "页面导航超时：",
  "New Conversation Button": "新建对话按钮",
  "Which workspace the New Conversation button and keyboard shortcut start you in.": "新建对话按钮和键盘快捷键默认开启的工作区。",
  "Last Workspace": "上次使用的工作区",
  "Reuse your last workspace.": "复用您上次使用的工作区。",
  "Create a new workspace from your first message.": "根据您的第一条消息创建全新工作区。",
  "Start without a workspace, for general questions.": "不关联工作区直接开始，适合通用提问。",
  "Work in a New Worktree": "在新 Worktree 中工作",
  "Base branch for new worktree": "新 Worktree 的基准分支",
  "Worktree branch": "Worktree 分支",
  "Worktree": "Worktree 工作树",
  "Switch branch": "切换分支",
  "Search branches": "搜索分支",
  "Keeps your checkout untouched": "保持本地代码检出状态不受影响",
  "Uses your local clone,": "使用您本地的代码克隆，",
  "Clones this repo in a cloud environment": "在云端环境中克隆此代码库",
  "Runs in a cloud environment": "在云端环境中运行",
  "Runs remotely": "远程运行",
  "Runs on this computer": "在本地计算机上运行",
  "More cloud environments": "更多云端环境",
  "Remote Projects": "远程项目",
  "New Remote Project": "新建远程项目",
  "Failed to create remote project": "创建远程项目失败",
  "Delete All Remote Agents Data": "删除所有远程智能体数据",
  "Delete All Remote Agents Data?": "确定要删除所有远程智能体数据吗？",
  "Permanently delete your remote conversations, projects, scheduled tasks, connected plugins and settings. Data in the desktop app and your Google account are not affected.": "永久删除您的远程对话、项目、计划任务、已连接的插件与设置。桌面端应用和 Google 账号中的数据不受影响。",
  "CitC Workspace Type": "CitC 工作区类型",
  "CitC Workspace": "CitC 工作区",
  "Cog Workspace": "Cog 工作区",
  "ABFS Workspace (Alpha)": "ABFS 工作区 (Alpha)",
  "Delete ABFS Workspace": "删除 ABFS 工作区",
  "CitC Clone": "CitC 克隆工作区",
  "Failed to create CitC clone workspace": "创建 CitC 克隆工作区失败",
  "Default Workspace VCS": "默认工作区版本控制系统",
  "Default Cog Repository": "默认 Cog 代码仓库",
  "Default Cog Branch / Ref": "默认 Cog 分支 / 引用",
  "Sync JJ Worktrees to Head": "将新建 JJ Worktree 同步至最新提交 (Head)",
  "Use full VCS clones for Best of N": "在 Best of N 中使用完整 VCS 克隆",
  "Use full Git clones for Best of N": "在 Best of N 中使用完整 Git 克隆",
  "Best-of-N Started": "Best of N 多方案对比已启动",
  "Best-of-N Ended": "Best of N 多方案对比已结束",
  "Why are you opting out of auto-triggered Best-of-N?": "您为何选择退出自动触发的 Best of N 对比？",
  "Too many surveys": "问卷调查太频繁",
  "The current trigger rate is too high.": "当前触发频率过高。",
  "Prompt too simple": "提示词过于简单",
  "This prompt is straightforward and does not need alternative comparisons.": "该提示词意图明确，不需要生成多个备选方案进行对比。",
  "Not suitable for Best-of-N": "不适合 Best of N 模式",
  "This request is not well-suited for parallel Best-of-N generation.": "此请求不适合进行并行的 Best of N 多方案生成。",
  "In a rush": "赶时间",
  "I prefer an immediate single response to prioritize productivity right now.": "我更倾向于立即获得单个回复，以优先保障当前工作效率。",
  "Don't show this for 2 days": "2 天内不再显示",
  "(Optional) Tell us more or type your reason...": "(可选) 请输入更多说明或您的原因...",
  "Custom agents are not available in Best of N mode.": "自定义智能体在 Best of N 模式下不可用。",
  "Failed to start Best of N mode": "启动 Best of N 模式失败",
  "No model specified for Battle Mode, falling back to use current selected model": "未为竞技对决模式指定模型，正在回退使用当前选择的模型",
  "Checking for a local clone": "正在检查本地克隆代码库",
  "Couldn't load branches": "无法加载分支列表",
  "No branches found": "未找到分支",
  "Clone current workspace into a new independent workspace": "将当前工作区克隆到全新的独立工作区中",
  "Run in your current workspace": "在当前工作区中运行",
  "Run in a new worktree": "在全新的 Worktree 中运行",
  "Choose between the Default and Project 4K experience.": "在默认体验与 Project 4K 体验之间进行选择。",
  "Connect GitHub with the GitHub plugin": "通过 GitHub 插件连接 GitHub",
  "Connect GitHub: Run gh auth login in a terminal": "连接 GitHub：在终端中运行 gh auth login",
  "Copy gh auth login command": "复制 gh auth login 命令",
  "Grant repository access": "授予代码仓库访问权限",
  "Repository access required": "需要代码仓库访问权限",
  "Repository not accessible": "无法访问代码仓库",
  "Repository not accessible: grant the GitHub app access to this repository": "无法访问代码仓库：请在 GitHub 应用中授予对该仓库的访问权限",
  "No access to this PR": "无权访问此 Pull Request",
  "PR details unavailable": "Pull Request 详情不可用",
  "Pull Requests": "Pull Request (PR) 列表",
  "GitHub Personal Access Token": "GitHub 个人访问令牌 (PAT)",
  "GitHub Policies": "GitHub 访问策略",
  "Enable fine-grained GitHub permissions and define the org, repository, and resource-level access the agent is allowed to use.": "启用细粒度 GitHub 权限控制，并定义智能体有权访问的组织、仓库以及资源级别权限。",
  "GitHub Permissions": "GitHub 权限管理",
  "Manage fine-grained permissions for GitHub.": "管理 GitHub 的细粒度权限配置。",
  "Connect GitHub": "连接 GitHub",
  "Authentication required for this GitHub host.": "此 GitHub 主机需要身份验证。",
  "Could not apply the selected permissions.": "无法应用所选的权限配置。",
  "GitHub API rate limit exceeded. Try again shortly.": "GitHub API 速率超出限制，请稍后重试。",
  "Unstage change": "取消暂存变更",
  "Stage change": "暂存变更",
  "Discard unstaged changes": "放弃未暂存的变更",
  "Staged index changes and working tree changes": "已暂存的索引变更与工作树变更",
  "Added (Staged)": "已添加 (已暂存)",
  "Untracked (Unstaged)": "未跟踪 (未暂存)",
  "Failed to Generate Commit Message": "自动生成提交信息失败",
  "Commit": "提交",
  "Push": "推送",
  "Only GitHub repos are included in Remote": "远程运行仅支持 GitHub 代码仓库",
  "Enter to Send": "按 Enter 键直接发送",
  "Send messages with the keyboard's Enter key instead of starting a new line.": "使用键盘的 Enter 键发送消息，而不是换行。",
  "Screen Reader Mode": "屏幕朗读器模式",
  "Optimize the interface and terminal output for screen readers.": "为屏幕朗读器优化操作界面与终端输出排版。",
  "Terminal Placement": "终端窗口位置",
  "Choose where terminal sessions appear.": "选择终端会话的显示区域。",
  "Bottom Panel": "底部面板",
  "Close Tabs to the Left": "关闭左侧标签页",
  "Review Policy": "产物审查策略",
  "Specifies the agent's behavior when asking for review on artifacts, which are documents it creates to enable a richer conversation experience.": "指定智能体在请求审查产物（即其为了提供更丰富对话体验而创建的文件文档）时的行为方式。",
  "Conversation Steps": "对话步骤明细",
  "Choose how much detail is shown during a conversation.": "选择对话期间显示的步骤细节详略程度。",
  "Context and Quota Indicator": "上下文与配额指示器",
  "Show how full the context window is next to the send button. Click it for a breakdown and to see your model quota.": "在发送按钮旁显示上下文窗口的占用程度。点击可展开用量明细并查看模型配额。",
  "Compacted since the last response; counts update after the next one.": "自上次回复以来已进行上下文压缩；Token 统计计数将在下次回复后更新。",
  "When it fills up, older turns are summarized to make room.": "当上下文窗口占满时，将自动对早期对话轮次进行摘要以腾出空间。",
  "Include Jetski Default Customizations": "包含 Jetski 默认自定义配置",
  "Include default customizations, such as default skills.": "包含官方默认自定义项，例如内置默认技能 (Skills)。",
  "Customize Global Skills": "自定义全局技能",
  "Print telemetry to the console": "将遥测日志输出至控制台",
  "Logs each telemetry event to the browser's DevTools console as it fires, with the click or key that caused it. Stays on across reloads until you turn it off.": "每次触发遥测事件时，将其连同触发的点击或按键一同输出到浏览器 DevTools 控制台。刷新后保持有效，直到您手动关闭。",
  "Open Folder (Interactive)": "打开文件夹 (交互式)",
  "Kill Terminal": "终止终端",
  "Resume it to open a new terminal. Anything that was running in this one has stopped.": "恢复以开启新终端。之前终端中正在运行的任务均已终止。",
  "Delete all": "全部删除",
  "What can we get done today?": "今天想做点什么？",
  "Search tabs, files and more": "搜索标签页、文件及更多内容...",
  "Search workspace files": "搜索工作区文件...",
  "Search workspace folders": "搜索工作区文件夹...",
  "Copied transcript": "已复制对话记录",
  "Copy transcript": "复制对话记录",
  "Conversation details unavailable": "对话详情不可用",
  "Conversation limit reached": "已达到对话轮次上限",
  "Daily conversation limit reached": "已达到每日对话额度上限",
  "Daily environment time used": "每日环境运行时间配额已用尽",
  "Too many environments running": "正在运行的环境数量超出上限",
  "Remote agents are busy": "远程智能体正忙，请稍候",
  "Could not start.": "无法启动。",
  "Couldn't edit queued message": "无法编辑排队中的消息",
  "Create a project first.": "请先创建一个项目。",
  "Error: Artifacts from remote conversations are not available here.": "错误：来自远程对话的产物在此处不可用。",
  "Expand Questionnaire": "展开问卷调查",
  "Collapse Questionnaire": "折叠问卷调查",
  "Expand questionnaire": "展开问卷",
  "Collapse questionnaire": "折叠问卷",
  "Expand message": "展开消息",
  "Hide earlier steps": "隐藏较早步骤",
  "Show 1 earlier step": "显示 1 个较早步骤",
  "Instructions and tools": "指令与工具",
  "Interrupted": "已中断",
  "It was already sent or couldn't be removed from the queue.": "该消息已发送或无法从发送队列中移除。",
  "Legacy Dark": "经典深色",
  "Legacy Light": "经典浅色",
  "Needs sign-in": "需要登录",
  "Next card": "下一张卡片",
  "Previous card": "上一张卡片",
  "No commits yet": "暂无提交记录",
  "No connectors available in this project": "此项目中无可用连接器",
  "No instructions.": "暂无指令。",
  "Not responding": "未响应",
  "Nothing is running right now": "当前没有正在运行的任务",
  "Nothing said yet": "暂无发言内容",
  "One or more, comma-separated": "一个或多个，以逗号分隔",
  "Only this conversation uses this preset.": "仅当前对话使用该预设。",
  "Open In": "打开方式",
  "Open Mermaid diagram preview": "打开 Mermaid 图表预览",
  "Open Remote Control": "打开远程控制",
  "Open image preview": "打开图片预览",
  "Open video preview": "打开视频预览",
  "Other conversation": "其他对话",
  "Rate limited": "已触发速率限制",
  "Recently opened": "最近打开",
  "Remote Permissions": "远程权限",
  "Remote only": "仅限远程",
  "Remove from history": "从历史记录中移除",
  "Repo default": "代码库默认",
  "Running (Dev only)": "运行中 (仅开发模式)",
  "Running processes are killed. This cannot be undone.": "正在运行的进程将被强制终止。此操作无法撤销。",
  "Runs a command": "运行命令",
  "Scrollable table": "可滚动表格",
  "Search Google Drive": "搜索 Google 云端硬盘",
  "Search connectors": "搜索连接器",
  "Select all in": "全选位于",
  "Started during": "启动于",
  "Started from": "启动自",
  "Still running": "仍在运行中",
  "System UI": "系统界面",
  "Thread": "主题对话",
  "Token rejected": "身份令牌被拒绝",
  "Turned off by your admin": "已被您的管理员停用",
  "Untrusted sidecar": "不受信任的 Sidecar 辅助进程",
  "Use Antigravity through your Gemini subscription.": "通过您的 Gemini 订阅使用 AntiGravity。",
  "Pay only for the tokens you use, billed through Gemini platform.": "仅为您使用的 Token 付费，通过 Gemini 平台结算。",
  "Choose a Subscription": "选择订阅方案",
  "Cloud Permissions": "云端权限",
  "Configure what the agent can do in local and remote conversations.": "配置智能体在本地与远程对话中的操作权限。",
  "Controls permissions for remote conversations.": "控制远程对话的操作权限。",
  "Enable Sandbox Mode": "启用沙盒模式",
  "Chat Width": "对话窗口宽度",
  "Chat Input": "聊天输入框",
  "Accessibility": "辅助功能与无障碍",
  "Subscription": "订阅与配额方案",
  "Default Customizations": "默认自定义配置",
  "Updater": "检查与更新",
  "Remote Agents Data": "远程智能体数据",
  "Toggle Thumbnails": "切换缩略图",
  "Thumbnails": "缩略图",
  "Zoom": "缩放",
  "Fit Mode": "自适应模式",
  "Target text in PDF...": "在 PDF 中搜索目标文本...",
  "Open in Tab": "在标签页中打开",
  "Open in New Tab": "在新标签页中打开",
  "Open in New Window": "在新窗口中打开",
  "Export as PDF": "导出为 PDF",
  "Antigravity Interactive HTML": "AntiGravity 交互式 HTML 视窗",
  "Embedded web preview": "嵌入式网页预览",
  "Add screenshot to conversation": "将截图添加到对话",
  "Playback speed (< / >)": "播放倍速 (< / >)",
  "Seek": "进度跳转",
  "Back 5s (←)": "后退 5 秒 (←)",
  "Forward 5s (→)": "快进 5 秒 (→)",
  "Zoom out (-)": "缩小 (-)",
  "Reset zoom (0)": "重置缩放 (0)",
  "Zoom in (+)": "放大 (+)",
  "Close (Esc)": "关闭 (Esc)",
  "Google Chat": "Google Chat",
  "Google Docs": "Google 文档",
  "Google Sheets": "Google 表格",
  "Google Slides": "Google 幻灯片",
  "Google Drive": "Google 云端硬盘",
  "Sample GDoc": "示例 Google 文档",
  "Connectors": "连接器",
  "Browse Connectors": "浏览连接器",
  "Browse MCP resources": "浏览 MCP 资源",
  "Browse rules": "浏览规则",
  "Build With Google Plugins": "Build with Google 扩展插件",
  "Browse and enable plugins from the Build With Google catalog.": "浏览并启用来自 Build with Google 官方目录的扩展插件。",
  "Add MCP Server": "添加 MCP 服务",
  "MCP Install Error:": "MCP 安装错误：",
  "MCP Authentication Error:": "MCP 认证错误：",
  "Uploading to Google Drive…": "正在上传至 Google 云端硬盘…",
  "Uploaded to Google Drive": "已成功上传到 Google 云端硬盘",
  "Failed to upload HTML artifact to Drive": "将 HTML 产物上传至云端硬盘失败",
  "Install or enable the Google Drive plugin in Customizations to search files with @drive: or paste Drive links": "在“自定义扩展”中安装或启用 Google Drive 插件，以通过 @drive: 搜索文件或直接粘贴云端硬盘链接",
  "Stored and mounted in your cloud environment": "存储并挂载在您的云端环境中",
  "Uploaded project files and in-chat attachments are stored on Google servers and mounted into your cloud sandbox so your agent can read and work with them.": "上传的项目文件与聊天附件保存在 Google 服务器中，并挂载到您的云端沙盒中，供智能体读取和处理。",
  "Connected Google Drive and GitHub resources": "已连接的 Google Drive 与 GitHub 资源",
  "Files, folders, and repositories you connect are accessible to your agent in this project, including during background or scheduled runs.": "您关联的文件、文件夹和代码仓库在当前项目中均对智能体可见，包括后台运行与计划任务。",
  "Manage and delete your data anytime": "随时管理与删除您的数据",
  "Remove individual uploaded files or connected resources in Project Settings, or delete a project or conversation to remove its stored files.": "在“项目设置”中单独删除已上传的文件或已连接的资源，或者直接删除项目/对话以清除存储的文件。",
  "Files and resources in cloud workspaces": "云端工作区中的文件与资源",
  "Sign in to finish setting up this plugin.": "请登录以完成此插件的配置。",
  "Disabled. Open the plugin page to finish setup.": "已停用。打开插件页面完成设置以启用。",
  "Ask the agent to diagnose and fix this server": "请求智能体诊断并修复此 MCP 服务",
  "Enter the configuration values this MCP server needs. Saving restarts the server with them.": "输入此 MCP 服务所需的配置参数值。保存后将以此配置重启服务。",
  "Disconnect": "断开连接",
  "Authenticate": "认证授权",
  "Set up authentication": "配置身份认证",
  "Go to Accounts": "前往账号中心",
  "Unauthenticated": "未认证",
  "App update required": "需要更新应用客户端",
  "Plugin update required": "需要更新插件",
  "Website": "官方网站",
  "Repository": "代码仓库",
  "Backoff": "等待重试 (Backoff)",
  "Gemini 3.1 Flash Image": "Gemini 3.1 Flash 图像模型",
  "Gemini 3 Pro Image": "Gemini 3 Pro 图像模型",
  "Gemini 2.5 Flash Image": "Gemini 2.5 Flash 图像模型",
  "Flash Lite": "Flash Lite 极速版",
  "Flash": "Flash 快速版",
  "Pro": "Pro 专业版",
  "Error Loading Models": "加载模型列表失败",
  "Default (Mendel)": "默认 (Mendel 灰度)",
  "Whatever the voice-engine-addr flag serves you.": "遵循 voice-engine-addr 特性开关所下发的配置。",
  "Extension (Antigravity IDE)": "扩展插件 (AntiGravity IDE)",
  "Dev mode: Localhost server automatically detected": "开发者模式：已自动检测到本地 Localhost 服务",
  "Members": "成员列表",
  "From": "发件人",
  "Sent": "发送时间",
  "Status": "状态",
  "Project": "所属项目",
  "Owner": "所有者",
  "Comments": "评论",
  "Branch": "分支",
  "Author": "作者",
  "Edit comment": "编辑评论",
  "Delete comment": "删除评论",
  "Click to view or edit comment": "点击查看或编辑评论",
  "United States": "美国 (United States)",
  "Europe": "欧洲 (Europe)",
  "A nickname for identifying this application in the companion website. Changing this will restart the connection.": "用于在配套 Web 站点中标识此客户端应用的昵称。修改此项将重启连接。",
  "When enabled, the values below replace the auto-detected OS, host, and user type used for feature gating.": "启用后，下方的值将替代自动检测到的操作系统、宿主环境与用户类型，用于特性灰度门控控制。",
  "Background tasks and terminals agents left running, across all conversations.": "智能体遗留在后台运行的跨所有对话的任务与终端进程。",
  "Stop Editing": "停止编辑",
  "Open Conversation in New Tab": "在新标签页中打开对话",
  "Reset All to Defaults": "全部恢复为默认值",
  "Full machine": "整机访问模式",
  "Remote": "远程",
  "Add Hook Card": "添加 Hook 卡片",
  "New hook name": "新 Hook 名称",
  "Add MCP Servers": "添加 MCP 服务",
  "Hooks": "Hook 钩子",
  "Configure hooks that run on agent lifecycle events.": "配置在智能体生命周期事件中触发执行的 Hook 钩子。",
  "Google3 Configuration": "Google3 配置",
  "Settings Unavailable": "设置暂不可用",
  "Import AI Studio Project": "导入 AI Studio 项目",
  "Type absolute path or navigate folders...": "输入绝对路径或浏览文件夹...",
  "Before": "修改前",
  "After": "修改后",
  "Inline Widget": "内嵌小部件",
  "Full Error": "完整错误信息",
  "Cancel Sending Message": "取消发送消息",
  "Capture Console Logs": "捕获控制台日志",
  "Browser Use": "浏览器自动化 (Browser Use)",
  "Could not create Cog workspace": "无法创建 Cog 工作区",
  "Could not create project": "无法创建项目",
  "Workspace setup warning": "工作区配置警告",
  "Conversation Unarchived": "已取消对话归档",
  "Logs": "日志",
  "view full search results": "查看完整搜索结果",
  "Generations": "生成内容",
  "Unsandboxed commands": "非沙盒终端命令",
  "Read files": "读取文件",
  "Write files": "写入文件",
  "Browser actions": "浏览器操作",
  "MCP tools": "MCP 工具",
  "Admin escalation": "管理员权限提权",
  "Folders these agents can access.": "这些智能体有权访问的文件夹。",
  "Commands and files these agents can use.": "这些智能体有权使用的命令与文件。",
  "Search for conversations...": "搜索对话...",
  "Search projects...": "搜索项目...",
  "Couldn't mark conversations as read": "无法将对话标记为已读",
  "Build with one agent or a team": "由单个智能体或团队协同构建",
  "Describe what you want. Your agent plans and builds it, and brings in other agents when needed.": "描述您的需求。智能体将规划并构建实现，并在需要时引入其他专业智能体协同作业。",
  "Review plans and walkthroughs": "审查执行规划与成果演练",
  "Comment on the plan before your agent starts, and get a walkthrough when it finishes.": "在智能体动工前对规划发表审查意见，并在完成后获取清晰的成果演练。",
  "Set the rules, define the boundaries.": "设定规则，明确操作边界。",
  "By default, agents work in folders you choose and ask before sensitive changes. Adjust this anytime in Settings.": "默认情况下，智能体仅在您指定的文件夹内工作，并在进行敏感操作前请求许可。您可以随时在设置中调整此策略。",
  "Getting started with Google Antigravity": "Google AntiGravity 新手入门",
  "Conversation unavailable": "对话暂不可用",
  "All Files": "所有文件",
  "Manifest Changes": "清单文件变更",
  "True changes vs the parent workspace": "相较于父工作区的真实变更",
  "Files modified by the agent in this conversation": "智能体在此对话中修改的文件",
  "Changes": "变更列表",
  "Cancel All Tasks": "取消所有任务",
  "Stop All Subagents": "停止所有子智能体",
  "Currently installed": "当前已安装",
  "No plugin loads from this folder.": "此文件夹中未加载任何插件。",
  "Replace with": "替换为",
  "Ready": "就绪",
  "Pending": "等待中",
  "Enter authorization code...": "输入授权码...",
  "Starting": "正在启动",
  "Stopped": "已停止",
  "MCP servers": "MCP 服务",
  "Themes": "外观主题",
  "Accounts": "账号中心",
  "MCP": "MCP 服务",
  "Resume it to load this file.": "恢复会话以加载此文件。",
  "Open in Notebook View": "在 Notebook 视图中打开",
  "Copy Content": "复制全部内容",
  "Download File": "下载文件",
  "Conversation name": "对话名称",
  "Telemetry is disabled in Settings": "已在设置中关闭遥测收集",
  "Replace with New": "替换为新建项",
  "Remove from Split": "从拆分视图中移除",
  "Share": "分享",
  "Free": "免费版",
  "Previous question": "上一个问题",
  "Next question": "下一个问题",
  "Complete verification": "完成身份验证",
  "Authentication expired": "身份验证已过期",
  "Log back in": "重新登录",
  "Agent terminated due to error": "智能体因发生错误已终止",
  "More actions": "更多操作",
  "More Actions": "更多操作",
  "Filter": "筛选",
  "Display": "显示",
  "Trajectory Debug View": "轨迹调试视图",
  "Dismiss service announcement": "忽略服务公告",
  "Switch Roles": "切换角色",
  "Open side-by-side view": "打开并排对比视图",
  "Address CLs needing attention": "处理需要关注的 CL 变更列表",
  "Generate personalized rules": "生成个性化规则",
  "Conversation copied as Markdown to clipboard": "对话内容已作为 Markdown 复制到剪贴板",
  "Getting scripts...": "正在获取脚本...",
  "New Agent Script": "新建智能体脚本",
  "Announcements and tips": "公告与使用贴士",
  "Enter workspace name (e.g., my-feature)": "输入工作区名称 (例如 my-feature)",
  "main (or e.g., sc-dev, sc-release)": "main (或例如 sc-dev, sc-release)",
  "Android (main)": "Android (main)",
  "Chromium": "Chromium",
  "Search GoB repositories...": "搜索 GoB 代码仓库...",
  "Enter workspace name (e.g., my-cog-feature)": "输入工作区名称 (例如 my-cog-feature)",
  "e.g., refs/heads/main or main": "例如 refs/heads/main 或 main",
  "Enter project name...": "输入项目名称...",
  "Unmount workspace": "卸载工作区",
  "Remount workspace": "重新挂载工作区",
  "Last Prompt": "上一条提示词",
  "Preview": "预览",
  "General work": "通用办公",
  "Research, writing, and everyday tasks, without code.": "调研、写作与日常办公任务，无需编写代码。",
  "The full developer experience with code and tooling.": "完整的开发者体验，集成代码与工程工具链。",
  "Continue with Google Cloud": "通过 Google Cloud 继续",
  "Continue with Google": "通过 Google 账号继续",
  "Google3": "Google3",
  "Skills & Rules": "技能与规则 (Skills & Rules)",
  "Custom Agent Error:": "自定义智能体错误：",
  "Disabled. Open Details to finish setup or enable.": "已停用。打开详情以完成配置或启用。",
  "More Plugins": "更多插件",
  "Explore other marketplace customizations": "探索应用市场中的其他自定义扩展",
  "Error:": "错误：",
  "Connect": "连接",
  "Loading apps...": "正在加载应用...",
  "Search customizations...": "搜索自定义扩展...",
  "Attach terminal output": "附加终端输出内容",
  "Send Now": "立即发送",
  "Invalid Media": "无效的媒体文件",
  "Error fetching MCP prompt": "获取 MCP 提示词失败",
  "Couldn't load Google Drive link title": "无法获取 Google Drive 链接标题",
  "Fits": "适应大小",
  "Fit to Width": "适应宽度",
  "Fit to Page": "适应整页",
  "Automatic Zoom": "自动缩放",
  "Actual Size": "实际大小",
  "Rotate Clockwise": "顺时针旋转",
  "Rotate Counterclockwise": "逆时针旋转",
  "(empty)": "(空)",
  "Allow Next Non-Corp Prompt": "允许下一个非企业提示词",
  "Assistant": "智能助手",
  "Attackers might be able to see the images you": "攻击者可能会窥探您在此网站上查看的图片",
  "Authentication required": "需要身份验证",
  "BoN": "多方案对比 (BoN)",
  "Calendar": "日历",
  "Chat": "对话",
  "Click to load": "点击加载",
  "Controls whether terminal commands require your approval before running.\n\nNote: A change to this setting will only apply to new messages sent to the agent. In-progress responses will use the previous setting value.": "控制终端命令在运行前是否需要您的批准。\n\n注意：更改此设置仅适用于向智能体发送的新消息。正在进行中的回复将继续使用之前的设置值。",
  "Custom": "自定义",
  "Custom…": "自定义…",
  "Deleted": "已删除",
  "Determines the markup language of the output.": "决定输出的标记语言。",
  "Do not use for PII/NTK data.": "请勿用于包含个人身份信息 (PII) 或知情范围 (NTK) 的数据。",
  "Docs, Sheets, Slides, and folders": "文档、表格、幻灯片与文件夹",
  "Document head unavailable": "文档 head 头部不可用",
  "Drive": "云端硬盘",
  "Failed to open media in a new tab:": "在新标签页中打开媒体文件失败：",
  "Failed to revert conversation": "回退对话失败",
  "Filter resources...": "筛选资源...",
  "Folder": "文件夹",
  "Font": "字体",
  "Fork warning": "分支提醒",
  "Git-on-Borg repository used when creating a new Cog workspace from your initial prompt (e.g., chromium/src or android/platform/superproject).": "根据您的初始提示词创建新 Cog 工作区时使用的 Git-on-Borg 代码库（例如 chromium/src 或 android/platform/superproject）。",
  "GitHubPr": "GitHub PR",
  "Gmail": "Gmail 邮箱",
  "Group Chat": "群聊对话",
  "Host file-chooser interception bridge is unavailable": "宿主文件选择器拦截桥接不可用",
  "Host native setInputFiles bridge is unavailable": "宿主原生 setInputFiles 桥接不可用",
  "Host upload path resolver bridge is unavailable": "宿主上传路径解析器桥接不可用",
  "If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large": "如果不为零，所有用户指定的尺寸（例如 \\rule{500em}{500em}）将被限制在 maxSize ems 以内。否则元素和间距可以是任意大小。",
  "Ignoring sideQuestionView content: side-question tabs are derived": "忽略 sideQuestionView 内容：附加问题标签页由派生生成",
  "Image dimensions exceed the maximum transcode limit": "图像尺寸超出最大转码限制",
  "Image exceeds the 20 MB maximum size": "图像文件大小超出 20 MB 上限",
  "Jetski Updated. Reload to use Live": "Jetski 已更新。重新加载即可使用 Live 语音功能",
  "Keeps working in this folder. Nothing is copied.": "继续在此文件夹中工作，不会复制任何内容。",
  "Last 7 days": "最近 7 天",
  "Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.": "限制宏展开的次数以防止无限循环。若设为 Infinity，宏展开器将像 LaTeX 一样尝试完全展开。",
  "Loading instances...": "正在加载实例...",
  "Local": "本地环境",
  "Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.": "使 \\color 的行为类似 LaTeX 的双参数 \\textcolor，而非 LaTeX 的单参数 \\color 模式切换。",
  "Malformed data:image URL": "data:image 图像 URL 格式错误",
  "Mentions": "提及 (@)",
  "Modified": "已修改",
  "More": "更多",
  "Not PII/NTK": "非 PII/NTK 数据",
  "Offline": "离线",
  "Online": "在线",
  "Only for": "仅适用于",
  "Optional branch or ref used when creating a new Cog workspace (defaults to main if unset).": "创建新 Cog 工作区时使用的可选分支或引用（未设置时默认使用 main）。",
  "PageAgent batch call failed": "PageAgent 批量调用失败",
  "Paste code": "粘贴代码",
  "Quota": "模型配额",
  "Remove from history (Shift+Delete)": "从历史记录中移除 (Shift+Delete)",
  "Render display math flush left.": "将行间公式靠左对齐呈现。",
  "Render display math in leqno style (left-justified tags).": "以 leqno 样式呈现行间公式（公式编号左对齐）。",
  "Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.": "以显示模式渲染数学公式（例如 \\int 和 \\sum 将显示为大号），并在页面上居中独占一行。",
  "Request failed": "请求失败",
  "Runs as": "运行身份",
  "Select the workspace type that will be used for new conversations started with the New Workspace option.": "选择使用“新建工作区”选项开启新会话时所采用的工作区类型。",
  "Sets the `workspaceUri` URL parameter and reloads, repointing the active workspace. Pick a folder from an existing project or enter a custom URI (e.g. file:///path/to/workspace).": "设置 `workspaceUri` URL 参数并重新加载窗口，重新指向活动工作区。从已有项目中挑选文件夹或输入自定义 URI（例如 file:///path/to/workspace）。",
  "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.": "为分数线、`\\sqrt` 顶线、`{array}` 垂直线、`\\hline`、`\\hdashline`、`\\underline`、`\\overline` 以及 `\\fbox`、`\\boxed`、`\\fcolorbox` 的边框指定最小粗细（单位 ems）。",
  "Standalone": "独立终端",
  "Sync newly created JJ worktrees to head when starting a conversation.": "开启对话时将新建的 JJ Worktree 同步至最新提交 (Head)。",
  "System default": "系统默认",
  "The app frame did not report its origin": "应用框架未报告其来源",
  "This computer": "本台计算机",
  "Toggle Terminal Panel": "切换终端面板",
  "Trust the input, enabling all HTML features such as \\url.": "信任输入内容，启用所有 HTML 特性（例如 \\url）。",
  "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.": "启用严格 / 忠实 LaTeX 模式，如果输入使用了 LaTeX 不支持的特性则抛出错误。",
  "Undo": "撤销",
  "VCS used when creating a new workspace, including workspaces generated based off your initial prompt.": "创建新工作区时使用的版本控制系统 (VCS)，包括根据您的初始提示词自动生成的工作区。",
  "View Page": "查看页面",
  "Voice": "语音",
  "When enabled, the agent will include default customizations, including default skills.": "启用后，智能体将包含官方默认自定义项，包括默认技能 (Skills)。",
  "Your Remote setting": "您的“远程”设置",
  "Your This Computer setting": "您的“本台计算机”设置",
  "(no subject)": "(无主题)",
  "(no title)": "(无标题)",
  "(Optional)": "(可选)",
  "(Optional, defaults to main)": "(可选，默认主分支 main)",
  "(Specific to this client's truncation and pagination)": "(特定于此客户端的截断与分页)",
  "+ Add": "+ 添加",
  "+ Add Organization policy": "+ 添加组织策略",
  "[Dev Mode] View full search results": "[开发者模式] 查看完整搜索结果",
  "\\u00b7 estimated": "· 预计",
  "· estimated": "· 预计",
  "\\u2022 Aggregate cost across all subagents": "• 所有子 Agent 的累计成本",
  "• Aggregate cost across all subagents": "• 所有子智能体的累计成本",
  "\\u2022 Includes nested subagent costs": "• 包含嵌套子 Agent 成本",
  "• Includes nested subagent costs": "• 包含嵌套子智能体成本",
  "\\u26a0\\ufe0f Failed to render LaTeX:": "⚠️ 渲染 LaTeX 失败：",
  "⚠️ Failed to render LaTeX:": "⚠️ 渲染 LaTeX 失败：",
  "\\u26a0\\ufe0f Failed to render Mermaid diagram:": "⚠️ 渲染 Mermaid 图表失败：",
  "⚠️ Failed to render Mermaid diagram:": "⚠️ 渲染 Mermaid 图表失败：",
  "A chunk is a section of the page. Long pages are chunked so that only the sections that are relevant to your query are read.": "分块是网页的一个部分。长页面会被分块，以便仅读取与您的查询相关的部分。",
  "A comma-separated list like org-a, org-b, or * for all.": "英文逗号分隔的列表，例如 org-a, org-b，或用 * 表示全部。",
  "A comma-separated list like repo-a, repo-b, or * for all.": "英文逗号分隔的列表，例如 repo-a, repo-b，或用 * 表示全部。",
  "A copy of the workspace snapshot recorded at this step.": "此步骤记录的工作区快照副本。",
  "A full copy of this workspace, uncommitted changes included.": "此工作区的完整副本，包含未提交的更改。",
  "A group with this name already exists.": "已存在同名分组。",
  "A new version is available.": "有新版本可用。",
  "A snapshot was saved before running. To restore your previous output:": "运行前已保存快照。要恢复之前的输出：",
  "ABFS Dogfood chat": "ABFS 尝鲜交流群",
  "ABFS workspace creation is not available in this environment.": "当前环境不可创建 ABFS 工作区。",
  "Access rules": "访问规则",
  "Accounts tab": "账号标签页",
  "Add a message...": "添加消息...",
  "Add All": "全部添加",
  "Add an optional message, \\u23ce to submit comments": "添加可选消息，按 ↵ 提交评论",
  "Add an optional message, ⏎ to submit comments": "添加可选消息，按 ⏎ 提交评论",
  "Add Context": "添加上下文",
  "Add Handler": "添加处理器",
  "Add label": "添加标签",
  "Add label for": "为...添加标签",
  "Add New Handler to": "添加新处理器到",
  "Add them to allow future interactions": "将它们添加以允许后续交互",
  "Add to allowlist": "添加到允许名单",
  "Added": "已添加",
  "Added to allowlist": "已添加到允许名单",
  "Adding...": "正在添加...",
  "Agent can": "Agent 可以",
  "Agent can retrieve console logs from the browser and return it for further processing.": "Agent 可以从浏览器中检索控制台日志并返回以供进一步处理。",
  "Agent can run": "Agent 可以运行",
  "Agent can scroll on browser pages to access more content.": "Agent 可以在浏览器页面上滚动以访问更多内容。",
  "Agent execution failed.": "Agent 执行失败。",
  "Agent Hooks Configuration": "Agent 钩子配置",
  "Agent ID:": "智能体 ID：",
  "Agent Script": "Agent 脚本",
  "Agent Settings": "Agent 设置",
  "Agent:": "智能体：",
  "Agents created by": "创建的 Agent：",
  "AI Credits are used when you've exceeded your model quota. Keep track of your current AI Credits in the": "当超出模型配额时将消耗 AI 点数。随时关注当前点数：",
  "Allow creating issues and grant access to specific issues.": "允许创建 Issue 并授予访问特定 Issue 的权限。",
  "Allow opening pull requests and grant access to specific PRs.": "允许发起 Pull Request 并授予访问特定 PR 的权限。",
  "Allow reading workflow runs (list, view, watch) across the whole repository.": "允许读取整个仓库的工作流运行（列表、查看、监听）。",
  "Alt text:": "替代文本：",
  "Amend staged changes into the current commit": "将暂存的更改合并到当前提交中",
  "Analyzed": "已分析",
  "Analyzed content": "已分析内容",
  "Analyzed Task Log": "已分析任务日志",
  "Analyzing": "正在分析",
  "Analyzing content": "正在分析内容",
  "Analyzing Task Log": "正在分析任务日志",
  "Antigravity would like to use the browser.": "Antigravity 想要使用浏览器。",
  "Approved": "已批准",
  "Apps": "应用",
  "Apps connected to your account": "已连接到您账号的应用",
  "Archived": "已归档",
  "Are you sure you want to delete the": "确定要删除",
  "Are you sure you want to delete the workspace": "确定要删除工作区",
  "Are you sure you want to delete this handler?": "确定要删除此处理器吗？",
  "Are you sure you want to delete this hook card?": "确定要删除此钩子卡片吗？",
  "ArrowLeft": "向左箭头",
  "ArrowRight": "向右箭头",
  "Artifact Comments": "工件评论",
  "Artifacts like Google Docs, PDFs, Office documents (Word, Excel, PowerPoint), etc. Everything else the agent creates is under Artifacts.": "工件如 Google 文档、PDF、Office 文档（Word、Excel、PowerPoint）等。Agent 创建的所有其他内容都在“工件”中。",
  "Ask questions, report issues, and discuss features": "提问、报告问题及讨论功能",
  "Asked": "已提问",
  "Asking": "正在提问",
  "At Mention Code Block": "@提及 代码块",
  "Authenticated as": "认证身份为",
  "Auto-assignment not configured": "未配置自动分配",
  "auto-dismissed": "已自动忽略",
  "Auto-proceeded with": "已自动继续执行",
  "Automation credentials expired": "自动化凭据已过期",
  "Automation credentials expiring soon": "自动化凭据即将过期",
  "Available for": "可用于",
  "Avoid uploading highly sensitive data and verify actions taken by your agent. Make sure you have the": "避免上传高度敏感的数据，并核实 Agent 执行的操作。请确保您拥有",
  "Back to": "返回到",
  "Bad Response": "错误响应",
  "Best of N mode is not available": "Best of N 模式不可用",
  "Best of N Models": "Best of N 模型",
  "Blocked, needs input": "已阻塞，需要输入",
  "Bookmarked": "已添加书签",
  "Both staged and unstaged changes are being committed.": "暂存和未暂存的更改都将被提交。",
  "Branch / Ref": "分支 / 引用",
  "Browse": "浏览",
  "Buganizer": "Buganizer 问题追踪",
  "Bundles": "合集",
  "Business Account Sign In": "企业账号登录",
  "by Google": "来自 Google",
  "Bytes": "字节",
  "Cache:": "缓存：",
  "Cancel (\\u2303C)": "取消 (^C)",
  "Cancel (⌃C)": "取消 (^C)",
  "Cancel (Ctrl+D)": "取消 (Ctrl+D)",
  "Cancel Step": "取消步骤",
  "Canceled bookmark of": "已取消添加书签：",
  "Canceled creation of": "已取消创建：",
  "Canceled deletion of": "已取消删除：",
  "Canceled removal of bookmark": "已取消移除书签",
  "Canvas \\u00b7 written by your Chief of Staff \\u00b7 display only": "画布 · 由幕僚长生成 · 仅供显示",
  "Canvas · written by your Chief of Staff · display only": "幕布 · 由幕僚长编写 · 仅供显示",
  "Canvas page \\u00b7 display only": "画布页面 · 仅供显示",
  "Canvas page · display only": "幕布页面 · 仅供显示",
  "Captured DOM tree for": "已捕获 DOM 树：",
  "Card": "卡片",
  "Certificate details": "证书详情",
  "Change": "更改",
  "Change details unavailable": "更改详情不可用",
  "Change VCS in General settings, under Advanced": "在常规设置的“高级”下方更改 VCS",
  "Chat anyways": "仍然开始对话",
  "Check again": "重新检查",
  "Checking...": "正在检查...",
  "Choose Region": "选择区域",
  "Chrome on the machine you are controlling is not accepting remote debugging. Complete these steps on that machine, not in this tab:": "受控设备上的 Chrome 未接受远程调试。请在该设备上完成以下步骤，而非在此标签页中：",
  "Cleared Count": "已清除计数",
  "Click to disable tool": "点击禁用工具",
  "Click to enable tool": "点击启用工具",
  "Click to respond to the question.": "点击回答该问题。",
  "Click to respond to the questions.": "点击回答这些问题。",
  "Click to view more": "点击查看更多",
  "Clicked": "已点击",
  "Clicked in Browser": "已在浏览器中点击",
  "Clicking": "正在点击",
  "Clicking in Browser": "正在浏览器中点击",
  "Close (Escape)": "关闭 (Esc)",
  "Close message": "关闭消息",
  "Close Panel": "关闭面板",
  "Code Change Summary": "代码更改摘要",
  "Code snippet": "代码片段",
  "Cog workspace creation is not available in this environment.": "当前环境不可创建 Cog 工作区。",
  "Collapse All": "全部折叠",
  "Collapse command": "折叠命令",
  "Collapse Diffs": "折叠差异",
  "Collapse queued messages": "折叠队列消息",
  "Collapse subagents": "折叠子 Agent",
  "Command": "命令",
  "Command is required": "命令不能为空",
  "Comment": "评论",
  "Commented on:": "评论于：",
  "Comments unavailable at this screen size": "此屏幕尺寸下无法查看评论",
  "Commit staged changes": "提交暂存的更改",
  "Compacting": "正在压缩",
  "Configuration saved successfully!": "配置保存成功！",
  "Configure": "配置",
  "Configure Branches": "配置分支",
  "Configured servers": "已配置的服务器",
  "Confirm Selection": "确认选择",
  "Confirm the command is safe to run outside of the sandbox with full network and disk access.": "请确认该命令在具有完整网络和磁盘访问权限的沙盒外运行是安全的。",
  "Confirmation required to execute this step": "执行此步骤需要确认",
  "Confirming this undo action will make the following changes:": "确认此撤消操作将执行以下更改：",
  "Connect your account to browse": "连接您的账号以进行浏览",
  "Connected": "已连接",
  "Connecting to terminal...": "正在连接到终端...",
  "Connecting\\u2026": "正在连接…",
  "Connecting…": "正在连接…",
  "Connections": "连接",
  "Console Telemetry": "控制台遥测",
  "Contact your administrator to set up Gemini Enterprise for this project": "请联系您的管理员为此项目设置 Gemini Enterprise",
  "Contents": "内容",
  "Context usage": "上下文用量",
  "Context window": "上下文窗口",
  "Continue": "继续",
  "Continue with different account": "使用其他账号继续",
  "Continue with SSO": "使用单点登录 (SSO) 继续",
  "Conversation is not open in this Hub window": "会话未在此 Hub 窗口中打开",
  "Conversation Log": "会话日志",
  "Copied error": "已复制错误信息",
  "Copied version details": "已复制版本详情",
  "Copy code": "复制代码",
  "Copy error messages": "复制错误消息",
  "Copy sign-in link": "复制登录链接",
  "Copy version details": "复制版本详情",
  "Could not load": "无法加载",
  "Could not load the app view:": "无法加载应用视图：",
  "Couldn't connect": "无法连接",
  "Couldn't delete your data. Try again.": "无法删除您的数据，请重试。",
  "Couldn't fetch the Google Drive file's title. The link was kept as-is.": "无法获取 Google 云端硬盘文件的标题，链接保持原样。",
  "Couldn't load message": "无法加载消息",
  "Couldn't load the suggested plugin.": "无法加载推荐的插件。",
  "Couldn't switch accounts:": "无法切换账号：",
  "Count": "计数",
  "Create a Fig shared workspace": "创建 Fig 共享工作区",
  "Create a JJ worktree": "创建 JJ Worktree",
  "Create New": "新建",
  "Created": "已创建",
  "Created outline": "已创建大纲",
  "Creating Fork...": "正在创建派生...",
  "Creating projects for your conversations": "正在为您的会话创建项目",
  "Creating terminal...": "正在创建终端...",
  "Creating\\u2026": "正在创建…",
  "Creating…": "正在创建…",
  "Credentials for one or more automations expire in less than a week.": "一个或多个自动化任务的凭据将在不到一周内过期。",
  "Credentials for one or more automations have expired.": "一个或多个自动化任务的凭据已过期。",
  "Critique": "Critique 代码审查",
  "Cumulative Total": "累计总计",
  "Daily": "每日",
  "Dark Mode": "深色模式",
  "Decline": "拒绝",
  "Decorations": "修饰器",
  "Definition:": "定义：",
  "Deleting...": "正在删除...",
  "Denied Sites": "已拒绝的网站",
  "Details": "详情",
  "Details:": "详情：",
  "Directories": "目录",
  "Disable Text Selection": "禁用文本选择",
  "Disconnected": "已断开连接",
  "Document Answers": "文档解答",
  "Domains:": "域名：",
  "Don't enter corp passwords": "切勿输入企业密码",
  "Download": "下载",
  "Drag to move": "拖动以移动",
  "Drag to select a region to comment": "拖动以选择要评论的区域",
  "Dragged in Browser": "已在浏览器中拖动",
  "Dragging in Browser": "正在浏览器中拖动",
  "Drop to add to group": "拖放到此添加到分组",
  "Drop to attach": "拖放到此以附加",
  "dynamic import() is disabled in isolated script worker": "隔离的脚本 Worker 中已禁用 dynamic import()",
  "Each plugin can be managed on its own.": "每个插件均可单独管理。",
  "Edited": "已编辑",
  "Embedding Limitations": "嵌入限制",
  "Empty directory": "空目录",
  "Empty log": "空日志",
  "Enable Best-of-2": "启用 Best-of-2 (二选一)",
  "Enable Recommended Skills": "启用推荐技能",
  "Enable Text Selection": "启用文本选择",
  "Enable the plugin to sign in.": "启用插件以进行登录。",
  "Enable this plugin to manage its accounts.": "启用此插件以管理其账号。",
  "Enabling...": "正在启用...",
  "Encountered an error while running the plugin.": "运行插件时遇到错误。",
  "End": "结束",
  "End Live chat": "结束实时对话",
  "Enter Fullscreen": "进入全屏",
  "Environment": "环境",
  "Error Details:": "错误详情：",
  "Error ID:": "错误 ID：",
  "Error loading Browser recording": "加载浏览器录制出错",
  "Error occurred during import.": "导入过程中发生错误。",
  "Error rendering playback": "渲染回放时出错",
  "Error while editing": "编辑时出错",
  "Error while editing notebook": "编辑笔记本时出错",
  "Error while reading notebook": "读取笔记本时出错",
  "Error while viewing": "查看时出错",
  "Error: No artifact URI provided in URL parameters.": "错误：URL 参数中未提供工件 URI。",
  "Event": "事件",
  "Event:": "事件：",
  "Events": "事件",
  "Excluded": "已排除",
  "Executed": "已执行",
  "Executing": "正在执行",
  "Execution Identity": "执行身份",
  "Exit Fullscreen": "退出全屏",
  "Exit fullscreen (f)": "退出全屏 (f)",
  "Expand": "展开",
  "Expand All": "全部展开",
  "Expand Diffs": "展开差异",
  "Expand queued messages": "展开队列消息",
  "Expand subagents": "展开子 Agent",
  "expiring_soon": "即将过期",
  "Export Artifact": "导出工件",
  "Extracted DOM elements": "已提取 DOM 元素",
  "Extracting DOM elements": "正在提取 DOM 元素",
  "Failed to determine plugin install directory": "无法确定插件安装目录",
  "Failed to download Firebase skill.": "下载 Firebase 技能失败。",
  "Failed to edit": "编辑失败",
  "Failed to fetch diffs": "获取差异失败",
  "Failed to load image": "加载图片失败",
  "Failed to load shared conversation": "加载共享会话失败",
  "Failed to load some diffs": "加载部分差异失败",
  "Failed to read file content": "读取文件内容失败",
  "Fallback Summary Used": "已使用备用摘要",
  "Fetched network request": "已获取网络请求",
  "Fetched network request for page.": "已获取页面的网络请求。",
  "Fetched network requests": "已获取网络请求列表",
  "Fetched network requests for page.": "已获取页面的网络请求列表。",
  "Fetching network request": "正在获取网络请求",
  "Fetching network requests": "正在获取网络请求列表",
  "Fig share": "Fig 共享",
  "File not found": "未找到文件",
  "File Tree Component is not loaded.": "文件树组件未加载。",
  "Files to edit:": "待编辑的文件：",
  "Finalizing transcription...": "正在完成转录...",
  "Find": "查找",
  "Find plugins - bundles of skills, agents, MCP servers, UI extensions and more, and install them in one click.": "查找插件 — 技能、Agent、MCP 服务器、UI 扩展等合集，一键安装。",
  "Finish signing in in your browser": "请在浏览器中完成登录",
  "Fix": "修复",
  "Fold code block": "折叠代码块",
  "For corp passwords (such as": "对于企业密码（例如",
  "For Turn": "针对轮次",
  "Forked from": "派生自",
  "Found references to": "找到以下内容的引用：",
  "Full output written to": "完整输出已写入",
  "Full View": "完整视图",
  "Fullscreen (f)": "全屏 (f)",
  "Generation Steps (": "生成步骤 (",
  "Get started": "开始使用",
  "GitHub Repositories": "GitHub 仓库",
  "Go to": "前往",
  "Go to the machine you are controlling and quit Antigravity. It installs pending updates the next time it starts.": "请前往受控设备并退出 Antigravity。下次启动时将自动安装挂起的更新。",
  "Goal": "目标",
  "GoB Repository": "GoB 仓库",
  "Good Response": "良好响应",
  "Google": "Google",
  "Google Antigravity Terms of Service": "Google Antigravity 服务条款",
  "Google Privacy Policy": "Google 隐私政策",
  "Google3 projects are being deprecated. Select a CitC workspace instead.": "Google3 项目已被弃用，请选择 CitC 工作区。",
  "Google3 projects are deprecated": "Google3 项目已被弃用",
  "Grand Total": "总计",
  "Grant create, update, or delete access to specific branches.": "授予对特定分支的创建、更新或删除权限。",
  "Grant read access to workflow runs and allow dispatching workflows on specific files and refs.": "授予对工作流运行的读取权限，并允许针对特定文件和引用调度工作流。",
  "Grant the selected actions on the listed issue numbers \\u2014 a comma-separated list like 1, 2, 3, or * for all.": "对所列 Issue 编号授予选定操作权限 — 逗号分隔列表（如 1, 2, 3，或 * 表示全部）。",
  "Grant the selected actions on the listed issue numbers — a comma-separated list like 1, 2, 3, or * for all.": "授予对所列 Issue 编号的选定操作权限 — 逗号分隔列表（如 1, 2, 3 或 * 表示全部）。",
  "Grant the selected actions on the listed pull request numbers \\u2014 a comma-separated list like 1, 2, 3, or * for all.": "对所列 PR 编号授予选定操作权限 — 逗号分隔列表（如 1, 2, 3，或 * 表示全部）。",
  "Grant the selected actions on the listed pull request numbers — a comma-separated list like 1, 2, 3, or * for all.": "授予对所列 PR 编号的选定操作权限 — 逗号分隔列表（如 1, 2, 3 或 * 表示全部）。",
  "Handler #": "处理器 #",
  "Harness per Response": "每次响应独立运行",
  "Having trouble signing in?": "登录遇到问题？",
  "Here's how uploaded files, attachments, and connected resources work in your cloud environment": "以下是上传文件、附件和已连接资源在云端环境中的运作方式",
  "Here's how you and your agents work together": "以下是您与 Agent 协同工作的方式",
  "Hide": "隐藏",
  "Hide Error": "隐藏错误",
  "Hide Thumbnail Sidebar": "隐藏缩略图侧边栏",
  "Hide token": "隐藏令牌",
  "Hide Whitespace Changes": "隐藏空白字符更改",
  "Hold": "按住",
  "Hook with this name already exists": "已存在同名钩子",
  "Host": "主机",
  "Host Endpoint": "主机端点",
  "Hourly": "每小时",
  "How loud Jetski's voice is.": "Jetski 说话的音量大小。",
  "Image Answers": "图片解答",
  "Image attachment": "图片附件",
  "Image preview not available": "图片预览不可用",
  "Image rendering blocked (strict mode enabled)": "图片渲染已被阻止（已启用严格模式）",
  "Image URL:": "图片网址：",
  "Importing shared conversation...": "正在导入共享会话...",
  "In this case,": "在这种情况下，",
  "in_progress": "进行中",
  "Included by": "引入者：",
  "index_stale": "索引过期",
  "Input:": "输入：",
  "Insert in Terminal": "插入到终端",
  "Inspected commit": "已检查提交",
  "Install this plugin to see the commands it adds, along with its skills, agents and MCP servers.": "安装此插件以查看其添加的命令以及技能、Agent 和 MCP 服务器。",
  "Installed in": "已安装于",
  "Installing...": "正在安装...",
  "Instructions": "使用说明",
  "Intended primarily for previewing local development servers (e.g.,": "主要用于预览本地开发服务器（例如：",
  "Invalid embed:": "无效的嵌入：",
  "Issue creation": "Issue 创建",
  "Issued by": "颁发者",
  "Issued to": "颁发给",
  "Issues": "Issues",
  "Its customizations are now available": "其自定义扩展现已可用",
  "jetboxWriteState is not available": "jetboxWriteState 不可用",
  "JJ worktree": "JJ Worktree",
  "Join the Google Chat space": "加入 Google Chat 交流群",
  "Keeps working in this workspace. Nothing is copied.": "保留在当前工作区中工作，不复制任何内容。",
  "Knowledge Generation": "知识生成",
  "Last Used": "上次使用",
  "Launching the browser...": "正在启动浏览器...",
  "Leave a comment": "留下评论",
  "License:": "许可证：",
  "Light Mode": "浅色模式",
  "List resources:": "列出资源：",
  "Live": "实时",
  "Live chat": "实时对话",
  "Live chat in progress": "实时对话进行中",
  "Load older messages": "加载更早的消息",
  "Loading available plugins...": "正在加载可用插件...",
  "Loading Browser recording...": "正在加载浏览器录制...",
  "Loading connectors\\u2026": "正在加载连接器…",
  "Loading connectors…": "正在加载连接器…",
  "Loading conversations...": "正在加载会话...",
  "Loading customizations...": "正在加载自定义扩展...",
  "Loading events...": "正在加载事件...",
  "Loading hooks...": "正在加载钩子...",
  "Loading logs...": "正在加载日志...",
  "Loading media...": "正在加载媒体...",
  "Loading Notebook View...": "正在加载笔记本视图...",
  "Loading Repositories\\u2026": "正在加载仓库…",
  "Loading Repositories…": "正在加载仓库…",
  "Loading runs\\u2026": "正在加载运行记录…",
  "Loading runs…": "正在加载运行记录…",
  "Loading skills\\u2026": "正在加载技能…",
  "Loading skills…": "正在加载技能…",
  "Loading trajectory...": "正在加载轨迹...",
  "Loading\\u2026": "正在加载…",
  "Loading…": "正在加载…",
  "Local only": "仅本地",
  "Long pages like this one will be broken down into outlines and read as needed. Read more at our": "像这样的长页面将被拆解为大纲并根据需要读取。了解更多请访问我们的",
  "Lost connection to the language server. Agent features may not work.": "与语言服务器断开连接。Agent 功能可能无法正常工作。",
  "Machine": "设备",
  "Managed by plugin": "由插件管理",
  "Manager Error": "管理器错误",
  "Manually Captured": "手动捕获",
  "Manually Rejected": "手动拒绝",
  "Many external websites (such as Google Search, GitHub, or Wikipedia) restrict iframe embedding via": "许多外部网站（如 Google 搜索、GitHub 或维基百科）通过以下机制限制 iframe 嵌入：",
  "Match Case (Aa)": "区分大小写 (Aa)",
  "Match Whole Word (ab)": "全字匹配 (ab)",
  "Matcher:": "匹配器：",
  "Maximize Pane": "最大化窗格",
  "Maximize Width": "最大化宽度",
  "Merge Conflict": "合并冲突",
  "Message this chat": "在此对话中发送消息",
  "Microphone blocked. Allow mic access.": "麦克风已被阻止。请允许访问麦克风。",
  "Migrate with Agent": "使用 Agent 进行迁移",
  "Minimize Width": "最小化宽度",
  "Missing Folder": "缺少文件夹",
  "Missing Folders": "缺少文件夹",
  "Mode": "模式",
  "Model Summarization Failed": "模型摘要生成失败",
  "Models Tab": "模型标签页",
  "Mount Directory": "挂载目录",
  "Moved Mouse in Browser": "已在浏览器中移动鼠标",
  "Moving Mouse in Browser": "正在浏览器中移动鼠标",
  "Multi-select": "多选",
  "Mute (m)": "静音 (m)",
  "Mute mic": "静音麦克风",
  "Name": "名称",
  "Name workspace...": "命名工作区...",
  "Navigate to": "导航至",
  "Need help? Reach out in the": "需要帮助？欢迎加入",
  "Needs Attention": "需要关注",
  "Needs attention": "需要关注",
  "Needs re-auth": "需要重新认证",
  "Needs reconnect": "需要重新连接",
  "New Conversation in Project": "在项目中新建会话",
  "New Conversation in Workspace": "在工作区中新建会话",
  "New Fig Share?": "新建 Fig 共享？",
  "New Fig Workspace": "新建 Fig 工作区",
  "New Terminal": "新建终端",
  "Next (\\u2192)": "下一个 (→)",
  "Next (→)": "下一个 (→)",
  "Next Match (Enter)": "下一个匹配项 (Enter)",
  "Next voice": "下一个音色",
  "Next: Review Permissions": "下一步：审核权限",
  "No": "否",
  "No active terminals. Click + to create one.": "没有活动终端。点击 + 创建一个。",
  "No apps available.": "没有可用应用。",
  "No apps connected yet. Connect one from Marketplace.": "尚未连接应用。可从插件市场连接。",
  "No content available for this resource": "此资源没有可用内容",
  "No conversation": "无会话",
  "No custom flag matches your search.": "没有匹配您搜索的自定义标志。",
  "No customizations match your search.": "没有匹配您搜索的自定义扩展。",
  "No events recorded.": "未记录任何事件。",
  "No extensions available": "没有可用扩展",
  "No handlers configured for": "未配置处理器：",
  "No instances yet.": "暂无实例。",
  "No internet. Agent features may not work.": "无网络连接。Agent 功能可能无法正常工作。",
  "No keyboard shortcuts found matching your filter.": "未找到符合筛选条件的快捷键。",
  "No matching": "无匹配项",
  "No matching plugins found.": "未找到匹配的插件。",
  "No matching repositories": "没有匹配的仓库",
  "No matching resources found.": "未找到匹配的资源。",
  "No message text": "无消息文本",
  "No plugins available in the marketplace.": "插件市场中暂无可用插件。",
  "No plugins match your search.": "没有匹配您搜索的插件。",
  "No project selected or project management not available.": "未选择项目或项目管理不可用。",
  "No rate card for this model; showing comparable rates.": "此模型暂无费率表；正在显示可比费率。",
  "No repositories found": "未找到仓库",
  "No repositories found. Type to enter a custom path.": "未找到仓库。输入以键入自定义路径。",
  "No sign-in needed": "无需登录",
  "No skills or rules match this filter.": "没有符合此筛选条件的技能或规则。",
  "No skills or rules yet.": "暂无技能或规则。",
  "No workspaces open.": "未打开工作区。",
  "Not available": "不可用",
  "Not cloned locally": "未在本地克隆",
  "Not configured": "未配置",
  "Not connected": "未连接",
  "Not Found": "未找到",
  "Not scheduled": "未安排计划",
  "not-allowed": "不允许",
  "not-installed": "未安装",
  "not_found": "未找到",
  "Notebook execution not implemented": "笔记本执行功能尚未实现",
  "Number of responses": "响应条数",
  "Only Archived": "仅已归档",
  "Only Automations": "仅自动化",
  "Only Scheduled": "仅计划",
  "Only staged changes are being committed.": "仅提交暂存的更改。",
  "Only Unread": "仅未读",
  "Open allowlist": "打开允许名单",
  "Open Antigravity IDE": "打开 Antigravity IDE",
  "Open Diff": "打开差异",
  "Open extracted DOM in editor": "在编辑器中打开提取的 DOM",
  "Open Google Chrome on the machine running Antigravity.": "在运行 Antigravity 的设备上打开 Google Chrome。",
  "Open IDE": "打开 IDE",
  "Open in Antigravity IDE": "在 Antigravity IDE 中打开",
  "Open in Cider": "在 Cider 中打开",
  "Open in Hub": "在 Hub 中打开",
  "Open Jetski Corp": "打开 Jetski 企业版",
  "Open link": "打开链接",
  "Open plugin page": "打开插件页面",
  "Open skill page": "打开技能页面",
  "Open the page in system browser": "在系统浏览器中打开此页面",
  "Open URL": "打开网址",
  "Opened URL in Browser": "已在浏览器中打开网址",
  "Opening URL in Browser": "正在浏览器中打开网址",
  "Organizations": "组织",
  "Other Conversations": "其他会话",
  "Other Projects": "其他项目",
  "Other sign-in options": "其他登录方式",
  "Output:": "输出：",
  "Page contents": "页面内容",
  "Page title:": "页面标题：",
  "Pairs (arm order may be shuffled)": "配对（分支顺序可能打乱）",
  "Paste the code shown after you sign in.": "粘贴登录后显示的代码。",
  "Pause": "暂停",
  "Pause (k)": "暂停 (k)",
  "Payload:": "有效载荷：",
  "Permanently delete": "永久删除",
  "Pick a suggestion below to get started, or ask me anything.": "从下方选择一个建议以开始，或向我提问任何问题。",
  "Pick order sets the harness for each response; the rest run control.": "挑选顺序决定每个响应的运行环境，其余作为对照组运行。",
  "Pinned Actions": "置顶操作",
  "Play": "播放",
  "Play (k)": "播放 (k)",
  "Playback available": "回放可用",
  "Post": "发布",
  "Posting...": "正在发布...",
  "Press keys...": "请按键...",
  "Pressed": "已按下",
  "Pressing": "正在按下",
  "Preview disabled (experiment off)": "预览已禁用（实验性功能关闭）",
  "Preview unavailable": "预览不可用",
  "Previous (\\u2190)": "上一个 (←)",
  "Previous (←)": "上一个 (←)",
  "Previous chats live under a deprecated Google3 Project": "历史对话保存在已弃用的 Google3 项目下",
  "Previous Match (Shift+Enter)": "上一个匹配项 (Shift+Enter)",
  "Previous voice": "上一个音色",
  "Pricing is based on public API pricing": "定价基于公开 API 定价",
  "Proceed Anyway": "仍然继续",
  "Proceeded with": "已继续执行：",
  "Process Error": "进程错误",
  "Processing": "正在处理",
  "Prohibited Use Policy": "违规使用政策",
  "Project + Worktree": "项目 + Worktree",
  "Project 4K interface without developer tooling.": "无需开发工具的精简界面。",
  "Project options": "项目选项",
  "Prompt": "提示词",
  "Protocol": "协议",
  "Provide Google Cloud Project": "提供 Google Cloud 项目",
  "Pull request creation": "Pull Request 创建",
  "Quote": "引用",
  "Ran": "已运行",
  "Raw": "原始数据",
  "Read": "读取",
  "Read access": "读取权限",
  "Read access to code, refs, commits, and other repository contents.": "对代码、引用、提交以及其他仓库内容的读取权限。",
  "Read Browser Page in Browser": "已在浏览器中读取页面",
  "Read page": "读取页面",
  "Read resource:": "读取资源：",
  "Read URL rejected": "读取网址被拒绝",
  "Reading": "正在读取",
  "Reading Browser Page in Browser": "正在浏览器中读取页面",
  "Recent": "最近",
  "Recent Events": "最近事件",
  "Reconnect": "重新连接",
  "Record Audio": "录制音频",
  "Record voice memo": "录制语音备忘录",
  "Recording": "正在录制",
  "Refresh all credentials": "刷新所有凭据",
  "Refreshed Browser page": "已刷新浏览器页面",
  "Refreshing Browser page": "正在刷新浏览器页面",
  "Refreshing credentials...": "正在刷新凭据...",
  "Regular": "常规",
  "Reload this window.": "重新加载此窗口。",
  "Reload Window": "重新加载窗口",
  "Remote branches": "远程分支",
  "Remote Control Instances": "远程控制实例",
  "Remote Control isn't active on this instance. Enable it in": "此实例上未激活远程控制。请在以下位置启用：",
  "Remote Control link": "远程控制链接",
  "Remove": "移除",
  "Remove All": "全部移除",
  "Removed": "已移除",
  "Removed bookmark": "已移除书签",
  "Removing the bundle removes all of its plugins.": "移除该合集将同时移除其包含的所有插件。",
  "Rendering playback": "正在渲染回放",
  "Replace": "替换",
  "Replacing removes the currently installed plugin and installs the new one in its place.": "替换操作将移除当前已安装的插件，并在原地安装新插件。",
  "Replacing...": "正在替换...",
  "Repositories": "仓库",
  "Requested changes": "已请求更改",
  "Resized Browser window": "已调整浏览器窗口大小",
  "Resizing Browser window": "正在调整浏览器窗口大小",
  "Resolving permissions...": "正在解析权限...",
  "Resolving...": "正在解析...",
  "Resources": "资源",
  "Restart sign-in": "重新开始登录",
  "Restore Pane": "恢复窗格",
  "Resume": "继续",
  "Resume environment": "恢复环境",
  "Resuming environment\\u2026": "正在恢复环境…",
  "Resuming environment…": "正在恢复环境…",
  "Retrieved Browser Pages": "已获取浏览器页面列表",
  "Retrieved Console Logs from Browser": "已从浏览器获取控制台日志",
  "Retrieving Browser Pages": "正在获取浏览器页面列表",
  "Retrieving Console Logs from Browser": "正在从浏览器获取控制台日志",
  "Rewinds the conversation only. Files in this workspace stay as they are now.": "仅回退会话历史。当前工作区中的文件将保持现状不变。",
  "Run": "运行",
  "Run a prompt on a schedule, like a morning summary of yesterday's changes. Runs show up here.": "按计划定时运行提示词（例如在早晨汇总昨天的更改）。运行记录将显示在此处。",
  "Run in a new git worktree": "在新的 Git Worktree 中运行",
  "Run in a new jj workspace or Fig share": "在新的 JJ 工作区或 Fig 共享中运行",
  "Run visibility": "运行可见性",
  "Runs": "运行记录",
  "Save & Continue": "保存并继续",
  "Save Comment": "保存评论",
  "Saved": "已保存",
  "Saved!": "已保存！",
  "Scheduled": "已安排",
  "Scheduled Task": "计划任务",
  "Schedules and events.": "计划与事件。",
  "Schedules only.": "仅计划。",
  "Scopes:": "范围：",
  "script return value is not JSON-serializable": "脚本返回值无法进行 JSON 序列化",
  "Scroll turns down": "向下滚动轮次",
  "Scroll turns up": "向上滚动轮次",
  "Scrolled down in Browser": "已在浏览器中向下滚动",
  "Scrolled in Browser": "已在浏览器中滚动",
  "Scrolled up in Browser": "已在浏览器中向上滚动",
  "Scrolling down in Browser": "正在浏览器中向下滚动",
  "Scrolling in Browser": "正在浏览器中滚动",
  "Scrolling up in Browser": "正在浏览器中向上滚动",
  "Search for MCP servers to add to your configuration": "搜索要添加到配置中的 MCP 服务器",
  "Search Projects\\u2026": "搜索项目…",
  "Search Projects…": "搜索项目…",
  "Search Workspaces\\u2026": "搜索工作区…",
  "Search Workspaces…": "搜索工作区…",
  "Searched": "已搜索",
  "Searching": "正在搜索",
  "Searching\\u2026": "正在搜索…",
  "Searching…": "正在搜索…",
  "Section header:": "小节标题：",
  "Security": "安全",
  "Security Notice & Data Use": "安全提示与数据使用",
  "See all (": "查看全部 (",
  "See less in Bundles": "在合集中收起",
  "See less in Plugins": "在插件中收起",
  "See more in Bundles": "在合集中展开",
  "See more in Plugins": "在插件中展开",
  "See more...": "查看更多...",
  "Select": "选择",
  "Select an option...": "选择一个选项...",
  "Select Billing Model": "选择计费模型",
  "Select CitC workspace": "选择 CitC 工作区",
  "Select Folder(s)": "选择文件夹",
  "Select License": "选择许可证",
  "Select Resource(s)": "选择资源",
  "Select text in the artifact to add a comment": "在工件中选择文本以添加评论",
  "Select the latest snapshot from the": "从此处选择最新快照：",
  "Select Workspace": "选择工作区",
  "Select workspace": "选择工作区",
  "Select...": "选择...",
  "Selected Option in Browser": "已在浏览器中选择选项",
  "Selecting Option in Browser": "正在浏览器中选择选项",
  "Semantic searched": "已完成语义搜索",
  "Semantic searching": "正在进行语义搜索",
  "Send Feedback": "发送反馈",
  "Send Message": "发送消息",
  "Sending transcribed message...": "正在发送转录消息...",
  "Sends after agent finishes working": "在 Agent 完成工作后发送",
  "Sent Message": "已发送消息",
  "Sent!": "已发送！",
  "Services this plugin connects to on your behalf. Credentials stay on this machine and are only sent to the domains listed.": "此插件代表您连接的服务。凭据保留在此设备上，仅发送到所列域名。",
  "Session Summary": "会话摘要",
  "Settings -": "设置 -",
  "Setup": "设置",
  "Show": "显示",
  "Show all resources": "显示所有资源",
  "Show details": "显示详情",
  "Show Error": "显示错误",
  "Show fewer resources": "显示较少资源",
  "Show full command": "显示完整命令",
  "Show in Sidebar": "在侧边栏中显示",
  "Show more (": "显示更多 (",
  "Show or Hide Extensions": "显示或隐藏扩展",
  "Show submitted (": "显示已提交 (",
  "Show temporary and forked workspaces": "显示临时和派生的工作区",
  "Show Thumbnail Sidebar": "显示缩略图侧边栏",
  "Show token": "显示令牌",
  "Show Whitespace Changes": "显示空白字符更改",
  "Side Pane UI Available": "侧边窗格 UI 可用",
  "Side Panel": "侧边面板",
  "Side Question": "附加问题",
  "Side Question:": "附加问题：",
  "Sidecar feature is not available.": "Sidecar 功能不可用。",
  "Sign in again": "重新登录",
  "Sign in needed": "需要登录",
  "Sign in required": "需要登录",
  "Sign in to an app once and your agent can use it on any device. Open an app to see the account it uses or to disconnect it.": "一次登录应用，Agent 即可在任何设备上使用。打开应用可查看其使用的账号或解除连接。",
  "Sign out of this server?": "要退出此服务器吗？",
  "Simulated Key Press in Browser": "已在浏览器中模拟按键",
  "Simulating Key Press in Browser": "正在浏览器中模拟按键",
  "Skipped": "已跳过",
  "Snooze for 24 Hours": "推迟 24 小时",
  "Some non-image binary content was truncated.": "部分非图片二进制内容已被截断。",
  "Something went wrong": "出现错误",
  "Sorry, this account is ineligible to use": "抱歉，此账号暂无资格使用",
  "Sort Projects": "项目排序",
  "Sort Workspaces": "工作区排序",
  "Source": "来源",
  "Source:": "来源：",
  "Sources": "来源",
  "Stage and amend all changes into the current commit": "暂存并合并所有更改到当前提交",
  "Stage and commit all changes": "暂存并提交所有更改",
  "Start": "启动",
  "Start Automation": "启动自动化任务",
  "Start Best-of-": "启动 Best-of-",
  "Start Extension": "启动扩展",
  "Start in a new Fig share (go/fig-shares)": "在新的 Fig 共享中启动 (go/fig-shares)",
  "Start it again.": "重新启动。",
  "Start Live Chat": "开始实时对话",
  "Started": "已启动",
  "Starting terminal\\u2026": "正在启动终端…",
  "Starting terminal…": "正在启动终端…",
  "Still connecting\\u2026": "仍在连接…",
  "Still connecting…": "仍在连接…",
  "Stop Recording": "停止录音",
  "Stop recording": "停止录音",
  "Stopping\\u2026": "正在停止…",
  "Stopping…": "正在停止…",
  "Stream and control": "串流与控制",
  "Submit comment": "提交评论",
  "Subtitles": "字幕",
  "Successfully imported project:": "成功导入项目：",
  "Suggested plugin:": "推荐插件：",
  "Switch IDE Workspace": "切换 IDE 工作区",
  "Switch to Dark Mode": "切换到深色模式",
  "Switch to Light Mode": "切换到浅色模式",
  "Table options": "表格选项",
  "Taking longer than usual to load": "加载时间比平时更长",
  "Taking Screenshot": "正在截屏",
  "Target Tools:": "目标工具：",
  "Task Logs": "任务日志",
  "Task not found": "未找到任务",
  "Telemetry is off for all conversations.": "所有会话已关闭遥测。",
  "Telemetry is off for this conversation.": "当前会话已关闭遥测。",
  "Telemetry will be disabled for this conversation; click to enable.": "当前会话将禁用遥测；点击启用。",
  "Telemetry will be enabled for this conversation; click to disable.": "当前会话将启用遥测；点击禁用。",
  "Terminal Disabled on Non-Corp Domains": "非企业域名上已禁用终端",
  "Terms and Privacy:": "条款与隐私：",
  "Terms of Service & Data Use": "服务条款与数据使用",
  "Thanks for helping make Gemini better! This is a critical part of evaluating and improving our models.": "感谢您帮助改进 Gemini！这是评估与优化我们模型的重要环节。",
  "Thanks for your feedback!": "感谢您的反馈！",
  "The Agent attempted to interact with some sites that are not allowlisted": "Agent 尝试与不在允许名单中的网站交互",
  "The agent has a question for you:": "Agent 向您提出了一个问题：",
  "The agent has questions for you:": "Agent 向您提出了几个问题：",
  "The agent was prevented from accessing some sites": "Agent 被阻止访问某些网站",
  "The agent will wait for you to install the browser extension.": "Agent 将等待您安装浏览器扩展。",
  "The conversation was compacted to fit within the context window.": "会话已压缩以适应上下文窗口。",
  "The full developer experience.": "完整的开发者全功能体验。",
  "The skill is now available": "技能现已可用",
  "The suggested plugin isn't in the marketplace.": "推荐的插件未在插件市场中上架。",
  "The voice Jetski speaks with.": "Jetski 说话时使用的音色。",
  "There was an unexpected issue setting up your account.": "设置您的账号时出现意外问题。",
  "These servers need you to sign in before the agent can use their tools.": "Agent 使用这些服务器的工具前需要您先登录。",
  "This automation is currently stopped. Events and stdout streams will appear here once started.": "此自动化任务当前已停止。启动后，事件与标准输出流将显示在此处。",
  "This bundle has no plugins yet.": "该合集暂无插件。",
  "This cannot be undone.": "此操作无法撤消。",
  "This chat is archived.": "此对话已归档。",
  "This chat's environment is paused": "此对话的环境已暂停",
  "This client was started with no custom flags.": "此客户端在没有自定义标志的情况下启动。",
  "This command ran in the sandbox.": "此命令在沙盒中运行。",
  "This conversation grew too large, so the history before this point may be missing or incomplete.": "此会话内容过长，该时间点之前的历史记录可能会遗漏或不完整。",
  "This conversation is in a different workspace.": "此会话位于另一个工作区。",
  "This extension has no declared permissions requiring user input.": "此扩展没有声明需要用户输入的权限。",
  "This extension is currently stopped. Events and stdout streams will appear here once started.": "此扩展当前已停止。启动后，事件与标准输出流将显示在此处。",
  "This may take a few minutes": "这可能需要几分钟",
  "This page is blocked in the built-in browser by your organization's Context-Aware Access policy.": "根据您组织的上下文感知访问策略，此页面在内置浏览器中已被阻止。",
  "This project is associated with a different workspace.": "此项目与另一个工作区相关联。",
  "This project uses Firebase. Do you want to download the Firebase skill?": "此项目使用了 Firebase。是否要下载 Firebase 技能？",
  "This server needs you to sign in before the agent can use its tools.": "Agent 使用该服务器的工具前需要您先登录。",
  "This skill came from the marketplace, so you can add it again whenever you need it.": "此技能来自插件市场，您可以随时按需再次添加。",
  "This undo action will not make any code changes.": "此撤消操作不会对代码进行任何更改。",
  "This will permanently delete": "这将永久删除",
  "Timed out fetching the Google Drive file's title. The link was kept as-is.": "获取 Google 云端硬盘文件标题超时，链接保持原样。",
  "Tip:": "提示：",
  "Tip: Complex tasks get better results with multiple responses.": "提示：复杂任务通过多条响应生成通常效果更好。",
  "Title:": "标题：",
  "To switch accounts, sign out in the": "要切换账号，请在以下位置退出：",
  "To use browser tools, you need to enable remote debugging:": "要使用浏览器工具，您需要启用远程调试：",
  "Toggle Sidebar, conversations need attention": "切换侧边栏，有会话需要关注",
  "Toggle this on to allow creating new issues.": "开启此项以允许创建新的 Issue。",
  "Toggle this on to allow creating new pull requests.": "开启此项以允许创建新的 Pull Request。",
  "Toggle this on to enable read access on contents.": "开启此项以启用对内容的读取权限。",
  "Took Screenshot": "已截屏",
  "Tool arguments": "工具参数",
  "Tool Output": "工具输出",
  "Trajectory ID:": "轨迹 ID：",
  "Trigger": "触发器",
  "Trigger multiple response variants from the same prompt.": "从相同的提示词触发多个响应变体。",
  "Triggered": "已触发",
  "Typed into Browser": "已在浏览器中输入",
  "Typing into Browser": "正在浏览器中输入",
  "Typing your corp password here may trigger a Password Alert reset.": "在此输入企业密码可能会触发“密码提醒”重置。",
  "UI view does not exist.": "UI 视图不存在。",
  "Unable to load PDF:": "无法加载 PDF：",
  "Unable to resolve audio source URL": "无法解析音频源网址",
  "Unarchive": "取消归档",
  "Unfold code block": "展开代码块",
  "Unknown Notebook": "未知笔记本",
  "Unmute (m)": "取消静音 (m)",
  "Unmute mic": "取消静音麦克风",
  "Untitled": "无标题",
  "Upload Debug Bundle": "上传调试日志包",
  "Upload to Google Drive": "上传到 Google 云端硬盘",
  "Uploaded files and connected resources are mounted in your cloud environment.": "上传的文件和已连接的资源已挂载到您的云端环境中。",
  "Uploading to Drive\\u2026": "正在上传到云端硬盘…",
  "Uploading to Drive…": "正在上传到云端硬盘…",
  "Uptime": "运行时间",
  "Use": "使用",
  "Use Add MCP to browse the store, or add a custom server via the MCP config.": "使用“添加 MCP”浏览商店，或通过 MCP 配置添加自定义服务器。",
  "Use Add MCP to browse the store.": "使用“添加 MCP”浏览商店。",
  "Use Advanced SSO Config": "使用高级 SSO 配置",
  "Use Existing": "使用现有",
  "Use Google Cloud project instead": "改用 Google Cloud 项目",
  "Use Regular Expression (.*)": "使用正则表达式 (.*)",
  "Use this if your admin gave you a WIF config. Paste it below to sign in.": "如果管理员为您提供了 WIF 配置，请使用此项。将其粘贴在下方以登录。",
  "Used for:": "用于：",
  "User": "用户",
  "User cancelled agent execution.": "用户取消了 Agent 执行。",
  "User Intent": "用户意图",
  "Valid until": "有效期至",
  "Verbose": "详细",
  "Video": "视频",
  "Video attachment": "视频附件",
  "View Branches": "查看分支",
  "View could not be opened": "无法打开视图",
  "View Diff": "查看差异",
  "View File": "查看文件",
  "View network request": "查看网络请求",
  "View network requests": "查看网络请求列表",
  "View Split Diff": "查看左右分栏差异",
  "View Stacked Diff": "查看上下层叠差异",
  "Viewing Diff": "正在查看差异",
  "Wait for": "等待",
  "Waiting for user input": "等待用户输入",
  "Waiting for you to finish signing in\\u2026": "等待您完成登录…",
  "Waiting for you to finish signing in…": "等待您完成登录…",
  "Waiting for your approval": "等待您的批准",
  "Web Preview": "Web 预览",
  "Web search prioritized results from": "网络搜索优先展示来自以下网站的结果：",
  "Weekly": "每周",
  "Welcome to your Chief of Staff": "欢迎使用您的幕僚长",
  "What's in this bundle": "该合集包含的内容",
  "WIF Config": "WIF 配置",
  "Workflow runs": "工作流运行",
  "Workflows are changing on October 19th\\u2014stay tuned for updates. You can use the agent to migrate your workflows.": "工作流功能将于 10 月 19 日变更，请关注更新。您可以使用 Agent 来迁移您的工作流。",
  "Workflows are changing on October 19th—stay tuned for updates. You can use the agent to migrate your workflows.": "工作流功能将于 10 月 19 日变更，请关注更新。您可以使用智能体迁移工作流。",
  "Working": "工作中",
  "Working Directory:": "工作目录：",
  "Working directory:": "工作目录：",
  "Workspace + Worktree": "工作区 + Worktree",
  "Worktree Branches": "Worktree 分支",
  "Worktrees are available for Git repositories": "Git 仓库支持 Worktree",
  "Worktrees are not available for this project": "此项目不支持 Worktree",
  "Write a message": "输入消息",
  "Yes, I agree to help improve": "是的，我同意协助改进",
  "Yes, I'd like to receive product updates, tips, and promotions from Google": "是的，我想接收来自 Google 的产品更新、使用技巧和优惠信息",
  "You can also add or remove each plugin below.": "您还可以在下方添加或移除各个插件。",
  "You can prompt the model to try again or start a new conversation if the error persists.": "您可以提示模型重试；如果错误仍然存在，可以开启新的会话。",
  "Your Antigravity use will be associated with provided project.": "您对 Antigravity 的使用将与所提供的项目关联。",
  "Aborted due to condition callback returning false.": "由于条件回调返回 false，操作已中止。",
  "projectManagementService is not available": "项目管理服务不可用",
  "Back 5s (\\u2190)": "后退 5 秒 (←)",
  "Forward 5s (\\u2192)": "前进 5 秒 (→)",
  "Failed to read file": "读取文件失败",
  "You": "您",
  "Your connection to this site is not secure": "您与此网站的连接不安全",
  "Connection is secure": "连接安全",
  "Connection security information is not available for this page": "此页面没有连接安全信息",
  "script source must not be empty": "脚本源不能为空",
  "This page isn\\u2019t working": "此页面无法正常运作",
  "This site can\\u2019t be reached": "无法访问此网站",
  "Failed to inspect license for this project": "无法检查此项目的许可证",
  "Send messages with the keyboard": "使用键盘发送消息",
  "Custom\\u2026": "自定义…",
  "Failed to load resources": "加载资源失败",
  "This conversation is not on disk. Delete it to remove it from your sidebar.": "此会话不在磁盘上。将其删除可从侧边栏中移除。",
  "OK": "确定",
  "Too many requests, please try again in a bit!": "请求过多，请稍后再试！",
  "Method not found": "找不到方法",
  "The conversation could not be loaded because its data was not found.": "由于未找到数据，无法加载该会话。",
  "Uploading to Google Drive\\u2026": "正在上传到 Google 云端硬盘…",
  "Link copied to clipboard.": "链接已复制到剪贴板。",
  "Inline PDF preview is not available in this environment.": "当前环境不支持内嵌 PDF 预览。",
  "Preview is not available for this file type.": "此文件类型不支持预览。",
  "Account connected.": "账号已连接。",
  "This plugin requires authentication before the agent can use its tools.": "Agent 使用其工具前，此插件需要进行身份验证。",
  "Sign in required.": "需要登录。",
  "Binary file not shown": "二进制文件未显示",
  "Enable telemetry in Settings before changing per-conversation telemetry.": "在修改单个会话的遥测设置前，请先在“设置”中启用遥测。",
  "This conversation is also open in another app. Sending messages from both may cause conflicts.": "此会话也在另一个应用中打开。同时在两边发送消息可能会导致冲突。",
  "Your session has expired. Please log back in to continue.": "您的会话已过期，请重新登录以继续。",
  "No models are available for your current project or account. Please check your project settings and IAM permissions.": "当前项目或账号没有可用模型。请检查您的项目设置和 IAM 权限。",
  "Select a model using the model selector in the input box": "使用输入框中的模型选择器选择模型",
  "Voice recording is unavailable while the Chief of Staff mic is on": "在幕僚长麦克风开启时无法使用语音录制",
  "Connect an account so the agent can use this app.": "连接账号以便 Agent 使用此应用。",
  "Authenticating...": "正在认证...",
  "There was an error with your authentication. To log in, click": "您的身份认证发生错误。要登录，请点击",
  "To use the agent, please login": "要使用 Agent，请先登录",
  "Log in to use the agent": "登录以使用 Agent",
  "Failed to open created workspace": "打开创建的工作区失败",
  "An unexpected error occurred during creation": "创建过程中发生了意外错误",
  "Search filters\\u2026": "搜索筛选器…",
  "Your changes were not saved. Please try again.": "您的更改未保存，请重试。",
  "Search triggers\\u2026": "搜索触发器…",
  "Failed to validate the saved GitHub token.": "验证保存的 GitHub 令牌失败。",
  "Failed to save token to ~/.env": "保存令牌到 ~/.env 失败",
  "Failed to render math": "渲染数学公式失败",
  "Render failed": "渲染失败",
  "Cancel Render Page Failed": "取消渲染页面失败",
  "Failed to get annotations": "获取批注失败",
  "Failed to get all annotations": "获取所有批注失败",
  "Unknown error": "未知错误",
  "Failed to load comments": "加载评论失败",
  "Cancel Render Thumbnail Failed": "取消渲染缩略图失败",
  "Failed to render diagram": "渲染图表失败",
  "Created a new branch on GitHub.": "已在 GitHub 上创建新分支。",
  "The branch was pushed to GitLab.": "分支已推送到 GitLab。",
  "Created a new branch on Origin.": "已在 Origin 上创建新分支。",
  "The change was pushed to Gerrit.": "更改已推送到 Gerrit。",
  "The remote shared a link for this push.": "远程仓库为此推送共享了链接。",
  "Subagent:": "子 Agent：",
  "ID:": "ID：",
  "Image": "图片",
  "grant": "授予",
  "grants": "授权",
  "Time": "时间",
  "tools": "工具",
  "todo": "待办",
  "what can we get done today?": "今天想做点什么？",
  "Coordinators": "协调者",
  "Coordinator settings": "协调者设置",
  "Create Coordinator": "创建协调者",
  "New Coordinator": "新建协调者",
  "No coordinators": "暂无协调者",
  "What should this coordinator accomplish?": "该协调者应该完成什么目标？",
  "Couldn't start the coordinator:": "无法启动协调者：",
  "the main conversation": "主会话",
  "the subagent conversation": "子 Agent 会话",
  "main conversation": "主会话",
  "subagent conversation": "子 Agent 会话",
  "Agent said": "Agent 发送",
  "Agent working": "Agent 正在工作",
  "You said": "您发送",
  "Messaged": "已发送消息",
  "Messaging": "正在发送消息",
  "Ask /btw": "提问 /btw",
  "New Side Question": "新建附加问题",
  "Delete Side Question": "删除附加问题",
  "Side Questions": "附加问题",
  "Are you sure you want to delete this side question? This action cannot be undone.": "确定要删除此附加问题吗？此操作无法撤消。",
  "Failed to delete side question": "删除附加问题失败",
  "Reply to /help... (Esc to minimize)": "回复 /help... (按 Esc 最小化)",
  "Waiting for response... (Esc to minimize)": "正在等待回复... (按 Esc 最小化)",
  "Waiting for tool permission approval \\u2014 click Open in full conversation (\\u2197) to approve": "等待工具权限审批 — 点击在完整会话中打开 (↗) 以批准",
  "Waiting for tool permission approval — click Open in full conversation (↗) to approve": "等待工具权限审批 — 点击在完整会话中打开 (↗) 以审批",
  "Waiting for tool permission approval â click Open in full conversation (â) to approve": "等待工具权限审批 — 点击在完整会话中打开 (↗) 以批准",
  "Open in full conversation": "在完整会话中打开",
  "Send reply": "发送回复",
  "Browser downloads": "浏览器下载",
  "Download files": "下载文件",
  "Allow/deny agent browser file downloads from specific sites.": "允许/拒绝 Agent 从特定网站下载浏览器文件。",
  "Your connection is not private": "您的连接不是私密连接",
  "Attackers might be trying to steal your information from": "攻击者可能会试图窃取来自以下网站的信息：",
  "Back to safety": "返回安全页面",
  "Clear cookies and site data": "清除 Cookie 与网站数据",
  "Cookies and site data": "Cookie 与网站数据",
  "Could not clear site data for": "无法清除该网站的数据：",
  "Site data cleared for": "已清除该网站的数据：",
  "Clearing cookies and site data for": "正在清除该网站的数据：",
  "This page is taking longer than expected to load, or it may be blocking embedded views (via X-Frame-Options or CSP).": "此页面加载时间长于预期，或者可能阻止了内嵌视图（通过 X-Frame-Options 或 CSP）。",
  "Configure built-in browser, link opening, and browser subagent preferences.": "配置内置浏览器、链接打开方式以及浏览器子 Agent 偏好设置。",
  "When Turbo mode is on, the agent will automatically capture screenshots in the Browser without explicit user input. You can toggle this setting in Antigravity's settings.": "启用极速模式 (Turbo) 后，Agent 将在浏览器中自动捕获屏幕截图，无需用户显式输入。您可以在 AntiGravity 设置中切换此选项。",
  "NAVIGATION_BLOCKED: Opaque-origin subframe cannot be pierced without a verified parent origin": "导航被阻止：未经验证的父源无法穿透不透明源子框架",
  "CEL Reference": "CEL 表达式参考",
  "CEL Expression Reference": "CEL 表达式参考",
  "Invalid CEL": "无效的 CEL 表达式",
  "Valid CEL": "有效的 CEL 表达式",
  "Set at least one scope filter": "请设置至少一个范围筛选条件",
  "Optional boolean filter": "可选布尔筛选器",
  "Boolean AND, OR, and negation": "布尔 AND、OR 与非操作",
  "Equality and list membership (e.g.": "相等与列表包含判定（例如：",
  "Substring or list check (e.g.": "子字符串或列表检查（例如：",
  "Ignore events emitted by automated review or robot accounts (groupagent-*).": "忽略由自动化审查或机器人账号 (groupagent-*) 发出的事件。",
  "Ignore events triggered by the automation owner to avoid self-trigger loops.": "忽略由自动化所有者触发的事件，以避免自触发循环。",
  "Match when any modified file path starts with the given depot prefix.": "当任何修改的文件路径以指定的仓库前缀开头时匹配。",
  "Match when push_def equals or is a child of the given PushDef prefix.": "当 push_def 等于或为指定 PushDef 前缀的子级时匹配。",
  "Match when the issue component equals or is under the given Buganizer component ID.": "当 Issue 组件等于或属于指定的 Buganizer 组件 ID 时匹配。",
  "Match when the principal belongs to the specified MDB group.": "当主体属于指定的 MDB 组时匹配。",
  "Match when the principal equals any listed username or belongs to any listed mdb/ group.": "当主体等于任何所列用户名或属于任何所列 mdb/ 组时匹配。",
  "\\u2014 narrow matched events by status, priority, or event details": "— 按状态、优先级或事件详情缩小匹配事件范围",
  "— narrow matched events by status, priority, or event details": "— 按状态、优先级或事件详情缩小匹配事件范围",
  "â narrow matched events by status, priority, or event details": "— 按状态、优先级或事件详情缩小匹配事件范围",
  "\\u2014 specify at least one user, team, component, or resource (joined with": "— 指定至少一个用户、团队、组件或资源（连接方式：",
  "— specify at least one user, team, component, or resource (joined with": "— 指定至少一个用户、团队、组件或资源（连接方式：",
  "â specify at least one user, team, component, or resource (joined with": "— 指定至少一个用户、团队、组件或资源（连接方式：",
  "Include at least one positive": "包含至少一个正向条件",
  "Conditions": "触发条件",
  "Scope": "范围",
  "Variables": "变量",
  "Toggle Word Wrap (Alt+Z)": "切换自动折行 (Alt+Z)",
  "Enable Word Wrap (Alt+Z)": "启用自动折行 (Alt+Z)",
  "Disable Word Wrap (Alt+Z)": "禁用自动折行 (Alt+Z)",
  "Font Size": "字体大小",
  "Chat Layout": "对话布局",
  "Interface Layout": "界面布局",
  "Code Preview": "代码预览",
  "Open Blame in Code Search": "在代码搜索中打开 Git Blame",
  "Find References": "查找引用",
  "Filter files...": "筛选文件...",
  "Filter rows...": "筛选行...",
  "Empty table": "空表格",
  "Inspect element to comment": "检查元素以添加评论",
  "Exit inspect element mode (Esc)": "退出元素检查模式 (Esc)",
  "Failed to export artifact": "导出工件失败",
  "The agent made no code changes, but other files may still be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.": "Agent 未对代码进行任何更改，但若在此期间您的工作区因其他原因（如代码同步）发生变更，其他文件仍可能会受到影响。",
  "The files below were changed by the agent and will be reverted, but other files may also be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.": "以下文件已由 Agent 修改并将被还原，但若在此期间您的工作区因其他原因（如代码同步）发生变更，其他文件仍可能会受到影响。",
  "cumulative total for the conversation up to this point": "截至此处的会话累计总计",
  "Untracked": "未跟踪",
  "No matching files": "没有匹配的文件",
  "Keep Open": "保持打开",
  "environments": "运行环境",
  "Environments": "运行环境",
  "on your cloudtop server": "在您的 Cloudtop 服务器上",
  "in a terminal": "在终端中",
  "combination of folders": "文件夹组合",
  "with the same folder exists": "存在具有相同文件夹的工作区",
  "with the same folders exists": "存在具有相同文件夹组合的工作区",
  "Google One Referral": "Google One 推荐",
  "Share your referral link with friends": "与好友分享您的推荐链接",
  "Paste authorization code": "粘贴授权码",
  "Paste a code instead": "改用粘贴授权码",
  "Authorization code": "授权码",
  "Sign in in your browser, then paste the authorization code shown on the callback page.": "在浏览器中登录，然后粘贴回调页面上显示的授权码。",
  "Finish signing in in your browser.": "请在浏览器中完成登录。",
  "Finish signing in to": "完成登录到",
  "Sign-in failed:": "登录失败：",
  "Account connection was not completed.": "账号连接未完成。",
  "Microphone blocked in system settings.": "麦克风在系统设置中已被阻止。",
  "No compatible devices found.": "未找到兼容设备。",
  "Plan upgrade required": "需要升级套餐",
  "Privacy Settings": "隐私设置",
  "Link Settings": "链接设置",
  "System Settings": "系统设置",
  "You are in control": "掌控权在您手中",
  "Built to help, not hurt": "旨在提供帮助，绝无伤害",
  "Customize your experience across the agent, plugins, and product from the settings and marketplace. We won't show you ads or let advertisers influence what": "在设置和插件市场中自定义您的 Agent、插件和产品体验。我们绝不会向您展示广告，也不会让广告商影响内容",
  "Customize your experience across the agent, plugins, and product from the settings and marketplace. We won\\u2019t show you ads or let advertisers influence what": "在设置和插件市场中自定义您的 Agent、插件和产品体验。我们绝不会向您展示广告，也不会让广告商影响内容",
  "Customize your experience across the agent, plugins, and product from the settings and marketplace. We won’t show you ads or let advertisers influence what": "在设置与市场中自定义您在智能体、插件和产品中的体验。我们绝不会向您展示广告，也不会让广告商影响内容",
  "One last thing before getting started...": "开始前的最后一项确认…",
  "One last thing before getting started\\u2026": "开始前的最后一项确认…",
  "One last thing before getting started…": "开始前的最后一项确认…",
  "Let's tailor the experience for you. What best describes your work?": "让我们为您量身定制专属体验。以下哪项最符合您的日常工作？",
  "A few things to know, and a couple settings to review.": "几件需要了解的事项，以及几项需确认的设置。",
  "Stay up to date.": "随时掌握最新动态。",
  "Sign up for newsletters, tips and tricks, and other notifications about": "订阅新闻简报、使用技巧及关于以下内容的其他通知：",
  "Verify that these licenses were provided by your administrator and that you trust the project ID before proceeding. Account activity and data may be logged by your organization.": "继续操作前，请确认这些许可证是由您的管理员提供的，并且您信任该项目 ID。您的组织可能会记录账号活动和数据。",
  "Your Antigravity use will be associated with provided project. Make sure you trust the project ID before proceeding. Account activity and data may be logged by your organization.": "您对 AntiGravity 的使用将与所提供的项目关联。继续操作前请确保您信任该项目 ID。您的组织可能会记录账号活动和数据。",
  "Developer-only tools. These settings do not affect other users.": "开发者专用工具。这些设置不会影响其他用户。",
  "Developer: Reset NUX": "开发者：重置新用户引导 (NUX)",
  "Developer: Reset Onboarding": "开发者：重置新手引导",
  "Gemini Flash Next": "Gemini Flash Next",
  "Get API key": "获取 API 密钥",
  "Entering your corp password in the web terminal triggers a Chrome Password Alert (Watchword) forced password reset, so this prompt was automatically cancelled.": "在 Web 终端中输入企业密码会触发 Chrome 密码提醒 (Watchword) 强制重置密码，因此该提示已自动取消。",
  "Grant the selected actions on the listed branch names \\u2014 a comma-separated list like main, dev, prod (glob patterns like fix-* allowed), or * for all.": "对所列分支名称授予选定操作权限 — 逗号分隔列表（如 main, dev, prod，允许使用通配符如 fix-*，或 * 表示全部）。",
  "Grant the selected actions on the listed branch names — a comma-separated list like main, dev, prod (glob patterns like fix-* allowed), or * for all.": "授予对所列分支名称的选定操作权限 — 逗号分隔列表（如 main, dev, prod，允许通配符如 fix-*，或 * 表示全部）。",
  "Grant the selected actions on the listed branch names â a comma-separated list like main, dev, prod (glob patterns like fix-* allowed), or * for all.": "对所列分支名称授予选定操作权限 — 逗号分隔列表（如 main, dev, prod，允许使用通配符如 fix-*，或 * 表示全部）。",
  "Missing a repository? Configure on GitHub": "缺少仓库？在 GitHub 上配置",
  "Summarizing call...": "正在汇总通话…",
  "Summarizing call\\u2026": "正在汇总通话…",
  "Summarizing call…": "正在汇总通话…",
  "Waiting for your answer": "等待您的回答",
  "\\u2713 Target set": "✓ 目标已设定",
  "✓ Target set": "✓ 目标已设定",
  "Target set": "目标已设定",
  "Needs Target": "需要设定目标",
  "Optimized for you": "为您量身定制",
  "Helpers": "辅助助手",
  "Help:": "帮助：",
  "Hide advanced": "隐藏高级选项",
  "Clear filter": "清除筛选",
  "text resource": "文本资源",
  "text resources": "文本资源",
  "termination request": "终止请求",
  "necessary rights": "必要权限",
  "troubleshooting guide": "故障排查指南",
  "args exceed 64 KiB or invalid JSON": "参数超过 64 KiB 或 JSON 格式无效",
  "a serial port": "串行端口",
  "a USB device": "USB 设备",
  "Knowledge Work": "知识办公",
  "Simplified interface for research, writing, and everyday tasks.": "用于调研、写作和日常任务的轻量化精简界面。",
  "Software Engineering": "软件工程",
  "Full interface for coding, developer tools, and managing agents.": "集成代码编写、开发者工具以及智能体管理的完整全功能界面。",
  "Welcome back. Where should we pick up?": "欢迎回来，我们要从哪里继续？",
  "Hey there, what should we build today?": "嘿，今天想构建点什么？",
  "Good to see you. What's next?": "很高兴见到你，接下来做什么？",
  "Welcome back": "欢迎回来",
  "Welcome back.": "欢迎回来。",
  "Welcome back!": "欢迎回来！",
  "Good to see you": "很高兴见到你",
  "Good to see you.": "很高兴见到你。",
  "What's next?": "接下来做什么？",
  "Where should we pick up?": "我们要从哪里继续？",
  "Marketplace notice": "市场声明",
  "Send feedback as ": "以...身份发送反馈",
  "Authentication Required": "需要身份验证",
  "Fields": "字段",
  "Log in": "登录",
  "New conversation": "新建对话",
  "Open in tab": "在标签页中打开",
  "Please sign in using the Antigravity sidebar panel to view this page.": "请使用 Antigravity 侧边栏面板登录以查看此页面。",
  "Pull requests": "合并请求 (PR)",
  "Voice Mode": "语音模式",
  "at ref": "于引用",
  "Set up": "设置",
  "Target": "目标",
  "E.g. locations/global/workforcePools...": "例如 locations/global/workforcePools...",
  "1. Accessibility": "1. 辅助功能",
  "2. Screen Recording": "2. 屏幕录制",
  "Couldn't load your SSH hosts": "无法加载您的 SSH 主机",
  "Couldn't search files": "无法搜索文件",
  "Discard comment draft": "丢弃评论草稿",
  "Enter always submits. This adds a second shortcut.": "Enter 键始终用于提交，此项将添加第二个快捷键。",
  "Failed to clone project locally": "在本地克隆项目失败",
  "Failed to unarchive local project": "取消归档本地项目失败",
  "Jump to Next Prompt": "跳转到下一条提示词",
  "Jump to Previous Prompt": "跳转到上一条提示词",
  "Layout": "布局",
  "MCP server error": "MCP 服务器错误",
  "Main Agent": "主智能体",
  "No agent is working right now.": "当前没有正在运行的智能体。",
  "Not signed in": "未登录",
  "Open on another device": "在其他设备上打开",
  "Open on phone": "在手机上打开",
  "Pick up this remote conversation on your phone or in any browser. Scan the QR code or open the link below.": "在手机或任意浏览器中继续此远程对话。请扫描二维码或打开下方链接。",
  "Pin / Unpin Conversation": "置顶 / 取消置顶对话",
  "Remove from Recent": "从最近列表中移除",
  "Resume comment draft": "恢复评论草稿",
  "Resume this agent where it paused": "从暂停处恢复此智能体",
  "SSH Config": "SSH 配置",
  "SSH Host": "SSH 主机",
  "SSH config:": "SSH 配置：",
  "Show Details": "显示详情",
  "Stop this agent": "停止此智能体",
  "Submit Prompt (Alternate to Enter)": "提交提示词（Enter 的备选快捷键）",
  "Switch To": "切换至",
  "Switch to This Computer": "切换至此电脑",
  "The Hub sent an unexpected response.": "Hub 返回了意外响应。",
  "Toggle Word Wrap": "切换自动换行",
  "View MCP servers": "查看 MCP 服务器",
  "unknown error": "未知错误",
  "Run until the specified goal is completely finished.": "持续运行直至指定目标彻底完成。",
  "Compact the conversation now (summarize history to free up the context window).": "立即压缩对话（总结历史记录以释放上下文窗口）。",
  "Run an instruction on a recurring schedule or as a one-time timer.": "按周期性计划或一次性定时器执行指令。",
  "Use this builtin command to create recurring scheduled tasks.": "使用此内置指令创建周期性定时任务。",
  "Invoke a browser agent for web tasks.": "调用浏览器智能体处理网页任务。",
  "Plan carefully before executing a task.": "在执行任务前进行周密规划。",
  "Interview me to align on a plan.": "通过交互式访谈与您对齐方案细节。",
  "Invoke a team of agents to autonomously tackle large projects.": "调用智能体团队自主协作处理大型项目。",
  "Reflect on recent successes or corrections to capture reusable skills or rules.": "总结近期的成功经验或纠正内容，沉淀为可复用的技能或规则。",
  "Invoke the Boost multi-agent orchestrator for complex tasks.": "调用 Boost 多智能体编排器处理复杂任务。",
  "Invoke the deep agent to plan, build, verify complex coding tasks.": "调用深度智能体来规划、构建并验证复杂的编程任务。",
  "Use context about the codebase to give an accurate explanation.": "结合代码库上下文提供准确的解释说明。",
  "Experimental. Deep code review agent for auditing changes, surfacing bugs, and verifying correctness.": "实验性功能。用于审计代码变更、排查 Bug 并验证正确性的深度代码审查智能体。",
  "Experimental. Deep reasoning agent for complex coding and research projects that need planning and rigorous verification.": "实验性功能。面向需要周密规划与严格验证的复杂编程和研究项目的深度推理智能体。",
  "Comprehensive guide and reference for the Antigravity Customization System. Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.": "Antigravity 自定义扩展系统的全面指南与参考。用于说明自定义配置的工作原理、加载优先级、发现机制，并指导创建技能、规则、插件、钩子与 MCP 服务器。",
  "Provides a comprehensive guide, quick reference, and sitemap for Google Antigravity (AGY), including the Antigravity CLI (agy), Antigravity 2.0, Antigravity IDE, Python SDK, slash commands, keybindings, and customizations (skills, rules, MCP, sidecars). Activate this skill when the user asks questions about how to use, configure, or customize Antigravity, AGY, the agy CLI, the Antigravity IDE, or Antigravity 2.0.": "提供 Google Antigravity (AGY) 的全面指南、快速参考与功能导航，涵盖 Antigravity CLI (agy)、Antigravity 2.0、Antigravity IDE、Python SDK、斜杠指令、快捷键及自定义扩展（技能、规则、MCP、Sidecar）。当用户询问如何使用、配置或自定义 Antigravity 时启用此技能。",
  "Interactive guide to design and create a scheduled background automation. Use this skill when the user wants to create an automated or recurring scheduled task (e.g. \"summarize my emails every morning\", \"every Monday send me a to-do list\"). Also triggered by the /automation slash command.": "用于设计与创建后台定时自动化任务的交互式指南。当用户希望创建自动化或周期性定时任务（如“每天早上汇总邮件”、“每周一发送待办清单”）时使用，也可通过 /automation 斜杠指令触发。",
  "How to render rich interactive HTML widgets inline in the chat or as standalone artifacts. Use this skill when you want to show the user diagrams, data visualizations, interactive controls, educational walkthroughs, or any rich visual content beyond plain text and markdown.": "如何在对话内联或独立制品中渲染丰富的交互式 HTML 组件。当需要向用户展示图表、数据可视化、交互式控件、教学演练或超越纯文本与 Markdown 的富媒体可视化内容时使用。",
  "Build, package, and debug MCP Apps for Antigravity: MCP server tools whose results render as interactive UI in the conversation, in the side pane, or full-page from the sidebar. Use when adding a UI to an MCP tool, building or theming the app itself, packaging it as a plugin, or debugging an app that doesn't render or behave as expected.": "为 Antigravity 构建、打包和调试 MCP 应用：将 MCP 服务器工具的结果渲染为对话内、侧边栏或全屏交互式界面。用于为 MCP 工具添加 UI、构建或定制主题、打包插件或调试渲染异常。",
  "Migrates the user's MCP servers, skills, slash commands, subagents, and instruction files from other coding agents (Claude Code, Codex, Cursor, Gemini CLI) into one new Antigravity plugin. Use when the user wants to bring over, import, or migrate their setup or config from another agent or tool. Don't use for installing Marketplace plugins or authoring a new plugin from scratch (use the plugin skill).": "将用户的 MCP 服务器、技能、斜杠指令、子智能体及指令文件从其他编程助手（Claude Code、Codex、Cursor、Gemini CLI）迁移至一个新的 Antigravity 插件。当用户希望导入或迁移其他工具的配置时使用（安装市场插件或从零编写插件请使用 plugin 技能）。",
  "Automatically migrate legacy workflows to modern skills across global and workspace configurations. Scans for existing workflows, creates target SKILL.md files, and safely archives old workflow files.": "自动将全局与工作区配置中的旧版工作流迁移至新版技能。自动扫描现有工作流，生成对应的 SKILL.md 文件并安全归档旧工作流文件。",
  "(Preview & Quota Heavy) Run a swarm: several agents working in parallel on one task, each in its own conversation, collaborating through a shared message board. Use when the work splits into pieces that can be done at the same time, or when a second pair of eyes should check the first pair's work.": "（预览版 · 额度消耗较高）运行蜂群协作：多个智能体在各自独立的对话中并行处理同一任务，并通过共享消息面板协同工作。适用于可并行拆分的任务或需要互相复核审查的场景。",
  "Guidelines for interacting with GitHub and request permissions from the user when commands fail due to restrictions in the agent environment.": "与 GitHub 交互的操作规范，以及当命令因智能体环境权限受限而失败时向用户请求授权的指南。",
  "How to manage and create plugins — namespaced bundles of skills, agents, rules, MCP servers and hooks that install, enable and disable as a single unit. Use this skill when the user wants to enable, disable, install or uninstall a plugin, when they want to create a new plugin, or when a new customization should be packaged into a plugin rather than left loose. Also triggered by the /plugin slash command. Don't use for the underlying customization system itself — discovery roots, loading priority, or authoring a standalone skill, agent, rule, hook or MCP server outside a plugin; see the customizations guide skill for those.": "如何管理与创建插件——将技能、智能体、规则、MCP 服务器与钩子打包为带命名空间的统一单元，支持一键安装、启用与禁用。当用户需要管理插件或将配置打包为插件时使用，也可通过 /plugin 斜杠指令触发。",
  "How to write and run a dynamic workflow script with the `run_workflow` tool: a Python script that orchestrates many agents with `agent`, `parallel`, `pipeline`, and `phase`. Use when a task splits into many independent or staged pieces of agent work (fan out over files, modules, bugs, or review angles, then aggregate), or when the user asks for a workflow. Don't use for a single delegated task (use a subagent) or for legacy workflow files (see migrate-workflows).": "如何使用 `run_workflow` 工具编写并运行动态工作流脚本：通过 `agent`、`parallel`、`pipeline` 与 `phase` 编排多智能体的 Python 脚本。适用于可拆分为多个独立或阶段性子任务的场景（单个子任务请使用子智能体）。",
  "ONLY for the native-swarm worker whose brief says it is the monitor. On a timer, it checks whether the whole swarm has stalled and calls on the one member who can unstick it. Coordinators and other workers: do not load this.": "仅限任务简报中指定为监控者（Monitor）的原生蜂群成员使用。定时检查整个蜂群是否停滞并唤醒可解除阻塞的成员。协调者及其他成员请勿加载。",
  "ONLY for the native-swarm worker whose brief says it is the narrator. It watches the board and keeps the facts behind the user's Overview (view.json) current. Coordinators and other workers: do not load this.": "仅限任务简报中指定为记录员（Narrator）的原生蜂群成员使用。持续关注消息面板并实时更新用户概览（view.json）中的事实状态。协调者及其他成员请勿加载。",
  "Discover UI plugin panels relevant to the current task and surface a one-click pill in chat to open (toggle) them in the side pane. Use when a running UI plugin's panel would help with what the user is doing, or right after the user enables a new UI plugin pane and a shortcut to open it is handy.": "发现与当前任务相关的 UI 插件面板，并在对话中提供一键切换胶囊按钮以便在侧边栏打开。当运行中的 UI 插件面板有助于当前操作，或用户刚启用新 UI 插件面板时使用。",

  // === v2.35.1 Builtin Skills ===
  "Manage local Antigravity conversations programmatically over HTTP+JSON: create a new conversation (with an optional initial prompt), list conversations, read conversation metadata and run state, rename, archive, pin, star, tag, or group conversations, and delete conversations. Use when the user asks to list, rename, pin, star, archive, delete, or start conversations, including the current one, or when a script, plugin, or automation needs to manage conversations outside of subagent tool calls.": "通过 HTTP+JSON 以编程方式管理本地 Antigravity 对话：创建新对话（可附带初始提示词）、列出对话、读取对话元数据和运行状态，以及重命名、归档、置顶、星标、加标签、分组或删除对话。当用户要求管理对话或自动化脚本需在子智能体工具调用之外管理对话时使用。",
  "ONLY for the coordinator of an active /swarm session. What the coordinator writes so the Swarm UI's Overview can show the swarm's goal, its groups of work and a screenshot timeline; load it before you brief and add the first workers. Outside /swarm, do not load this.": "仅限处于活跃 /swarm 会话中的协调者（Coordinator）使用。用于撰写蜂群 UI 概览所需展示的目标、工作分组与截图时间线；请在分派并添加首批成员前加载此技能。非 /swarm 会话请勿加载。",

  // === v2.35.1 Settings & General UI ===
  "Enable browser agent": "启用浏览器智能体",
  "Let the agent open URLs, read web pages, and interact with browser content. This gives the agent access to important (and often critical) knowledge and methods of validation, but any browser integration does increase exposure to external malicious parties for security exploits.": "允许智能体打开 URL、读取网页并与浏览器内容交互。这能让智能体获取重要知识并验证结果，但任何浏览器集成都会增加暴露于外部恶意安全风险的概率。",
  "Git-on-Borg repository used when creating a new Cog workspace from your initial prompt (e.g., chromium/chromium/src or android/platform/superproject).": "根据初始提示词创建新 Cog 工作区时使用的 Git-on-Borg 仓库（例如 chromium/chromium/src 或 android/platform/superproject）。",
  "e.g., chromium/chromium/src": "例如 chromium/chromium/src",

  // === v2.35.1 Orchestrator & Model Selection ===
  "Orchestrator": "编排器 (Orchestrator)",
  "Orchestrator Model": "编排器模型",
  "Orchestrator Settings": "编排器设置",
  "Orchestrator model selection": "编排器模型选择",
  "Executor Model": "执行器模型",
  "The Orchestrator's own planner": "编排器自带规划器",
  "Default (Gemini Pro)": "默认 (Gemini Pro)",
  "Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.": "选择编排器使用的模型。以更强、更智能的编排器模型搭配更快、更低成本的执行器模型，可用更少的 Token 获得高质量输出。",
  "Default uses server-managed routing and Orchestrator quota. Custom pins specific models for orchestration and execution.": "“默认”模式使用服务端托管路由和编排器配额；“自定义”模式可为编排与执行分别固定特定模型。",
  "Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu.": "负责规划工作、制定设计决策并审查结果，建议选择顶级模型。您也可以在模型菜单的“编排器”一行中为单个对话单独指定。",
  "Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.": "负责执行计划：搜索、编辑、构建与测试，建议选择更快、更低成本的模型。",
  "Thinking effort": "思考深度",
  "Controls how much time and quota the model spends reasoning before responding. Higher effort improves accuracy on hard problems, at the cost of slower responses and higher quota use.": "控制模型在回复前投入推理的时间与配额。更高的思考深度可提升难题准确率，但会增加响应耗时和配额消耗。",
  "Model cannot be changed while the agent is running": "智能体运行期间无法更改模型",

  // === v2.35.1 Inbox, Sidebar, Split & Conversation Controls ===
  "Inbox": "收件箱",
  "Inbox Mode": "收件箱模式",
  "Working Section": "运行中分组",
  "Keep running conversations in a separate Working section instead of in the Inbox.": "将正在运行的对话保留在独立的“运行中”分组，而非留在收件箱中。",
  "Auto-Resolve": "自动解决",
  "Move idle Inbox conversations to Resolved automatically after the selected time.": "在选定时间后自动将空闲的收件箱对话移至“已解决”。",
  "3 days": "3 天",
  "7 days": "7 天",
  "14 days": "14 天",
  "21 days": "21 天",
  "Any time": "任意时间",
  "Never": "从不",
  "Resolved": "已解决",
  "Resolve": "解决",
  "Resolve conversation": "设为已解决",
  "Conversation resolved": "对话已设为已解决",
  "Moved to Resolved.": "已移至“已解决”。",
  "Return to Inbox": "返回收件箱",
  "Returned conversation to Inbox": "已将对话移回收件箱",
  "Resolve conflicts first": "请先解决冲突",
  "Pinned": "已置顶",
  "Automatically pin conversations when you send a message. Unpin as needed to keep your Pinned list focused.": "发送消息时自动置顶对话。可按需取消置顶以保持置顶列表精简。",
  "Unread": "未读",
  "All caught up": "已全部处理",
  "Manual Order": "手动排序",
  "Last Activity": "最近活动",
  "Locked while grouped by Status": "按状态分组时已锁定",
  "Filters": "筛选",
  "Customize Sidebar": "自定义侧边栏",
  "View archived in the sidebar (![tune](icon://tune) Customize Sidebar).": "可在侧边栏中查看已归档项目（![tune](icon://tune) 自定义侧边栏）。",
  "View archived in the sidebar (Customize Sidebar).": "可在侧边栏中查看已归档项目（自定义侧边栏）。",
  "No archived conversations": "暂无已归档对话",
  "No matching conversations": "无匹配的对话",
  "Continue as a New Conversation": "作为新对话继续",
  "Continue as a new conversation": "作为新对话继续",
  "Continue in Current Workspace": "在当前工作区继续",
  "Continue in New Workspace": "在新工作区继续",
  "Continue in Shared Workspace": "在共享工作区继续",
  "Move": "移动",
  "Move Conversation": "移动对话",
  "Move Up": "上移",
  "Move Down": "下移",
  "Active Skills": "已启用技能",
  "Unsent draft": "未发送草稿",
  "Edits the conversation title": "编辑对话标题",
  "Loaded older messages": "已加载较早消息",
  "Loading messages": "正在加载消息",
  "Loading newer messages": "正在加载较新消息",
  "Searching older messages": "正在搜索较早消息",
  "Couldn't load older messages. Try again.": "无法加载较早消息，请重试。",
  "Select Sidebar Item 1": "选择侧边栏第 1 项",
  "Select Sidebar Item 2": "选择侧边栏第 2 项",
  "Select Sidebar Item 3": "选择侧边栏第 3 项",
  "Select Sidebar Item 4": "选择侧边栏第 4 项",
  "Select Sidebar Item 5": "选择侧边栏第 5 项",
  "Select Sidebar Item 6": "选择侧边栏第 6 项",
  "Select Sidebar Item 7": "选择侧边栏第 7 项",
  "Select Sidebar Item 8": "选择侧边栏第 8 项",
  "Select Sidebar Item 9": "选择侧边栏第 9 项",

  // === v2.35.1 Composer, Shortcuts, Queued Messages & Subagents ===
  "Input Box": "输入框",
  "Send message": "发送消息",
  "Choose which key sends a message in the chat composer.": "选择在对话输入框中用于发送消息的快捷键。",
  "Cmd+Enter": "Cmd+Enter",
  "Ctrl+Enter": "Ctrl+Enter",
  "CmdOrCtrl+Enter": "Cmd/Ctrl+Enter",
  "Cmd+click to open": "Cmd+点击打开",
  "Ctrl+click to open": "Ctrl+点击打开",
  "Press Cmd+Enter to send, Enter for a new line.": "按 Cmd+Enter 发送，Enter 换行。",
  "Press Ctrl+Enter to send, Enter for a new line.": "按 Ctrl+Enter 发送，Enter 换行。",
  "Press Enter to send, Shift+Enter for a new line.": "按 Enter 发送，Shift+Enter 换行。",
  "Keybinding Scheme": "快捷键方案",
  "Antigravity (AGY) Style": "Antigravity (AGY) 风格",
  "VS Code Default": "VS Code 默认",
  "VS Code": "VS Code",
  "VS Code keyboard shortcuts": "VS Code 键盘快捷键",
  "Choose between non-colliding VS Code defaults or standalone Antigravity chords.": "在无冲突的 VS Code 默认快捷键或独立 Antigravity 组合键之间选择。",
  "Customize Shortcuts": "自定义快捷键",
  "Manage your keybinding scheme and customize shortcuts in VS Code.": "在 VS Code 中管理快捷键方案并自定义快捷键。",
  "All active Antigravity shortcuts and user keybinding overrides are managed directly by VS Code.": "所有生效中的 Antigravity 快捷键与用户自定义键位覆盖均由 VS Code 直接管理。",
  "Inspect live bindings or record custom key chords filtered to": "查看实时键位绑定或录制筛选后的自定义快捷键：",
  "Ctrl+L Focus Input, Ctrl+Shift+L New Conversation, Ctrl+Shift+A Picker, Ctrl+Shift+, Settings": "Ctrl+L 聚焦输入框，Ctrl+Shift+L 新建对话，Ctrl+Shift+A 选择器，Ctrl+Shift+, 设置",
  "Message queued.": "消息已加入队列。",
  "Messages now send immediately. Configure in": "消息现已改为立即发送。可前往此处配置：",
  "Failed to send queued message": "发送排队消息失败",
  "Sends after agent finishes working.": "将在智能体完成当前工作后发送。",
  "Agent finished. Queued messages send after background work finishes.": "智能体已完成。排队消息将在后台任务结束后发送。",
  "Instead of queueing, try asking the agent to do something after the current task.": "除了排队发送，您也可以尝试要求智能体在当前任务完成后再执行操作。",
  "Interrupt Agent": "中断智能体",
  "Waiting for subagent": "正在等待子智能体",
  "1 background task": "1 个后台任务",
  "1 subagent": "1 个子智能体",
  "background work": "后台任务",
  "This subagent was killed and can no longer be messaged.": "此子智能体已被终止，无法再向其发送消息。",
  "Messaging subagents isn't supported in remote conversations yet.": "远程对话暂不支持向子智能体发送消息。",
  "Needs Input": "等待输入",
  "Stalled": "已停滞",
  "No agents": "暂无智能体",
  "Side Question Selection": "附加问题选区",
  "Insert into main conversation": "插入主对话",
  "Unarchive the main conversation to insert": "请先取消归档主对话再插入",
  "The main conversation's input isn't available right now.": "主对话的输入框当前不可用。",
  "This side question isn't available in this conversation.": "此对话中不支持该附加问题。",
  "Type your own answer": "输入您的自定义回答",
  "Answered": "已回答",
  "Answered in chat": "已在对话中回答",
  "Reply": "回复",
  "Response actions": "回复操作",
  "Switch to RTL text direction": "切换为从右向左文本方向",
  "Switch to default text direction": "切换为默认文本方向",
  "Text Selection": "文本选择",
  "Describe your changes": "描述您的更改",
  "Describe your changes, or leave empty to auto-generate": "描述您的更改，或留空以自动生成",
  "Commit message cannot be empty": "提交说明不能为空",
  "Terminal window": "终端窗口",
  "Terminal: Select All": "终端：全选",

  // === v2.35.1 Built-in Browser, Cookies, Viewers & Screenshots ===
  "Browsing data": "浏览数据",
  "Clear Browsing Data?": "清除浏览数据？",
  "Clear history, cookies and site data from the built-in browser, or manage cookies for each site.": "清除内置浏览器的历史记录、Cookie 和站点数据，或按站点管理 Cookie。",
  "Choose what to clear from the built-in browser. It can't be undone.": "选择要从内置浏览器中清除的数据，此操作无法撤销。",
  "An agent is using the built-in browser. Clearing its data signs the agent out of sites and may interrupt its task.": "有智能体正在使用内置浏览器。清除其数据会退出智能体在各网站的登录状态，并可能中断任务。",
  "Cookies and other site data": "Cookie 及其他站点数据",
  "Cookies, site storage and cache. Signs you out of all sites in the built-in browser and reloads its open tabs.": "包含 Cookie、站点存储与缓存。将退出内置浏览器中所有网站的登录状态并重新加载已打开的标签页。",
  "Cookies by Site": "按站点管理 Cookie",
  "Sites with cookies": "包含 Cookie 的站点",
  "No sites have cookies in the built-in browser.": "内置浏览器中没有包含 Cookie 的站点。",
  "Search sites": "搜索站点",
  "Search sites...": "搜索站点...",
  "Visited URLs and autocomplete suggestions.": "访问过的 URL 与自动补全建议。",
  "Cleared built-in browser data": "已清除内置浏览器数据",
  "Cleared built-in browser history": "已清除内置浏览器历史记录",
  "Couldn't clear browsing data. Try again.": "无法清除浏览数据，请重试。",
  "Couldn't load cookies.": "无法加载 Cookie。",
  "Couldn't delete cookies for": "无法删除以下站点的 Cookie：",
  "Browser screenshot": "浏览器截图",
  "Open browser screenshot": "打开浏览器截图",
  "Open with": "打开方式",
  "System default app": "系统默认应用",
  "HTML viewer": "HTML 查看器",
  "Image viewer": "图片查看器",
  "PDF viewer": "PDF 查看器",
  "Text viewer": "文本查看器",
  "Notebook viewer": "Notebook 查看器",
  "Audio player": "音频播放器",
  "Video player": "视频播放器",
  "Subtitle": "字幕",
  "Live preview unavailable": "实时预览不可用",
  "Direct network access is blocked in sandbox preview": "沙盒预览中已阻止直接网络访问",
  "Synchronous XMLHttpRequest is blocked in sandbox preview": "沙盒预览中已阻止同步 XMLHttpRequest",
  "File exceeds the 200MB display limit, so it can't be opened or downloaded here.": "文件超过 200MB 显示限制，无法在此处打开或下载。",
  "Yes, allow": "是，允许",
  "Yes, always allow": "是，始终允许",
  "Yes, allow downloads from": "是，允许来自以下来源的下载：",
  "Yes, always allow downloads from": "是，始终允许来自以下来源的下载：",
  "Yes, allow for this conversation": "是，在此对话中允许",
  "Yes, allow for this task": "是，在此任务中允许",
  "Yes, allow this download": "是，允许此次下载",
  "Yes, allow this time": "是，仅此次允许",
  "in this conversation": "（在此对话中）",
  "for this run": "（仅本次运行）",
  "in Browser": "（在浏览器中）",
  "~/Downloads": "~/Downloads",
  "Remote Debugging Required": "需要启用远程调试",
  "Browser tools run on the SSH host this window is connected to, and Chrome there isn't accepting remote debugging. Complete these steps on the SSH host, not on this computer:": "浏览器工具运行在此窗口连接的 SSH 主机上，但该主机上的 Chrome 未启用远程调试。请在 SSH 主机（而非本机）上完成以下步骤：",

  // === v2.35.1 Voice, Microphone & Languages ===
  "Dictation languages": "听写语言",
  "Dictation language options": "听写语言选项",
  "Available dictation languages": "可用听写语言",
  "Selected dictation languages": "已选听写语言",
  "Auto-detect (browser defaults)": "自动检测（浏览器默认）",
  "Constrain voice dictation to selected languages in priority order. Leave empty to auto-detect.": "按优先级顺序将语音听写限制为所选语言；留空则自动检测。",
  "Toggle language list": "展开/收起语言列表",
  "Voice dictation unavailable": "语音听写不可用",
  "Stop transcription": "停止转录",
  "Streaming audio feature is not available": "流式音频功能不可用",
  "Audio streaming transcription not available": "音频流式转录不可用",
  "Speech recognition service is failing, and the current model doesn't support direct audio file input.": "语音识别服务异常，且当前模型不支持直接音频文件输入。",
  "Microphone problem": "麦克风异常",
  "Microphone silent": "麦克风无声音",
  "Check that the microphone is unmuted and the right input device is selected.": "请检查麦克风是否已取消静音，并确认已选择正确的输入设备。",
  "No microphone was found on this machine. Connect or enable an input device and try again.": "未在此设备上检测到麦克风。请连接或启用输入设备后重试。",
  "Microphone access is blocked by your operating system. Grant microphone permission in System Settings and try again.": "操作系统已阻止访问麦克风。请在系统设置中授予麦克风权限后重试。",
  "Microphone is already in use by another recording session.": "麦克风正被其他录音会话占用。",
  "Microphone capture ended unexpectedly.": "麦克风采集意外中断。",
  "Microphone capture failed.": "麦克风采集失败。",
  "Microphone capture is not supported in this environment.": "当前环境不支持麦克风采集。",
  "Failed to connect to host microphone server": "连接宿主机麦克风服务失败",
  "Host microphone server is unavailable": "宿主机麦克风服务不可用",
  "Host microphone startup aborted": "宿主机麦克风启动已中止",
  "Host microphone WebSocket closed before capture started": "采集开始前宿主机麦克风 WebSocket 已关闭",
  "Timed out waiting for host microphone server ready": "等待宿主机麦克风服务就绪超时",
  "Stream closed before session was ready": "流在会话就绪前已关闭",
  "ELMO Composite": "ELMO Composite",
  "Run Jetski Live on the ELMO composite voice actor.": "在 ELMO 合成语音角色上运行 Jetski Live。",
  "Chinese (Mandarin)": "中文（普通话）",
  "Cantonese": "粤语",
  "English": "英语",
  "Japanese": "日语",
  "Korean": "韩语",
  "French": "法语",
  "German": "德语",
  "Spanish": "西班牙语",
  "Portuguese": "葡萄牙语",
  "Italian": "意大利语",
  "Russian": "俄语",
  "Dutch": "荷兰语",
  "Polish": "波兰语",
  "Turkish": "土耳其语",
  "Vietnamese": "越南语",
  "Indonesian": "印度尼西亚语",
  "Hindi": "印地语",
  "Czech": "捷克语",
  "Danish": "丹麦语",
  "Finnish": "芬兰语",
  "Norwegian": "挪威语",
  "Romanian": "罗马尼亚语",
  "Swedish": "瑞典语",
  "Ukrainian": "乌克兰语",

  // === v2.35.1 Plugins, Bundles, Marketplace & Permissions ===
  "UI Plugins": "UI 插件",
  "UI plugins": "UI 插件",
  "Show Plugins": "显示插件",
  "Show or Hide Plugins": "显示或隐藏插件",
  "Plugins Options": "插件选项",
  "Start Plugin": "启动插件",
  "Plugin disabled": "插件已禁用",
  "Plugin permissions": "插件权限",
  "Manage permissions": "管理权限",
  "Filter plugins": "筛选插件",
  "Build With Google plugins": "Build With Google 插件",
  "This plugin is currently stopped. Events and stdout streams will appear here once started.": "此插件当前已停止。启动后，事件与标准输出流将显示在此处。",
  "Add bundle": "添加扩展包",
  "Remove bundle": "移除扩展包",
  "Review bundle before adding": "添加前请先审查扩展包",
  "Review contents": "查看内容",
  "Loading bundles...": "正在加载扩展包...",
  "No bundles available.": "暂无可用扩展包。",
  "Curated sets of plugins for common workflows and roles.": "面向常见工作流与角色的精选插件合集。",
  "Failed to add bundle.": "添加扩展包失败。",
  "Failed to add bundle. Please try again.": "添加扩展包失败，请重试。",
  "Failed to load marketplace bundles. Please try again.": "加载插件市场扩展包失败，请重试。",
  "Failed to update the bundle. Please try again.": "更新扩展包失败，请重试。",
  "Disabling or removing this bundle doesn't affect it.": "禁用或移除此扩展包不会影响该插件。",
  "Removed from the marketplace. Stays installed until you uninstall it.": "已从插件市场下架，但在您卸载前仍会保持安装。",
  "Included with plugin": "随插件附带",
  "Installed separately": "单独安装",
  "from a plugin": "来自插件",
  "Changes plugins can make without asking.": "插件无需询问即可执行的操作。",
  "Nothing is always allowed. You'll be asked before this plugin makes changes.": "当前无始终允许的操作。插件执行更改前将会询问您。",
  "These come with the plugin and can't be revoked.": "这些权限随插件自带，无法撤销。",
  "Revoke all": "全部撤销",
  "Permission": "权限",
  "Permission decision": "权限决策",
  "Permissions cannot be changed while the agent is running": "智能体运行期间无法修改权限",
  "Allowed by you": "已由您允许",
  "Allowed in this conversation": "已在此对话中允许",
  "Always allowed": "始终允许",
  "Always allowed in this project": "在此项目中始终允许",
  "Credentials are only sent to the domains listed.": "凭据仅会发送到所列域名。",
  "Credentials stay on this machine and are only sent to the domains listed.": "凭据将保留在本机，且仅发送到所列域名。",
  "Other credentials stay on this machine.": "其他凭据将保留在本机。",
  "No sign-in required. This app is ready to use.": "无需登录，此应用已可直接使用。",
  "Reconnect account": "重新连接账号",
  "Disconnect account": "断开账号连接",
  "Error starting sign-in: this host can't start it": "启动登录失败：此主机无法发起登录",
  "Failed to load your customizations. Please try again.": "加载您的自定义扩展失败，请重试。",
  "No MCP servers available.": "暂无可用 MCP 服务器。",
  "Sidecar disabled": "Sidecar 已禁用",

  // === v2.35.1 Remote Agents, SSH, Automations, Misc UI ===
  "Clone from Remote": "从远程克隆",
  "Clone from This Computer": "从此电脑克隆",
  "Cloud Conversation": "云端对话",
  "Cloud conversation": "云端对话",
  "Create Agent": "创建智能体",
  "New Agent": "新建智能体",
  "New agent": "新建智能体",
  "Agent goal": "智能体目标",
  "Agent name": "智能体名称",
  "What should this agent accomplish?": "此智能体需要完成什么任务？",
  "Personal agent running as you": "以您本人身份运行的个人智能体",
  "Shared agent for your team": "面向您团队的共享智能体",
  "Runs on this machine": "在本机运行",
  "For Me": "仅自己",
  "For My Team": "面向团队",
  "Couldn't create the agent. Try again.": "无法创建智能体，请重试。",
  "Failed to list custom agents": "列出自定义智能体失败",
  "Show Automations": "显示自动化任务",
  "New automation": "新建自动化任务",
  "Create automation": "创建自动化任务",
  "Failed to create automation.": "创建自动化任务失败。",
  "Matches this automation's active identity.": "与该自动化任务当前启用的身份匹配。",
  "automation and can only be deleted by deleting that automation.": "自动化任务管理，只能通过删除该自动化任务来移除。",
  "hourly, daily, or weekly schedule": "每小时、每日或每周计划",
  "valid schedule": "有效计划",
  "unique name": "唯一名称",
  "text cannot be empty": "文本不能为空",
  "Search by name or username": "按名称或用户名搜索",
  "Search identities": "搜索身份",
  "No matching identities": "无匹配的身份",
  "Declared by": "声明来源",
  "Initialized with": "初始化自",
  "Self-watch target presets": "自监控目标预设",
  "Setup script": "初始化脚本",
  "Set up my environment": "配置我的环境",
  "Command setup script": "命令初始化脚本",
  "Provisioning": "正在配置环境",
  "Not running": "未运行",
  "Not started": "未启动",
  "No longer active": "已不再活跃",
  "No longer available": "已不再可用",
  "Name unavailable": "名称不可用",
  "Create a project on a machine you reach over SSH. It opens in that host's own window.": "在可通过 SSH 访问的机器上创建项目，它将在该主机的独立窗口中打开。",
  "Waiting for approval to grant administrator access": "等待授予管理员访问权限的审批",
  "Toggle Virtual Machine": "切换虚拟机",
  "Coordinators Options": "协调器选项",
  "Coordinator": "协调器",
  "Retrying the coordinator start failed.": "重试启动协调器失败。",
  "Writing the coordinator row failed.": "写入协调器记录失败。",
  "Application Menu": "应用菜单",
  "Managed by application menu": "由应用菜单管理",
  "reserved for sidebar switching": "保留用于侧边栏切换",
  "Title": "标题",
  "Kind": "类型",
  "Value": "值",
  "Category": "分类",
  "Active": "活跃",
  "Chosen": "已选",
  "Self": "自身",
  "None": "无",
  "Unnamed": "未命名",
  "Always open": "始终打开",
  "In chat": "在对话中",
  "Computer": "计算机",
  "Command prompt": "命令提示符",
  "Checks": "检查项",
  "Commits": "提交记录",
  "Yes, and always allow '": "是，且始终允许 '",
  "Yes, save rule for '": "是，保存规则：'",
  "Applied": "已应用",
  "Add anyway": "仍然添加",
  "Add target": "添加目标",
  "Ignore": "忽略",
  "Any resource": "任意资源",
  "Repo": "代码库",
  "Directory not shown": "目录未显示",
  "This Conversation": "此对话",
  "Your plan": "您的套餐",
  "Third-party": "第三方",
  "Access restricted": "访问受限",
  "Missing required field": "缺少必填字段",
  "Reset to auto": "重置为自动",
  "Mouse button released": "已释放鼠标按键",
  "Telemetry is turned off for your account.": "您的账号已关闭遥测。",
  "This setting is turned off for your account.": "您的账号已关闭此设置。",
  "Automated safeguards help to protect your conversations from insecure or unsafe content. That being said, users should be aware of potential agentic risks, including data exfiltration.": "自动化安全防护有助于保护您的对话免受不安全内容影响。尽管如此，用户仍应注意潜在的智能体风险（包括数据外泄）。",
  "Web (desktop, remote agents)": "Web（桌面端、远程智能体）",
  "Web (desktop, remote agents, PWA)": "Web（桌面端、远程智能体、PWA）",
  "Web (mobile, remote agents)": "Web（移动端、远程智能体）",
  "Web (mobile, remote agents, PWA)": "Web（移动端、远程智能体、PWA）",
  "Appears larger on mobile": "在移动端显示更大",
  "In System Settings, turn on": "在系统设置中，打开",
  "In System Settings, click": "在系统设置中，点击",
  "Already on? Select": "已经开启？请选择",
  ", then turn it on.": "，然后将其打开。",
  ", choose": "，选择",
  ", click": "，点击",
  ", then": "，然后",
  "drag it back in from the small window.": "从悬浮小窗拖回列表中。",
  ". If it isn't in the list, drag it in from the small window next to System Settings.": "。如果列表中没有，请从“系统设置”旁的小窗口将其拖入。",
  "the app": "该应用",
  "Most popular first": "按热度优先",
  "Most popular matches first": "按匹配热度优先",
  "can now": "现在可以",
  "says.": "输出的内容。",
  "waiting": "等待中",
  "not installed": "未安装",
  "available run location": "可用运行位置",
  "(opens in a new tab)": "(在新标签页中打开)",
  "(opens in external browser)": "(在外部浏览器中打开)",
  "(required)": "(必填)",
  "Side question (conversation": "附加问题（会话",
  "WSL:": "WSL：",
  "Breadcrumb": "面包屑导航",
  "Code": "代码",
  "Sparkles": "星光",
  "Wrench": "扳手",
  "Shield": "盾牌",
  "Speedometer": "速度计",
  "Gauge": "仪表盘",
  "Eye": "眼睛",
  "Flask": "烧瓶",
  "Radar": "雷达",
  "Robot": "机器人",
  "Bot": "机器人",
  "Tree": "树形",
  "Sliders": "滑块"
};

  // 2. Build Lowercase Lookup Map for Case-Insensitive Fallback
  const DICT_LOWER = Object.create(null);
  for (const key in DICT) {
    if (Object.prototype.hasOwnProperty.call(DICT, key)) {
      DICT_LOWER[key.toLowerCase()] = DICT[key];
    }
  }

  // 3. Helper to format relative and countdown time strings
  function translateTimePhrases(str) {
    if (!str || typeof str !== 'string') return str;
    return str
      .replace(/([0-9]+)\s*days?,?\s*([0-9]+)\s*hours?/gi, '$1 天 $2 小时')
      .replace(/([0-9]+)\s*hours?,?\s*([0-9]+)\s*minutes?/gi, '$1 小时 $2 分钟')
      .replace(/([0-9]+)\s*minutes?,?\s*([0-9]+)\s*seconds?/gi, '$1 分钟 $2 秒')
      .replace(/([0-9]+)\s*days?/gi, '$1 天')
      .replace(/([0-9]+)\s*hours?/gi, '$1 小时')
      .replace(/([0-9]+)\s*minutes?/gi, '$1 分钟')
      .replace(/([0-9]+)\s*seconds?/gi, '$1 秒');
  }

  // Helper for short duration strings like "6d 23h", "5d 3h", "3h 18m", "<1m"
  function translateShortDuration(str) {
    if (!str || typeof str !== 'string') return str;
    const trimmed = str.trim();
    if (trimmed === '<1m') return '1 分钟内';
    return trimmed
      .replace(/([0-9]+)\s*d\s*([0-9]+)\s*h/gi, '$1 天 $2 小时')
      .replace(/([0-9]+)\s*h\s*([0-9]+)\s*m/gi, '$1 小时 $2 分钟')
      .replace(/([0-9]+)\s*m\s*([0-9]+)\s*s/gi, '$1 分钟 $2 秒')
      .replace(/([0-9]+)\s*d/gi, '$1 天')
      .replace(/([0-9]+)\s*h/gi, '$1 小时')
      .replace(/([0-9]+)\s*m/gi, '$1 分钟')
      .replace(/([0-9]+)\s*s/gi, '$1 秒');
  }

  // Helper for limit names (e.g. "5-hour", "weekly", "daily")
  function formatLimitName(str) {
    if (!str || typeof str !== 'string') return str;
    const clean = str.trim().toLowerCase();
    if (clean === '5-hour' || clean === '5 hour' || clean === 'five hour' || clean === 'five-hour') return '5 小时';
    if (clean === 'weekly' || clean === 'week') return '每周';
    if (clean === 'daily' || clean === 'day') return '每日';
    if (clean === 'monthly' || clean === 'month') return '每月';
    return str.trim();
  }

  // 4. High-Precision Regular Expression Patterns
  const PATTERNS = [
    // Dynamic Model Quota Limits (e.g. "Gemini 4 Argon Weekly Limit", "Claude Sonnet 5.5 Weekly Limit")
    {
      regex: /^(.+?)\s+Weekly Limit(?:\s+Remaining)?$/i,
      replacer: function(_, model) {
        return model + ' 每周额度';
      }
    },
    {
      regex: /^(.+?)\s+(?:5-Hour|Five Hour)\s+Limit(?:\s+Remaining)?$/i,
      replacer: function(_, model) {
        return model + ' 5小时滚动额度';
      }
    },
    {
      regex: /^(.+?)\s+Daily Limit(?:\s+Remaining)?$/i,
      replacer: function(_, model) {
        return model + ' 每日额度';
      }
    },
    {
      regex: /^(.+?)\s+Monthly Limit(?:\s+Remaining)?$/i,
      replacer: function(_, model) {
        return model + ' 每月额度';
      }
    },

    // Reset countdowns in quota badge (e.g. "Resets in 6d 23h", "Resets in <1m")
    {
      regex: /^Resets?\s+in\s*(.+)$/i,
      replacer: function(_, dur) {
        return '将在 ' + translateShortDuration(dur) + ' 后重置';
      }
    },
    {
      regex: /^Refreshes?\s+in\s*(.+)$/i,
      replacer: function(_, dur) {
        return '将在 ' + translateShortDuration(dur) + ' 后刷新';
      }
    },

    // Shared with
    {
      regex: /^Shared with:\s*(.+)$/i,
      replacer: function(_, target) {
        return '共享对象：' + target;
      }
    },

    // Model removal notices
    {
      regex: /^(.+?)\s+will be removed from Antigravity on\s*(.+?)\.?$/i,
      replacer: function(_, model, dateStr) {
        const cnDate = dateStr
          .replace(/January\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 1 月 $1 日')
          .replace(/February\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 2 月 $1 日')
          .replace(/March\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 3 月 $1 日')
          .replace(/April\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 4 月 $1 日')
          .replace(/May\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 5 月 $1 日')
          .replace(/June\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 6 月 $1 日')
          .replace(/July\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 7 月 $1 日')
          .replace(/August\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 8 月 $1 日')
          .replace(/September\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 9 月 $1 日')
          .replace(/October\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 10 月 $1 日')
          .replace(/November\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 11 月 $1 日')
          .replace(/December\s+([0-9]+),?\s*([0-9]+)/i, '$2 年 12 月 $1 日');
        return model + ' 将于 ' + cnDate + ' 从 AntiGravity 中下线。';
      }
    },

    // Model selection trigger
    {
      regex: /^Select model, current:\s*(.+)$/i,
      replacer: function(_, cur) {
        return '选择模型，当前：' + cur;
      }
    },
    {
      regex: /^Select model with\s*(.+)$/i,
      replacer: function(_, key) {
        return '使用快捷键 ' + key + ' 选择模型';
      }
    },

    // Dynamic Quota Strings
    // Percentage remaining (e.g. "66% left", "100% left", "49% left")
    {
      regex: /^([0-9]+(?:\.[0-9]+)?)\s*%\s*left$/i,
      replacer: function(_, pct) {
        return '剩余 ' + pct + '%';
      }
    },
    {
      regex: /^([0-9]+(?:\.[0-9]+)?)\s*%\s*remaining$/i,
      replacer: function(_, pct) {
        return '剩余 ' + pct + '%';
      }
    },

    // Models within this group (Image 3 tooltip)
    {
      regex: /^Models within this group:\s*(.+)$/i,
      replacer: function(_, models) {
        return '此分组包含的模型：' + models.trim();
      }
    },
    {
      regex: /^Models in this group:\s*(.+)$/i,
      replacer: function(_, models) {
        return '此分组包含的模型：' + models.trim();
      }
    },

    // Send feedback as (Image 5)
    {
      regex: /^Send feedback as\s+(.+)$/i,
      replacer: function(_, email) {
        return '以 ' + email.trim() + ' 身份发送反馈';
      }
    },
    // Dynamic Model Quota Limit Hit (User Reported)
    {
      regex: /^You have hit your (.+?) limit, so the (.+?) limit does not currently apply\.\s*Your (.+?) limit will refresh in\s*(.+?)\.?$/i,
      replacer: function(_, lim1, lim2, lim3, rest) {
        return '您已达到 ' + formatLimitName(lim1) + '额度上限，因此' + formatLimitName(lim2) + '额度当前不适用。您的 ' + formatLimitName(lim3) + '额度将在 ' + translateTimePhrases(rest.replace(/\.$/, '')) + ' 后完全刷新。';
      }
    },
    {
      regex: /^You have hit your (.+?) limit, it will refresh in\s*(.+?)\.\s*If on a supported paid plan, you can use AI credits in the interim\.?$/i,
      replacer: function(_, lim, rest) {
        return '您已达到 ' + formatLimitName(lim) + '额度上限，将在 ' + translateTimePhrases(rest.replace(/\.$/, '')) + ' 后刷新。如果您使用的是受支持的付费方案，期间可使用 AI 额外额度。';
      }
    },
    {
      regex: /^You have hit your (.+?) limit, it will (?:fully )?refresh in\s*(.+?)\.?$/i,
      replacer: function(_, lim, rest) {
        return '您已达到 ' + formatLimitName(lim) + '额度上限，将在 ' + translateTimePhrases(rest.replace(/\.$/, '')) + ' 后刷新。';
      }
    },
    {
      regex: /^Your (.+?) limit will (?:fully )?refresh in\s*(.+?)\.?$/i,
      replacer: function(_, lim, rest) {
        return '您的 ' + formatLimitName(lim) + '额度将在 ' + translateTimePhrases(rest.replace(/\.$/, '')) + ' 后刷新。';
      }
    },
    {
      regex: /^Your plan's baseline quota will refresh on\s*(.+?)\.\s*To continue using this model now, enable AI Credit overages\.?$/i,
      replacer: function(_, timeStr) {
        return '您的套餐基础配额将在 ' + timeStr + ' 刷新。若要立即继续使用此模型，请启用 AI 额外额度。';
      }
    },
    {
      regex: /^Your plan's baseline quota will refresh on\s*(.+?)\.?$/i,
      replacer: function(_, timeStr) {
        return '您的套餐基础配额将在 ' + timeStr + ' 刷新。';
      }
    },
    {
      regex: /^To continue using this model now, enable AI Credit overages\.?$/i,
      replace: '若要立即继续使用此模型，请启用 AI 额外额度。'
    },
    {
      regex: /^You need (.+?) AI Credits to send messages\.\s*To continue using (.+?) now, purchase more AI Credits\.?$/i,
      replacer: function(_, amt, model) {
        const m = (model === 'this model' ? '此模型' : model);
        return '您需要 ' + amt + ' AI 额度才能发送消息。若要立即继续使用 ' + m + '，请购买更多 AI 额度。';
      }
    },
    {
      regex: /^You need (.+?) AI Credits to send messages\.?$/i,
      replacer: function(_, amt) {
        return '您需要 ' + amt + ' AI 额度才能发送消息。';
      }
    },
    {
      regex: /^To continue using (.+?) now, purchase more AI Credits\.?$/i,
      replacer: function(_, model) {
        const m = (model === 'this model' ? '此模型' : model);
        return '若要立即继续使用 ' + m + '，请购买更多 AI 额度。';
      }
    },
    {
      regex: /^You have used some of your weekly limit, it will fully refresh in\s*(.+?)\.?$/i,
      replacer: function(_, rest) {
        return '您已使用部分每周额度，将在 ' + translateTimePhrases(rest.replace(/\.$/, '')) + ' 后完全刷新。';
      }
    },
    {
      regex: /^You have used some of your 5-hour limit, it will fully refresh in\s*(.+?)\.?$/i,
      replacer: function(_, rest) {
        return '您已使用部分 5 小时滚动额度，将在 ' + translateTimePhrases(rest.replace(/\.$/, '')) + ' 后完全刷新。';
      }
    },
    {
      regex: /^will fully refresh in\s*(.+?)\.?$/i,
      replacer: function(_, rest) {
        return '将在 ' + translateTimePhrases(rest.replace(/\.$/, '')) + ' 后完全刷新。';
      }
    },
    {
      regex: /^Manage\s+(.+)\s+app settings\.?$/i,
      replacer: function(_, appName) {
        return '管理 ' + appName + ' 客户端应用设置。';
      }
    },
    {
      regex: /^Your Plan:\s*(.+)$/i,
      replacer: function(_, planName) {
        return '当前套餐：' + planName;
      }
    },
    {
      regex: /^Modified in\s*(.+)$/i,
      replacer: function(_, projName) {
        return '已在 ' + projName + ' 中修改';
      }
    },
    {
      regex: /^Learn more about\s*(.+)$/i,
      replacer: function(_, topic) {
        return '了解更多关于 ' + topic + ' 的信息';
      }
    },
    {
      regex: /^Version\s+([0-9.]+)$/i,
      replace: "版本 $1"
    },
    {
      regex: /^Move to Group:\s*(.+)$/i,
      replacer: function(_, groupName) {
        return '移动到分组：' + groupName;
      }
    },
    {
      regex: /^Forked from\s*(.+)$/i,
      replacer: function(_, origin) {
        return '分支自 ' + origin;
      }
    },

    // Update confirmation dialogs with dynamic conversation counts
    {
      regex: /^You have ([0-9]+) conversations? in progress\. Updating will interrupt (?:them|it), and (?:they|it) will automatically resume once the update completes\.$/i,
      replacer: function(_, count) {
        return '您有 ' + count + ' 个正在进行中的会话。更新将中断这些会话，并在更新完成后自动恢复。';
      }
    },
    {
      regex: /^You have ([0-9]+) conversations? in progress\. Updating will cancel (?:them|it) and you\'ll need to manually restart (?:them|it)\.$/i,
      replacer: function(_, count) {
        return '您有 ' + count + ' 个正在进行中的会话。更新将取消这些会话，您需要手动重新开始。';
      }
    },

    // Downloading and installing update with percentage/progress
    {
      regex: /^Downloading Update\s*\(?([0-9]+%?)\)?$/i,
      replacer: function(_, prog) {
        return '正在下载更新 (' + prog + ')';
      }
    },
    {
      regex: /^Installing Update\s*\(?([0-9]+%?)\)?$/i,
      replacer: function(_, prog) {
        return '正在安装更新 (' + prog + ')';
      }
    },
    {
      regex: /^Update Available[:\s]+v?([0-9.]+)$/i,
      replacer: function(_, ver) {
        return '发现新版本可用 (v' + ver + ')';
      }
    },

        // Permission prompts with dynamic command targets
    {
      regex: /^Yes, save rule for '(.+?)' in this conversation$/i,
      replacer: function(_, target) {
        return "是，在此会话中保存规则：'" + target + "'";
      }
    },
    {
      regex: /^Yes, and always allow '(.+?)' in this conversation$/i,
      replacer: function(_, target) {
        return "是，且在此会话中始终允许 '" + target + "'";
      }
    },
    {
      regex: /^Yes, save rule for '(.+?)' in this project$/i,
      replacer: function(_, target) {
        return "是，在此项目中保存规则：'" + target + "'";
      }
    },
    {
      regex: /^Yes, and always allow '(.+?)' in this project$/i,
      replacer: function(_, target) {
        return "是，且在此项目中始终允许 '" + target + "'";
      }
    },
    {
      regex: /^Yes, save rule for '(.+?)' when not in a project$/i,
      replacer: function(_, target) {
        return "是，在项目外部保存规则：'" + target + "'";
      }
    },
    {
      regex: /^Yes, and always allow '(.+?)' when not in a project$/i,
      replacer: function(_, target) {
        return "是，且在项目外部始终允许 '" + target + "'";
      }
    },
    {
      regex: /^Yes, save rule for '(.+?)' in this workspace$/i,
      replacer: function(_, target) {
        return "是，在此工作区中保存规则：'" + target + "'";
      }
    },
    {
      regex: /^Yes, and always allow '(.+?)' in this workspace$/i,
      replacer: function(_, target) {
        return "是，且在此工作区中始终允许 '" + target + "'";
      }
    },
    {
      regex: /^Yes, save rule for '(.+?)' globally$/i,
      replacer: function(_, target) {
        return "是，全局保存规则：'" + target + "'";
      }
    },
    {
      regex: /^Yes, and always allow '(.+?)'$/i,
      replacer: function(_, target) {
        return "是，始终允许 '" + target + "'";
      }
    },

    // Project manage subtexts
    {
      regex: /^Manage (.+?) (folders|resources), agent settings, and permissions.$/i,
      replacer: function(_, name, kind) {
        const kStr = kind === 'resources' ? '资源' : '文件夹';
        return '管理 ' + name + ' ' + kStr + '、智能体设置及权限。';
      }
    },
    {
      regex: /^Agent settings and permissions for conversations outside of (.+?).$/i,
      replacer: function(_, entity) {
        return entity + ' 外部会话的智能体设置及权限。';
      }
    },
    {
      regex: /^Inherits your Global Permissions when working (.+?).$/i,
      replacer: function(_, scope) {
        return '在此工作时继承您的全局权限 (' + scope + ')。';
      }
    },

    // File and Task Counts
    { regex: /^([0-9]+)\s+files?\s+changed$/i, replace: "$1 个文件已修改" },
    { regex: /^([0-9]+)\s+additions?$/i, replace: "$1 处新增" },
    { regex: /^([0-9]+)\s+deletions?$/i, replace: "$1 处删除" },
    { regex: /^([0-9]+)\s+changes?$/i, replace: "$1 处更改" },
    { regex: /^([0-9]+)\s+tasks?$/i, replace: "$1 个任务" },
    { regex: /^([0-9]+)\s+artifacts?$/i, replace: "$1 个产物" },
    { regex: /^([0-9]+)\s+results?$/i, replace: "$1 条结果" },

    // Relative times
    { regex: /^([0-9]+)s\s+ago$/i, replace: "$1 秒前" },
    { regex: /^([0-9]+)m\s+ago$/i, replace: "$1 分钟前" },
    { regex: /^([0-9]+)h\s+ago$/i, replace: "$1 小时前" },
    { regex: /^([0-9]+)d\s+ago$/i, replace: "$1 天前" },
    { regex: /^([0-9]+)w\s+ago$/i, replace: "$1 周前" },
    { regex: /^([0-9]+)mo\s+ago$/i, replace: "$1 个月前" },
    { regex: /^([0-9]+)y\s+ago$/i, replace: "$1 年前" },

    // Short list dates
    { regex: /^([0-9]+)m$/i, replace: "$1分钟" },
    { regex: /^([0-9]+)h$/i, replace: "$1小时" },
    { regex: /^([0-9]+)d$/i, replace: "$1天" },

    // Build stamps
    { regex: /^Built on:\s*(.+)$/i, replace: "构建时间: $1" },
    { regex: /^Built at CL:\s*(.+)$/i, replace: "构建版本号 (CL): $1" },

    // Account settings dynamic telemetry, marketing emails & auth nudges
    {
      regex: /^When toggled on,\s+(.+?)\s+collects usage data to help Google enhance performance and features\.?$/i,
      replacer: function(_, prod) {
        return '开启后，' + prod + ' 将收集使用数据以协助 Google 提升性能和功能。';
      }
    },
    {
      regex: /^Receive product updates, tips, and promotions from\s+(.+?)\s+via email\.?$/i,
      replacer: function(_, prod) {
        return '通过电子邮件接收来自 ' + prod + ' 的产品更新、使用技巧和促销信息。';
      }
    },
    {
      regex: /^A Google Cloud project is required to use\s+(.+?)\.?$/i,
      replacer: function(_, prod) {
        return '使用 ' + prod + ' 需要关联 Google Cloud 项目。';
      }
    },
    {
      regex: /^A license or project selection is required to use\s+(.+?)\.?$/i,
      replacer: function(_, prod) {
        return '使用 ' + prod + ' 需要许可证或选择项目。';
      }
    },
    {
      regex: /^Sign in to use\s+(.+?)!$/i,
      replacer: function(_, prod) {
        return '登录以使用 ' + prod + '！';
      }
    },

    // Show N breakdown(s)
    {
      regex: /^Show\s+([0-9]+)\s+breakdowns?$/i,
      replacer: function(_, count) {
        return '显示 ' + count + ' 项明细';
      }
    },

    // Browser subagent description trailing sentence
    {
      regex: /^to be installed\.\s+The browser subagent can be invoked by typing \/browser in the conversation input box\.?$/i,
      replace: "。您可以在对话输入框中输入 /browser 来调用浏览器子智能体。"
    },

    // MCP / Customization budget tooltips
    {
      regex: /^All tools in this MCP server \((.+?)\) exceeded the customization budget and were excluded from context\.?$/i,
      replacer: function(_, tok) {
        return '此 MCP 服务器中的所有工具 (' + tok + ') 已超出扩展 Token 限额并已从上下文中排除。';
      }
    },
    {
      regex: /^([0-9]+)\s+tools?\s+in this MCP server \((.+?)\) exceeded the customization budget and were excluded from context\.?$/i,
      replacer: function(_, count, tok) {
        return '此 MCP 服务器中的 ' + count + ' 个工具 (' + tok + ') 已超出扩展 Token 限额并已从上下文中排除。';
      }
    },
    {
      regex: /^Exceeded the customization token budget \((.+?)\) and was excluded from context\.?$/i,
      replacer: function(_, tok) {
        return '超出扩展 Token 限额 (' + tok + ') 并已从上下文中排除。';
      }
    },

    // Worktree dynamic options
    {
      regex: /^Work in\s+(.+)$/i,
      replacer: function(_, target) {
        return '在 ' + target + ' 中工作';
      }
    },
    {
      regex: /^Work locally on\s+(.+)$/i,
      replacer: function(_, target) {
        return '在本地处理 ' + target;
      }
    },
    {
      regex: /^Worktree from\s+(.+)$/i,
      replacer: function(_, target) {
        return '基于 ' + target + ' 的工作树';
      }
    },
    {
      regex: /^Automatically create a new (.+?) workspace when the conversation starts$/i,
      replacer: function(_, target) {
        return '对话开始时自动创建新的 ' + target + ' 工作区';
      }
    },

    // Overview panel background commands with count
    {
      regex: /^Background Commands?\s+([0-9]+)$/i,
      replacer: function(_, count) {
        return '后台命令 ' + count;
      }
    },
    // Legal help trailing sentence with flexible whitespace
    {
      regex: /^to ask for content changes for legal reasons\.?$/i,
      replace: "以出于法律原因申请修改内容。"
    },
    // Full sentence fallback
    {
      regex: /^Visit\s+Legal Help\s+to ask for content changes for legal reasons\.?$/i,
      replace: "请访问法律帮助中心以出于法律原因申请修改内容。"
    },

    // Conversation search nudge & deprecation banner
    {
      regex: /^Search conversations with\s*$/i,
      replace: "通过左上角的"
    },
    {
      regex: /^in the top left\.?$/i,
      replace: "搜索对话。"
    },
    {
      regex: /^View archived in the sidebar(?:\s*[\(\[（])?$/i,
      replacer: function(match) {
        if (/[\(\[（]/.test(match)) {
          return '在侧边栏中查看已归档内容 (';
        }
        return '在侧边栏中查看已归档内容';
      }
    },
    {
      regex: /^menu\)\.?$/i,
      replace: "菜单)"
    },
    {
      regex: /^Search conversations with\s+(.+?)\s+in the top left\.?$/i,
      replacer: function(_, icon) {
        return '通过左上角的 ' + icon + ' 搜索对话。';
      }
    },
    {
      regex: /^View archived in the sidebar\s*[\(\[（]?\s*([^)]*?)\s*(?:menu|菜单)\)?(?:[.\u3002])?$/i,
      replacer: function(_, iconOrText) {
        const icon = iconOrText ? iconOrText.trim() : '';
        const sp = icon ? icon + ' ' : '';
        return '在侧边栏中查看已归档内容 (' + sp + '菜单)。';
      }
    },
    {
      regex: /^View archived in the sidebar\s+\(!\[filter\]\(icon:\/\/filter_list\)\s*menu\)\.?$/i,
      replace: "在侧边栏中查看已归档内容（![filter](icon://filter_list) 菜单）。"
    },
    // Show earlier steps
    {
      regex: /^Show\s+([0-9]+)\s+earlier\s+steps?\.?$/i,
      replacer: function(_, num) {
        return '显示 ' + num + ' 个较早步骤';
      }
    },
    // Navigation timeout
    {
      regex: /^Navigation\s+timeout\s+of\s+(.+)$/i,
      replacer: function(_, t) {
        return '页面导航超时：' + t;
      }
    },
    // Repeat every X units
    {
      regex: /^Repeat\s+every\s+([0-9]+)\s*(.+)$/i,
      replacer: function(_, num, unit) {
        let u = unit.trim().toLowerCase();
        if (u.startsWith('hour')) u = '小时';
        else if (u.startsWith('day')) u = '天';
        else if (u.startsWith('week')) u = '周';
        else if (u.startsWith('minute')) u = '分钟';
        return '每 ' + num + ' ' + u + ' 重复';
      }
    },

    // Home greeting (e.g. "Hi Arceus, what can we get done today?" or "What can we get done today?")
    {
      regex: /^(?:Hi|Hello)\s+(.+?),\s*what can we get done today\??$/i,
      replacer: function(_, name) {
        return '嗨 ' + name + '，今天想做点什么？';
      }
    },
    {
      regex: /^(?:Hi|Hello)\s+(.+?),\s*what can I help you with today\??$/i,
      replacer: function(_, name) {
        return '嗨 ' + name + '，今天有什么可以帮您的？';
      }
    },
    {
      regex: /^What can we get done today\??$/i,
      replace: '今天想做点什么？'
    },
    // 44.9.1 Rotating Greetings (R6) & Welcome Back
    {
      regex: /^Welcome back(?:,\s*(.+?))?\.\s*Where should we pick up\??$/i,
      replacer: function(_, name) {
        return name ? ('欢迎回来，' + name + '。我们要从哪里继续？') : '欢迎回来，我们要从哪里继续？';
      }
    },
    {
      regex: /^Hey(?:\s+(?:there|here)|(?:\s*,\s*|\s+)(.+?))?,\s*what should we build today\??$/i,
      replacer: function(_, name) {
        return name ? ('嘿 ' + name + '，今天想构建点什么？') : '嘿，今天想构建点什么？';
      }
    },
    {
      regex: /^Good to see you(?:,\s*(.+?))?\.\s*What's next\??$/i,
      replacer: function(_, name) {
        return name ? ('很高兴见到你，' + name + '。接下来做什么？') : '很高兴见到你，接下来做什么？';
      }
    },
    {
      regex: /^Welcome back(?:,\s*(.+?))?[!.]?$/i,
      replacer: function(_, name) {
        return name ? ('欢迎回来，' + name + '！') : '欢迎回来';
      }
    },
    {
      regex: /^Send feedback as (.+)$/i,
      replacer: function(_, name) {
        return '以 ' + name + ' 身份发送反馈';
      }
    },

    // === v2.35.1 Dynamic Patterns ===
    // Thinking / working duration & elapsed uptime
    {
      regex: /^Thought for\s+(.+)$/i,
      replacer: function(_, dur) {
        return '已思考 ' + translateShortDuration(dur);
      }
    },
    {
      regex: /^Worked for\s+(.+)$/i,
      replacer: function(_, dur) {
        return '已工作 ' + translateShortDuration(dur);
      }
    },
    {
      regex: /^Still thinking,\s*([0-9]+)\s*seconds?$/i,
      replacer: function(_, sec) {
        return '仍在思考，已用时 ' + sec + ' 秒';
      }
    },
    {
      regex: /^Running for\s+(.+)$/i,
      replacer: function(_, dur) {
        return '已运行 ' + translateShortDuration(dur);
      }
    },
    {
      regex: /^Up\s+([0-9]+(?:\.[0-9]+)?\s*[dhms](?:\s+[0-9]+(?:\.[0-9]+)?\s*[dhms])*|<1m)$/i,
      replacer: function(_, dur) {
        return '已运行 ' + translateShortDuration(dur);
      }
    },

    // Background tasks, subagents & queued messages
    {
      regex: /^([0-9]+)\s+background tasks?$/i,
      replace: '$1 个后台任务'
    },
    {
      regex: /^([0-9]+)\s+subagents?$/i,
      replace: '$1 个子智能体'
    },
    {
      regex: /^Message queued\.\s*([0-9]+)\s+messages? in queue\.$/i,
      replace: '消息已加入队列。队列中现有 $1 条消息。'
    },
    {
      regex: /^Run\s+(.+?)\s+now$/i,
      replacer: function(_, target) {
        return '立即运行 ' + target;
      }
    },
    {
      regex: /^Pause\s+(.+)$/i,
      replacer: function(_, target) {
        return '暂停 ' + target;
      }
    },
    {
      regex: /^Resume\s+(.+)$/i,
      replacer: function(_, target) {
        return '恢复 ' + target;
      }
    },
    {
      regex: /^Restart\s+(.+)$/i,
      replacer: function(_, target) {
        return '重启 ' + target;
      }
    },
    {
      regex: /^Restarted\s+"(.+?)"\.?$/i,
      replacer: function(_, target) {
        return '已重启 "' + target + '"。';
      }
    },
    {
      regex: /^Open Subagent:\s*(.+)$/i,
      replacer: function(_, name) {
        return '打开子智能体：' + name;
      }
    },
    {
      regex: /^Stop\s+(.+?)\?$/i,
      replacer: function(_, target) {
        const t = target.replace(/^([0-9]+)\s+(tasks?|subagents?|terminals?)$/i, function(__, n, w) {
          const u = w.toLowerCase().startsWith('task') ? '个任务' : w.toLowerCase().startsWith('subagent') ? '个子智能体' : '个终端';
          return n + ' ' + u;
        });
        return '确定要停止 ' + t + ' 吗？';
      }
    },
    {
      regex: /^Stop\s+(.+)$/i,
      replacer: function(_, target) {
        const t = target.replace(/^([0-9]+)\s+(tasks?|subagents?|terminals?)$/i, function(__, n, w) {
          const u = w.toLowerCase().startsWith('task') ? '个任务' : w.toLowerCase().startsWith('subagent') ? '个子智能体' : '个终端';
          return n + ' ' + u;
        });
        return '停止 ' + t;
      }
    },
    {
      regex: /^Stopping\s+(.+)$/i,
      replacer: function(_, target) {
        const t = target.replace(/^([0-9]+)\s+(tasks?|subagents?|terminals?)$/i, function(__, n, w) {
          const u = w.toLowerCase().startsWith('task') ? '个任务' : w.toLowerCase().startsWith('subagent') ? '个子智能体' : '个终端';
          return n + ' ' + u;
        });
        return '正在停止 ' + t;
      }
    },
    {
      regex: /^Stopped\s+(.+)$/i,
      replacer: function(_, target) {
        const t = target.replace(/^([0-9]+)\s+(tasks?|subagents?|terminals?)$/i, function(__, n, w) {
          const u = w.toLowerCase().startsWith('task') ? '个任务' : w.toLowerCase().startsWith('subagent') ? '个子智能体' : '个终端';
          return n + ' ' + u;
        });
        return '已停止 ' + t;
      }
    },

    // Credits & rules token budget
    {
      regex: /^Available AI credits:\s*(.+)$/i,
      replacer: function(_, amt) {
        return '可用 AI 额度：' + amt;
      }
    },
    {
      regex: /^Exceeded the rules token budget\.\s*Full rule content \((.+?)\) was replaced with a lightweight file-path pointer in context\.?$/i,
      replacer: function(_, tok) {
        return '已超出规则 Token 预算。完整规则内容 (' + tok.replace(/\btokens?\b/i, 'Token') + ') 在上下文中已替换为轻量级文件路径指针。';
      }
    },

    // Built-in browser cookies, navigation blocks & steps
    {
      regex: /^Delete cookies for\s+(.+)$/i,
      replacer: function(_, site) {
        return '删除 ' + site + ' 的 Cookie';
      }
    },
    {
      regex: /^Deleted cookies for\s+(.+)$/i,
      replacer: function(_, site) {
        return '已删除 ' + site + ' 的 Cookie';
      }
    },
    {
      regex: /^Showing latest\s+([0-9]+)\s+browser steps?$/i,
      replace: '显示最近 $1 个浏览器步骤'
    },
    {
      regex: /^Blocked URL\s+"(.+?)"$/i,
      replacer: function(_, u) {
        return '已拦截 URL "' + u + '"';
      }
    },
    {
      regex: /^Blocked navigation to\s+"(.+?)"$/i,
      replacer: function(_, u) {
        return '已拦截跳转到 "' + u + '"';
      }
    },
    {
      regex: /^Blocked origin\s+"(.+?)"$/i,
      replacer: function(_, o) {
        return '已拦截来源 "' + o + '"';
      }
    },
    {
      regex: /^Blocked popup navigation to unapproved domain:\s*(.+)$/i,
      replacer: function(_, d) {
        return '已拦截跳转到未批准域名的弹窗：' + d;
      }
    },

    // Plugins, bundles, hooks & automations
    {
      regex: /^Managed by the\s+(.+?)\s+plugin$/i,
      replacer: function(_, name) {
        return '由 ' + name + ' 插件管理';
      }
    },
    {
      regex: /^Managed by the\s+(.+?)\s+automation$/i,
      replacer: function(_, name) {
        return '由 ' + name + ' 自动化任务管理';
      }
    },
    {
      regex: /^Are you sure you want to delete the hook\s+"(.+?)"\?$/i,
      replacer: function(_, name) {
        return '确定要删除 Hook 钩子 "' + name + '" 吗？';
      }
    },
    {
      regex: /^UI Plugin\s+([0-9]+)$/i,
      replace: 'UI 插件 $1'
    },
    {
      regex: /^Add bundle\s+(.+)$/i,
      replacer: function(_, name) {
        return '添加扩展包 ' + name;
      }
    },
    {
      regex: /^Adding plugins from\s+(.+)$/i,
      replacer: function(_, src) {
        return '正在从 ' + src + ' 添加插件';
      }
    },
    {
      regex: /^Failed to enable plugin\s+(.+)$/i,
      replacer: function(_, name) {
        return '启用插件 ' + name + ' 失败';
      }
    },
    {
      regex: /^Review\s+(.+?)\s+before installing$/i,
      replacer: function(_, name) {
        return '安装前请审查 ' + name;
      }
    },
    {
      regex: /^These plugins in\s+(.+?)\s+may have looser code review\.\s*Review their contents before adding the bundle\.?$/i,
      replacer: function(_, name) {
        return name + ' 中的这些插件可能经过较宽松的代码审查。添加扩展包前请先查看其内容。';
      }
    },
    {
      regex: /^This plugin in\s+(.+?)\s+may have looser code review\.\s*Review its contents before adding the bundle\.?$/i,
      replacer: function(_, name) {
        return name + ' 中的此插件可能经过较宽松的代码审查。添加扩展包前请先查看其内容。';
      }
    },
    {
      regex: /^All\s+([0-9]+)\s+will be revoked\.\s*The plugin will ask before doing this again\.?$/i,
      replace: '全部 $1 项权限将被撤销。该插件下次执行此操作前会再次询问。'
    },
    {
      regex: /^Revoke all:\s*(.+)$/i,
      replacer: function(_, target) {
        return '全部撤销：' + target;
      }
    },
    {
      regex: /^Revoke:\s*(.+)$/i,
      replacer: function(_, target) {
        return '撤销：' + target;
      }
    },
    {
      regex: /^Created automation\s+"(.+?)"\.?$/i,
      replacer: function(_, name) {
        return '已创建自动化任务 "' + name + '"。';
      }
    },
    {
      regex: /^Deleted\s+"(.+?)"\.?$/i,
      replacer: function(_, name) {
        return '已删除 "' + name + '"。';
      }
    },
    {
      regex: /^Failed to delete\s+"(.+?)"\.?$/i,
      replacer: function(_, name) {
        return '删除 "' + name + '" 失败';
      }
    },
    {
      regex: /^Runs even when your computer is off\.\s*(.+)$/i,
      replacer: function(_, tail) {
        const t = tail.includes('Schedules and events')
          ? '支持定时计划与事件触发。'
          : tail.includes('Schedules only')
            ? '仅支持定时计划。'
            : tail;
        return '即使您的电脑处于关机状态也会运行。' + t;
      }
    },

    // History steps, questionnaire, permissions & side question
    {
      regex: /^Cancel Questionnaire and Stop the Agent\s*\((.+?)\)$/i,
      replacer: function(_, key) {
        return '取消问卷并停止智能体 (' + key + ')';
      }
    },
    {
      regex: /^No visible messages in last\s+([0-9]+)\s+steps\.\s*Activate Load older messages to continue\.?$/i,
      replace: '最近 $1 个步骤中没有可见消息。请点击“加载较早消息”以继续查看。'
    },
    {
      regex: /^No messages in last\s+([0-9]+)\s+steps,\s*load older$/i,
      replace: '最近 $1 个步骤中没有消息，点击加载较早消息'
    },
    {
      regex: /^Side question \(conversation\s+([^)]+)\):\s*(.*)$/i,
      replacer: function(_, cid, title) {
        return '附加问题（会话 ' + cid + '）：' + title;
      }
    },
    {
      regex: /^Yes,\s*allow downloads from\s+(.+?)\s+for this run$/i,
      replacer: function(_, host) {
        return '是，仅本次运行允许从 ' + host + ' 下载';
      }
    },
    {
      regex: /^Yes,\s*allow downloads from\s+(.+?)\s+in this conversation$/i,
      replacer: function(_, host) {
        return '是，在此对话中允许从 ' + host + ' 下载';
      }
    },
    {
      regex: /^Yes,\s*always allow downloads from\s+(.+)$/i,
      replacer: function(_, host) {
        return '是，始终允许从 ' + host + ' 下载';
      }
    },
    {
      regex: /^Yes,\s*allow\s+(.+?)\s+in this conversation$/i,
      replacer: function(_, target) {
        return '是，在此对话中允许 ' + target;
      }
    },
    {
      regex: /^Yes,\s*always allow\s+(.+)$/i,
      replacer: function(_, target) {
        return '是，始终允许 ' + target;
      }
    },
    {
      regex: /^Conflicts with your configured Ask permission:\s*(.+)$/i,
      replacer: function(_, detail) {
        return '与您配置的询问权限冲突：' + detail;
      }
    },
    {
      regex: /^Requires manual confirmation:\s*(.+)$/i,
      replacer: function(_, detail) {
        return '需要手动确认：' + detail;
      }
    },

    // Remote / SSH / Screen Recording / Workspace dialogs
    {
      regex: /^Open Google Chrome on\s+(.+?)\.?$/i,
      replacer: function(_, host) {
        return '在 ' + host + ' 上打开 Google Chrome。';
      }
    },
    {
      regex: /^If\s+(.+?)\s+is a Cloudtop,\s*open it in$/i,
      replacer: function(_, host) {
        return '如果 ' + host + ' 是 Cloudtop，请在以下位置打开：';
      }
    },
    {
      regex: /^You're signing in on\s+(.+?)\.\s*Your sign-in stays on that machine\.?$/i,
      replacer: function(_, host) {
        return '您正在 ' + host + ' 上登录。您的登录状态将保留在该机器上。';
      }
    },
    {
      regex: /^SSH Config\s*\((.+)\)$/i,
      replacer: function(_, name) {
        return 'SSH 配置 (' + name + ')';
      }
    },
    {
      regex: /^SSH config:\s*(.+)$/i,
      replacer: function(_, cfg) {
        return 'SSH 配置：' + cfg.replace(/\(default\)/i, '(默认)');
      }
    },
    {
      regex: /^Where the agent runs,\s*current:\s*(.+)$/i,
      replacer: function(_, cur) {
        const c = DICT[cur.trim()] || DICT_LOWER[cur.trim().toLowerCase()] || cur;
        return '智能体运行位置，当前：' + c;
      }
    },
    {
      regex: /^Relaunch\s+(.+?)\s+to finish Screen Recording\.?$/i,
      replacer: function(_, app) {
        return '重新启动 ' + app + ' 以完成屏幕录制授权。';
      }
    },
    {
      regex: /^Couldn't remove\s+(.+?)\s+from Recent$/i,
      replacer: function(_, host) {
        return '无法从最近列表中移除 ' + host;
      }
    },
    {
      regex: /^Removed\s+(.+?)\s+from Recent$/i,
      replacer: function(_, host) {
        return '已从最近列表中移除 ' + host;
      }
    },
    {
      regex: /^Hide\s+(.+?)\s+from this list$/i,
      replacer: function(_, host) {
        return '从此列表中隐藏 ' + host;
      }
    },
    {
      regex: /^Hid\s+(.+)$/i,
      replacer: function(_, host) {
        return '已隐藏 ' + host;
      }
    },
    {
      regex: /^Show\s+(.+?)\s+in the list again$/i,
      replacer: function(_, host) {
        return '在列表中重新显示 ' + host;
      }
    },
    {
      regex: /^Showing\s+(.+?)\s+again$/i,
      replacer: function(_, host) {
        return '已重新显示 ' + host;
      }
    },
    {
      regex: /^Open\s+(.+?)\s+link\?$/i,
      replacer: function(_, p) {
        return '确定要打开 ' + p + ' 链接吗？';
      }
    },
    {
      regex: /^Open\s+(.+?)\s+settings$/i,
      replacer: function(_, name) {
        return '打开 ' + name + ' 设置';
      }
    },
    {
      regex: /^Reopen\s+(.+?)\s+settings$/i,
      replacer: function(_, name) {
        return '重新打开 ' + name + ' 设置';
      }
    },
    {
      regex: /^Move this conversation to\s+"(.+?)"\?$/i,
      replacer: function(_, target) {
        return '确定要将此对话移动到 "' + target + '" 吗？';
      }
    },
    {
      regex: /^Remove this conversation from its\s+(workspace|project)\?$/i,
      replacer: function(_, kind) {
        return '确定要将此对话从其' + (kind.toLowerCase() === 'workspace' ? '工作区' : '项目') + '中移除吗？';
      }
    }
  ];

  // 5. Skip code blocks and rich text editors to protect developer code
  function shouldSkip(element) {
    if (!element || element.nodeType !== 1) return false;
    const tagName = element.tagName ? element.tagName.toLowerCase() : '';
    if (tagName === 'pre' || tagName === 'code' || tagName === 'script' || tagName === 'style') {
      return true;
    }
    if (element.closest) {
      if (element.closest('.react-markdown, .markdownChunk, .markdown, .monaco-editor, pre, code, [contenteditable="true"]')) {
        return true;
      }
    }
    return false;
  }

  // 6. Intelligent Translation Core
  function translateString(str) {
    if (!str || typeof str !== 'string') return null;
    const trimmed = str.trim();
    if (!trimmed) return null;

    // A. Direct exact dictionary match
    if (DICT[trimmed]) {
      return str.replace(trimmed, DICT[trimmed]);
    }

    // B. Case-insensitive exact match
    const lower = trimmed.toLowerCase();
    if (DICT_LOWER[lower]) {
      return str.replace(trimmed, DICT_LOWER[lower]);
    }

    // C. Prefix stripped matching (+, -, •, ·, *, →, ←, etc.)
    const prefixMatch = /^([+\-•·*→←✓✔✕✖\u2192\u2190]\s*)(.+)$/.exec(trimmed);
    if (prefixMatch) {
      const sym = prefixMatch[1];
      const rest = prefixMatch[2].trim();
      if (DICT[rest]) {
        return str.replace(trimmed, sym + DICT[rest]);
      }
      if (DICT_LOWER[rest.toLowerCase()]) {
        return str.replace(trimmed, sym + DICT_LOWER[rest.toLowerCase()]);
      }
    }

    // D. Trailing counter stripped matching (e.g. "Tool Permissions 23", "Network Access Rules (6)")
    const counterMatch = /^(.+?)(\s*\([0-9]+\)|\s+[0-9]+)$/.exec(trimmed);
    if (counterMatch) {
      const base = counterMatch[1].trim();
      const countPart = counterMatch[2];
      if (DICT[base]) {
        return str.replace(trimmed, DICT[base] + countPart);
      }
      if (DICT_LOWER[base.toLowerCase()]) {
        return str.replace(trimmed, DICT_LOWER[base.toLowerCase()] + countPart);
      }
    }

    // D2. Trailing arrow / chevron stripped matching (e.g. "Restart to Update →", "Learn more →", "Continue →")
    const arrowMatch = /^(.+?)(\s*[→\->\u2192\u21d2»›>]+)$/.exec(trimmed);
    if (arrowMatch) {
      const base = arrowMatch[1].trim();
      const arrowPart = arrowMatch[2];
      if (DICT[base]) {
        return str.replace(trimmed, DICT[base] + arrowPart);
      }
      if (DICT_LOWER[base.toLowerCase()]) {
        return str.replace(trimmed, DICT_LOWER[base.toLowerCase()] + arrowPart);
      }
    }

    // D3. Trailing delimiter / open parenthesis / bracket stripped matching (e.g. "View archived in the sidebar (")
    const trailingParenMatch = /^(.+?)(\s*[\(\[（])$/.exec(trimmed);
    if (trailingParenMatch) {
      const base = trailingParenMatch[1].trim();
      const parenPart = trailingParenMatch[2];
      if (DICT[base]) {
        return str.replace(trimmed, DICT[base] + parenPart);
      }
      if (DICT_LOWER[base.toLowerCase()]) {
        return str.replace(trimmed, DICT_LOWER[base.toLowerCase()] + parenPart);
      }
    }

    // E. Dynamic patterns
    for (let i = 0; i < PATTERNS.length; i++) {
      const p = PATTERNS[i];
      if (p.regex.test(trimmed)) {
        if (p.replacer) {
          const res = trimmed.replace(p.regex, p.replacer);
          return str.replace(trimmed, res);
        } else if (p.replace) {
          const res = trimmed.replace(p.regex, p.replace);
          return str.replace(trimmed, res);
        }
      }
    }

    // F. Fallback for strings containing "Modified in" or "Learn more about"
    if (trimmed.startsWith("Modified in ")) {
      return str.replace("Modified in ", "修改于项目：");
    }
    if (trimmed.startsWith("Learn more about ")) {
      return str.replace("Learn more about ", "了解更多关于 ");
    }
    if (trimmed.startsWith("Your Plan: ")) {
      return str.replace("Your Plan: ", "当前套餐：");
    }
    if (trimmed.startsWith("Resets in ")) {
      const dur = trimmed.slice("Resets in ".length);
      return str.replace(trimmed, '将在 ' + translateShortDuration(dur) + ' 后重置');
    }
    if (trimmed.startsWith("Shared with: ")) {
      return str.replace("Shared with: ", "共享对象：");
    }
    if (trimmed.endsWith(" Weekly Limit")) {
      const base = trimmed.slice(0, -" Weekly Limit".length);
      return str.replace(trimmed, base + " 每周额度");
    }
    if (trimmed.endsWith(" Weekly Limit Remaining")) {
      const base = trimmed.slice(0, -" Weekly Limit Remaining".length);
      return str.replace(trimmed, base + " 每周剩余额度");
    }
    if (/^(?:Hi|Hello)\s+(.+?),\s*what can we get done today\??$/i.test(trimmed)) {
      return str.replace(trimmed, trimmed.replace(/^(?:Hi|Hello)\s+(.+?),\s*what can we get done today\??$/i, '嗨 $1，今天想做点什么？'));
    }
    if (/^What can we get done today\??$/i.test(trimmed)) {
      return str.replace(trimmed, '今天想做点什么？');
    }
    if (/^Welcome back(?:,\s*(.+?))?\.\s*Where should we pick up\??$/i.test(trimmed)) {
      return str.replace(trimmed, trimmed.replace(/^Welcome back(?:,\s*(.+?))?\.\s*Where should we pick up\??$/i, function(m, n) { return n ? ('欢迎回来，' + n + '。我们要从哪里继续？') : '欢迎回来，我们要从哪里继续？'; }));
    }
    if (/^Hey(?:\s+(?:there|here)|(?:\s*,\s*|\s+)(.+?))?,\s*what should we build today\??$/i.test(trimmed)) {
      return str.replace(trimmed, trimmed.replace(/^Hey(?:\s+(?:there|here)|(?:\s*,\s*|\s+)(.+?))?,\s*what should we build today\??$/i, function(m, n) { return n ? ('嘿 ' + n + '，今天想构建点什么？') : '嘿，今天想构建点什么？'; }));
    }
    if (/^Good to see you(?:,\s*(.+?))?\.\s*What's next\??$/i.test(trimmed)) {
      return str.replace(trimmed, trimmed.replace(/^Good to see you(?:,\s*(.+?))?\.\s*What's next\??$/i, function(m, n) { return n ? ('很高兴见到你，' + n + '。接下来做什么？') : '很高兴见到你，接下来做什么？'; }));
    }
    if (/^Welcome back(?:,\s*(.+?))?[!.]?$/i.test(trimmed)) {
      return str.replace(trimmed, trimmed.replace(/^Welcome back(?:,\s*(.+?))?[!.]?$/i, function(m, n) { return n ? ('欢迎回来，' + n + '！') : '欢迎回来'; }));
    }
    if (/^Send feedback as (.+)$/i.test(trimmed)) {
      return str.replace(trimmed, trimmed.replace(/^Send feedback as (.+)$/i, '以 $1 身份发送反馈'));
    }

    return null;
  }

  window.__AGY_TRANSLATE__ = translateString;

  // 7. Translate DOM Node
  function translateNode(node) {
    if (!node) return;

    // Text node
    if (node.nodeType === 3) {
      if (node.parentElement && shouldSkip(node.parentElement)) {
        return;
      }
      const text = node.nodeValue;
      if (text && text.trim().length > 0) {
        const trans = translateString(text);
        if (trans && trans !== text) {
          node.nodeValue = trans;
        }
      }
      return;
    }

    // Element node
    if (node.nodeType === 1) {
      if (shouldSkip(node)) {
        return;
      }

      // Check placeholder, title, aria-label
      const placeholder = node.getAttribute('placeholder');
      if (placeholder) {
        const trans = translateString(placeholder);
        if (trans && trans !== placeholder) node.setAttribute('placeholder', trans);
      }

      const title = node.getAttribute('title');
      if (title) {
        const trans = translateString(title);
        if (trans && trans !== title) node.setAttribute('title', trans);
      }

      const ariaLabel = node.getAttribute('aria-label');
      if (ariaLabel) {
        const trans = translateString(ariaLabel);
        if (trans && trans !== ariaLabel) node.setAttribute('aria-label', trans);
      }

      // Recursively translate children
      let child = node.firstChild;
      while (child) {
        translateNode(child);
        child = child.nextSibling;
      }
    }
  }

  // 8. High-Performance MutationObserver
  let isTranslating = false;
  const observer = new MutationObserver((mutations) => {
    if (isTranslating) return;
    isTranslating = true;

    try {
      for (let i = 0; i < mutations.length; i++) {
        const mut = mutations[i];
        if (mut.type === 'childList') {
          for (let j = 0; j < mut.addedNodes.length; j++) {
            translateNode(mut.addedNodes[j]);
          }
        } else if (mut.type === 'characterData') {
          translateNode(mut.target);
        } else if (mut.type === 'attributes') {
          if (mut.target.nodeType === 1 && !shouldSkip(mut.target)) {
            const attrName = mut.attributeName;
            if (attrName === 'placeholder' || attrName === 'title' || attrName === 'aria-label') {
              const val = mut.target.getAttribute(attrName);
              if (val) {
                const trans = translateString(val);
                if (trans && trans !== val) mut.target.setAttribute(attrName, trans);
              }
            }
          }
        }
      }
    } catch (e) {
      // Fail-safe protection
    } finally {
      isTranslating = false;
    }
  });

  // 10. Native Context Menu Translation Interceptor
  function hookContextMenu() {
    try {
      function translateCmiList(list) {
        if (!Array.isArray(list)) return list;
        return list.map(item => {
          if (!item) return item;
          const copy = { ...item };
          if (typeof copy.label === 'string' && copy.label.trim()) {
            copy.label = translateString(copy.label) || copy.label;
          }
          if (Array.isArray(copy.items)) {
            copy.items = translateCmiList(copy.items);
          }
          if (Array.isArray(copy.submenu)) {
            copy.submenu = translateCmiList(copy.submenu);
          }
          return copy;
        });
      }

      if (window.electronNative && typeof window.electronNative.showContextMenu === 'function') {
        const orig = window.electronNative.showContextMenu;
        if (!orig.__zh_patched__) {
          const wrapped = function(items) {
            return orig.call(window.electronNative, translateCmiList(items));
          };
          wrapped.__zh_patched__ = true;
          try {
            window.electronNative.showContextMenu = wrapped;
          } catch (e) {
            try {
              const origObj = window.electronNative;
              const proxy = new Proxy({}, {
                get(target, prop) {
                  if (prop === 'showContextMenu') return wrapped;
                  const val = origObj[prop];
                  return typeof val === 'function' ? val.bind(origObj) : val;
                }
              });
              Object.defineProperty(window, 'electronNative', {
                value: proxy,
                configurable: true,
                writable: true
              });
            } catch (e2) {}
          }
        }
      }
    } catch (err) {}
  }

  // 11. Initial Scan & Observer Activation
  function init() {
    try {
      hookContextMenu();
      if (document.body) {
        translateNode(document.body);
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ['placeholder', 'title', 'aria-label']
        });
      }
      console.log('[AntiGravity zh-CN] Complete localization engine active. Entries: ' + Object.keys(DICT).length);
    } catch (err) {
      console.error('[AntiGravity zh-CN] Init error:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
