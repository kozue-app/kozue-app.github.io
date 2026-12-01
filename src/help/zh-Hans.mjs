// kozue.app 帮助（简体中文，译自 es.mjs）。“”中的名称是本语言版应用里的名称。
export default {
  nav: '帮助',
  changes: '更新内容',
  title: '帮助 · Kozue',
  description: '如何把 Kozue 连接到 Miniflux、FreshRSS、Inoreader、Feedbin、Nextcloud News、NewsBlur、Tiny Tiny RSS 或 Fever，或者不用服务器直接使用，以及常见问题解答。',
  h1: '帮助',
  toc: '本页内容',
  guidesH: '连接你的服务',
  guidesIntro: '第一次打开 Kozue 时，它会问你使用哪个服务。以后要添加其他账号：点击侧边栏顶部的“设置”按钮，再选“连接”→“添加账号”。你可以有多个账号，点击 Kozue 标志即可切换。',
  inService: '在 {s} 中',
  inServer: '在你的服务器上',
  inKozue: '在 Kozue 中',
  guides: [
    {
      id: 'local', h: '无需服务器',
      p: 'Kozue 自己下载你的订阅源，所有内容都保存在你的电脑上。无需注册任何东西。',
      kozue: [
        '选择“无需服务器”，然后点击“不用服务器开始”。',
        '用侧边栏的 **+** 按钮添加订阅源：输入订阅源地址或网站地址都可以，Kozue 会找到它的订阅源。',
        '如果你从其他阅读器转过来，用“导入 OPML…”导入订阅。',
      ],
      note: '所有功能都能用，包括全文。唯一没有的是与其他设备同步：需要同步的话，请使用服务。',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        '打开“设置”→“API 密钥”，创建一个新密钥（例如命名为 Kozue）。',
        '复制密钥。',
      ],
      kozue: [
        '“服务”：Miniflux。',
        '“服务器 URL”：你打开 Miniflux 用的地址，不带 `/v1`（例如 `https://miniflux.example.com`）。',
        '“API 密钥”：刚才复制的密钥。',
      ],
      note: '配合 Miniflux，所有功能都能用：全文、服务器端搜索，以及在你的电脑之间同步标签、链接和筛选器。',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        '以管理员身份在“管理”→“认证”中允许 API 访问。',
        '在你的个人资料中设置 API 密码。它和登录网页的密码不同。',
      ],
      kozue: [
        '“服务”：Google Reader API。',
        '“服务器 URL”：你的 FreshRSS 地址，末尾加上 `/api/greader.php`（例如 `https://freshrss.example.com/api/greader.php`）。FreshRSS 会在你的个人资料中显示这个地址。',
        '“用户名或邮箱”：你的 FreshRSS 用户名。“密码”：API 密码。',
      ],
      note: 'FreshRSS 也有 Fever API（见下文），但用 Google Reader API 还能添加订阅源和文件夹。',
    },
    {
      id: 'greader', h: 'The Old Reader、BazQux 和其他支持 Google Reader API 的服务',
      kozue: [
        '“服务”：Google Reader API。',
        '“服务器 URL”：The Old Reader 用 `https://theoldreader.com`，BazQux 用 `https://bazqux.com`。',
        '“用户名或邮箱”和“密码”：你账号的信息。',
      ],
      note: 'Miniflux 也有这个 API：在 Miniflux 的“设置”→“集成”→“Google Reader”中启用，设置专用的用户名和密码，再填入你的 Miniflux 地址。不过配合 Miniflux 时，还是它自己的连接方式更好，功能更多。',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        '打开“偏好设置”→“开发者”，创建一个应用（名称随意，例如 Kozue）。',
        '复制它的 App ID 和 App Key。',
        '如果你用 Google 或 Apple 登录 Inoreader，请先为账号设置密码：Kozue 用邮箱和密码登录。',
      ],
      kozue: [
        '“服务”：Inoreader。“服务器 URL”可以留空。',
        '“用户名或邮箱”和“密码”：你 Inoreader 账号的信息。',
        '“App ID”和“App Key”：你应用的信息。',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        '如果还没装，请在你的 Nextcloud 上安装 News 应用。',
        '在“个人设置”→“安全”→“设备与会话”中，创建一个名为 Kozue 的应用密码。',
      ],
      kozue: [
        '“服务”：Nextcloud News。',
        '“服务器 URL”：你的 Nextcloud 主地址（例如 `https://cloud.example.com`）。',
        '“用户名或邮箱”：你的 Nextcloud 用户名。“密码”：应用密码。',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '“服务”：Feedbin。“服务器 URL”可以留空。',
        '“用户名或邮箱”和“密码”：你 Feedbin 账号的邮箱和密码。',
      ],
      note: 'Feedbin 提供全文。它的标签在 Kozue 中显示为文件夹。',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '“服务”：NewsBlur。除非你有自己的 NewsBlur 服务器，否则“服务器 URL”留空。',
        '“用户名或邮箱”和“密码”：你 NewsBlur 账号的信息。',
      ],
      note: 'NewsBlur 提供全文。',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        '在“偏好设置”中启用 API 访问并保存。',
      ],
      kozue: [
        '“服务”：Tiny Tiny RSS。',
        '“服务器 URL”：你打开 Tiny Tiny RSS 用的地址（例如 `https://example.com/tt-rss`）。',
        '“用户名或邮箱”和“密码”：你用户的信息。',
      ],
      note: '文件夹要在 Tiny Tiny RSS 的网页界面中创建和整理。',
    },
    {
      id: 'fever', h: 'Fever API（FreshRSS、Miniflux、Selfoss）',
      service: [
        'FreshRSS：使用与 Google Reader API 相同的 API 密码（见 FreshRSS）。',
        'Miniflux：在“设置”→“集成”→“Fever”中启用，并设置用户名和密码。',
      ],
      kozue: [
        '“服务”：Fever API。',
        '“服务器 URL”：FreshRSS 是以 `/api/fever.php` 结尾的地址；Miniflux 是以 `/fever/` 结尾的地址。',
        '“用户名或邮箱”和“密码”：Fever API 的信息。',
      ],
      note: 'Fever 只能阅读和标记：订阅源要在服务器上添加和删除，也无法从 Kozue 导入 OPML。如果你的服务器有其他 API，建议改用那个。',
    },
  ],
  troubleH: '连接不上时',
  trouble: [
    'Kozue 会告诉你发生了什么、该怎么做。最常见的情况：',
    '**密码无效：**FreshRSS 要用 API 密码，而不是网页登录密码；Nextcloud 最好用应用密码（如果你开启了两步验证，就必须用）。',
    '**“这个地址不是……”：**检查地址的结尾（`/api/greader.php`、`/api/fever.php`、`/fever/`）。Miniflux 不要加 `/v1`。',
    '**`http://`：**Kozue 只在你的家庭网络或 Tailscale 内使用 `http://`。在互联网上，地址必须是 `https://`。',
    '**证书无效：**已过期、自签名或属于其他名称。这种情况下 Kozue 不会发送你的密码。',
    '**Tailscale 或 VPN：**如果你的服务器在 Tailscale 上，请确认 Tailscale 已连接。使用 NordVPN 等 VPN 时，请把 Kozue 和 Tailscale 加入它的分离隧道（split tunneling）。',
  ],
  youtubeH: "YouTube 直播：API 密钥",
  youtube: {
    p: "你的 YouTube 频道开始直播时，Kozue 可以通知你。为此需要一个 YouTube API 密钥，免费且属于你自己：YouTube 的条款不允许，所以 Kozue 不会读取 YouTube 的网页。没有密钥时，你添加到“直播”的 YouTube 频道只是通往其页面的快捷方式。",
    steps: [
      "用你的 Google 账号登录 [Google Cloud Console](https://console.cloud.google.com/)，创建一个项目（例如“Kozue”）。不需要绑定银行卡。",
      "在“API 和服务”→“库”中搜索 **YouTube Data API v3**，然后点击“启用”。",
      "在“API 和服务”→“凭据”中点击“创建凭据”→“API 密钥”，复制密钥。",
      "建议：在该密钥的“API 限制”→“限制密钥”中，只选择 YouTube Data API v3。",
      "在 Kozue 中：“设置”→“阅读”→“YouTube API 密钥”，粘贴密钥后点击“保存密钥”。",
    ],
    note: "Google 每个项目每天提供 10,000 个单位，Kozue 每查询 50 个视频用掉 1 个：100 个频道每天约 4,000 个。Kozue 只看每个频道最新的 15 个视频，所以可能看不到几个月前开始的全天候直播。有密钥时也能用 @账号名添加频道；没有密钥时请使用频道 ID（YouTube 的“分享频道”→“复制频道 ID”）。密钥会加密保存在你的电脑上，只会发送给 Google。控制台的菜单名称可能因语言而不同。",
  },
  faqH: '常见问题',
  faq: [
    ['Kozue 免费吗？', '免费。在 Microsoft Store 和 GitHub 上都免费，没有广告，也没有应用内购买。'],
    ['我需要账号或服务器吗？', '不需要。选择“无需服务器”，Kozue 会把订阅源下载到你的电脑上。如果你已经在用订阅服务，连接之后就能读到和手机上一样的内容。'],
    ['能和手机或其他电脑同步吗？', '使用服务的话可以：已读状态、收藏和订阅源都在服务器上，所以连接同一账号的任何应用都能看到相同内容。不用服务器时，一切都只在这台电脑上。'],
    ['Kozue 会收集哪些数据？', '完全不收集。没有统计，也没有遥测，Kozue 不会自行发送任何东西。错误只记录在你的电脑上，只有你点击“发送到 GitHub…”时才会发送。详见[隐私政策]({privacy})。'],
    ['我的密码保存在哪里？', '保存在你的电脑上，由 Windows 加密。密码不会离开这台电脑，连设置备份里也没有。'],
    ['怎样把其他阅读器的订阅搬过来？', '在原来的阅读器中导出 OPML 文件。在 Kozue 中，可以在设置向导最后导入，或者之后到“设置”→“数据”→“订阅（OPML）”→“导入…”。'],
    ['能离线使用吗？', '能。使用服务时，Kozue 会在电脑上保留最多 1000 篇未读文章和所有收藏，离线时做的标记会在网络恢复后自动发送。不用服务器时，所有内容本来就在你的电脑上。'],
    ['怎样把 Kozue 搬到另一台电脑？', '在“设置”→“数据”→“Kozue 设置”中点击“导出…”，再到另一台电脑上点击“导入…”。密码不包含在文件里：Kozue 会再让你输入。使用服务时，订阅源已经在服务器上；不用服务器时，请另外导出 OPML。'],
    ['Store 版和 GitHub 版有什么区别？', '是同一个 Kozue。Store 版由 Microsoft 签名，会自动更新。GitHub 版（安装程序）从 0.40.0 起也会自动更新，可在「设置」→「数据」→「检查更新」中关闭。便携版只会提示有新版本。两者可以同时安装：各自分开保存数据。'],
    ['Windows 提示无法识别安装程序。安全吗？', 'GitHub 上的安装程序还没有签名，Windows 会对未签名的新应用显示警告。请点击“更多信息”→“仍要运行”。如果不想看到警告，请从 Microsoft Store 安装 Kozue。'],
    ['有键盘快捷键吗？', '很多：`j` 和 `k` 切换文章，空格键向下翻页，`m` 标为已读或未读，`t` 显示全文……在 Kozue 中按 `?` 可以查看全部。'],
    ['可以更改语言吗？', '可以，在“设置”→“外观”→“语言”中。Kozue 支持 13 种语言；“自动”会使用 Windows 的语言。'],
    ['使用它需要什么？', 'Windows 10（1809）或更高版本，64 位。'],
    ['我发现了错误或有个想法，在哪里反馈？', '在 [GitHub](https://github.com/kozue-app/kozue/issues)，或发邮件到 hello@kozue.app。如果 Kozue 出现错误，“设置”→“诊断”→“发送到 GitHub…”会帮你准备报告，不含你的地址和密码，发送前你可以先检查。'],
  ],
};
