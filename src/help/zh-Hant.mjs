// kozue.app 說明（繁體中文，譯自 es.mjs）。「」中的名稱是本語言版 App 裡的名稱。
export default {
  nav: '說明',
  changes: '更新內容',
  title: '說明 · Kozue',
  description: '如何把 Kozue 連線到 Miniflux、FreshRSS、Inoreader、Feedbin、Nextcloud News、NewsBlur、Tiny Tiny RSS 或 Fever，或不用伺服器直接使用，以及常見問題解答。',
  h1: '說明',
  toc: '本頁內容',
  guidesH: '連線你的服務',
  guidesIntro: '第一次開啟 Kozue 時，它會問你使用哪個服務。之後要新增其他帳號：點側邊欄上方的「設定」按鈕，再選「連線」→「新增帳號」。你可以有多個帳號，點 Kozue 標誌即可切換。',
  inService: '在 {s} 中',
  inServer: '在你的伺服器上',
  inKozue: '在 Kozue 中',
  guides: [
    {
      id: 'local', h: '不需伺服器',
      p: 'Kozue 自己下載你的訂閱源，所有內容都存在你的電腦上。不必註冊任何東西。',
      kozue: [
        '選擇「不需伺服器」，再按「不用伺服器開始」。',
        '用側邊欄的 **+** 按鈕新增訂閱源：輸入訂閱源網址或網站網址都可以，Kozue 會找到它的訂閱源。',
        '如果你從其他閱讀器轉過來，用「匯入 OPML…」匯入訂閱。',
      ],
      note: '所有功能都能用，包括全文。唯一沒有的是與其他裝置同步：需要同步的話，請使用服務。',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        '開啟「設定」→「API 金鑰」，建立新金鑰（例如命名為 Kozue）。',
        '複製金鑰。',
      ],
      kozue: [
        '「服務」：Miniflux。',
        '「伺服器 URL」：你開啟 Miniflux 用的網址，不含 `/v1`（例如 `https://miniflux.example.com`）。',
        '「API 金鑰」：剛才複製的金鑰。',
      ],
      note: '搭配 Miniflux，所有功能都能用：全文、伺服器端搜尋，以及在你的電腦之間同步標籤、連結和篩選器。',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        '以管理員身分在「管理」→「驗證」中允許 API 存取。',
        '在你的個人資料中設定 API 密碼。它和登入網頁的密碼不同。',
      ],
      kozue: [
        '「服務」：Google Reader API。',
        '「伺服器 URL」：你的 FreshRSS 網址，結尾加上 `/api/greader.php`（例如 `https://freshrss.example.com/api/greader.php`）。FreshRSS 會在你的個人資料中顯示這個網址。',
        '「使用者名稱或電子郵件」：你的 FreshRSS 使用者名稱。「密碼」：API 密碼。',
      ],
      note: 'FreshRSS 也有 Fever API（見下文），但用 Google Reader API 還能新增訂閱源和資料夾。',
    },
    {
      id: 'greader', h: 'The Old Reader、BazQux 和其他支援 Google Reader API 的服務',
      kozue: [
        '「服務」：Google Reader API。',
        '「伺服器 URL」：The Old Reader 用 `https://theoldreader.com`，BazQux 用 `https://bazqux.com`。',
        '「使用者名稱或電子郵件」和「密碼」：你帳號的資料。',
      ],
      note: 'Miniflux 也有這個 API：在 Miniflux 的「設定」→「整合」→「Google Reader」中啟用，設定專用的使用者名稱和密碼，再填入你的 Miniflux 網址。不過搭配 Miniflux 時，還是它自己的連線方式比較好，功能更多。',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        '開啟「偏好設定」→「開發者」，建立一個 App（名稱隨意，例如 Kozue）。',
        '複製它的 App ID 和 App Key。',
        '如果你用 Google 或 Apple 登入 Inoreader，請先為帳號設定密碼：Kozue 用電子郵件和密碼登入。',
      ],
      kozue: [
        '「服務」：Inoreader。「伺服器 URL」可以留空。',
        '「使用者名稱或電子郵件」和「密碼」：你 Inoreader 帳號的資料。',
        '「App ID」和「App Key」：你 App 的資料。',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        '如果還沒裝，請在你的 Nextcloud 安裝 News App。',
        '在「個人設定」→「安全性」→「裝置與工作階段」中，建立名為 Kozue 的應用程式密碼。',
      ],
      kozue: [
        '「服務」：Nextcloud News。',
        '「伺服器 URL」：你的 Nextcloud 主網址（例如 `https://cloud.example.com`）。',
        '「使用者名稱或電子郵件」：你的 Nextcloud 使用者名稱。「密碼」：應用程式密碼。',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '「服務」：Feedbin。「伺服器 URL」可以留空。',
        '「使用者名稱或電子郵件」和「密碼」：你 Feedbin 帳號的電子郵件和密碼。',
      ],
      note: 'Feedbin 提供全文。它的標籤在 Kozue 中會顯示為資料夾。',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '「服務」：NewsBlur。除非你有自己的 NewsBlur 伺服器，否則「伺服器 URL」留空。',
        '「使用者名稱或電子郵件」和「密碼」：你 NewsBlur 帳號的資料。',
      ],
      note: 'NewsBlur 提供全文。',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        '在「偏好設定」中啟用 API 存取並儲存。',
      ],
      kozue: [
        '「服務」：Tiny Tiny RSS。',
        '「伺服器 URL」：你開啟 Tiny Tiny RSS 用的網址（例如 `https://example.com/tt-rss`）。',
        '「使用者名稱或電子郵件」和「密碼」：你使用者的資料。',
      ],
      note: '資料夾要在 Tiny Tiny RSS 的網頁介面中建立和整理。',
    },
    {
      id: 'fever', h: 'Fever API（FreshRSS、Miniflux、Selfoss）',
      service: [
        'FreshRSS：使用與 Google Reader API 相同的 API 密碼（見 FreshRSS）。',
        'Miniflux：在「設定」→「整合」→「Fever」中啟用，並設定使用者名稱和密碼。',
      ],
      kozue: [
        '「服務」：Fever API。',
        '「伺服器 URL」：FreshRSS 是結尾為 `/api/fever.php` 的網址；Miniflux 是結尾為 `/fever/` 的網址。',
        '「使用者名稱或電子郵件」和「密碼」：Fever API 的資料。',
      ],
      note: 'Fever 只能閱讀和標記：訂閱源要在伺服器上新增和刪除，也無法從 Kozue 匯入 OPML。如果你的伺服器有其他 API，建議改用那個。',
    },
  ],
  troubleH: '無法連線時',
  trouble: [
    'Kozue 會告訴你發生了什麼、該怎麼做。最常見的情況：',
    '**密碼無效：**FreshRSS 要用 API 密碼，不是網頁登入密碼；Nextcloud 最好用應用程式密碼（如果你啟用了兩步驟驗證，就一定要用）。',
    '**「這個網址不是……」：**檢查網址的結尾（`/api/greader.php`、`/api/fever.php`、`/fever/`）。Miniflux 不要加 `/v1`。',
    '**`http://`：**Kozue 只在你的家用網路或 Tailscale 內使用 `http://`。在網際網路上，網址必須是 `https://`。',
    '**憑證無效：**已過期、自行簽署或屬於其他名稱。這種情況下 Kozue 不會送出你的密碼。',
    '**Tailscale 或 VPN：**如果你的伺服器在 Tailscale 上，請確認 Tailscale 已連線。使用 NordVPN 等 VPN 時，請把 Kozue 和 Tailscale 加入它的分割通道（split tunneling）。',
  ],
  youtubeH: "YouTube 直播：API 金鑰",
  youtube: {
    p: "你的 YouTube 頻道開始直播時，Kozue 可以通知你。為此需要一把 YouTube API 金鑰，免費且屬於你自己：YouTube 的條款不允許，所以 Kozue 不會讀取 YouTube 的網頁。沒有金鑰時，你加入「直播」的 YouTube 頻道只是通往其頁面的捷徑。",
    steps: [
      "用你的 Google 帳戶登入 [Google Cloud Console](https://console.cloud.google.com/)，建立一個專案（例如「Kozue」）。不需要綁定信用卡。",
      "在「API 和服務」→「程式庫」搜尋 **YouTube Data API v3**，然後按「啟用」。",
      "在「API 和服務」→「憑證」按「建立憑證」→「API 金鑰」，複製金鑰。",
      "建議：在該金鑰的「API 限制」→「限制金鑰」中，只選擇 YouTube Data API v3。",
      "在 Kozue：「設定」→「閱讀」→「YouTube API 金鑰」，貼上金鑰後按「儲存金鑰」。",
    ],
    note: "Google 每個專案每天提供 10,000 個單位，Kozue 每查詢 50 部影片用掉 1 個：100 個頻道每天約 4,000 個。Kozue 只看每個頻道最新的 15 部影片，所以可能看不到幾個月前開始的全天候直播。有金鑰時也能用 @帳號代碼加入頻道；沒有金鑰時請使用頻道 ID（YouTube 的「分享頻道」→「複製頻道 ID」）。金鑰會加密儲存在你的電腦上，只會傳送給 Google。主控台的選單名稱可能因語言而不同。",
  },
  faqH: '常見問題',
  faq: [
    ['Kozue 是免費的嗎？', '是的。在 Microsoft Store 和 GitHub 上都免費，沒有廣告，也沒有 App 內購買。'],
    ['我需要帳號或伺服器嗎？', '不需要。選「不需伺服器」，Kozue 會把訂閱源下載到你的電腦。如果你已經在用訂閱服務，連線之後就能讀到和手機上一樣的內容。'],
    ['可以和手機或其他電腦同步嗎？', '使用服務的話可以：已讀狀態、收藏和訂閱源都在伺服器上，所以連到同一個帳號的任何 App 都看得到相同內容。不用伺服器時，一切都只在這台電腦上。'],
    ['Kozue 會收集哪些資料？', '完全不收集。沒有統計也沒有遙測，Kozue 不會自行傳送任何東西。錯誤只記錄在你的電腦上，只有你按下「傳送到 GitHub…」時才會送出。詳見[隱私權政策]({privacy})。'],
    ['我的密碼存在哪裡？', '存在你的電腦上，由 Windows 加密。密碼不會離開這台電腦，連設定備份裡也沒有。'],
    ['怎麼把其他閱讀器的訂閱搬過來？', '在原本的閱讀器匯出 OPML 檔。在 Kozue 中，可以在設定精靈最後匯入，或之後到「設定」→「資料」→「訂閱（OPML）」→「匯入…」。'],
    ['可以離線使用嗎？', '可以。使用服務時，Kozue 會在電腦上保留最多 1000 篇未讀文章和所有收藏，離線時做的標記會在恢復連線後自動送出。不用伺服器時，所有內容本來就在你的電腦上。'],
    ['怎麼把 Kozue 搬到另一台電腦？', '在「設定」→「資料」→「Kozue 設定」按「匯出…」，再到另一台電腦按「匯入…」。密碼不會包含在檔案裡：Kozue 會再請你輸入。使用服務時，訂閱源已經在伺服器上；不用伺服器時，請另外匯出 OPML。'],
    ['Store 版和 GitHub 版有什麼不同？', '是同一個 Kozue。Store 版由 Microsoft 簽署，會自動更新。GitHub 版（安裝程式）從 0.40.0 起也會自動更新，可在「設定」→「資料」→「檢查更新」中關閉。可攜版只會提示有新版本。兩者可以同時安裝：各自分開保存資料。'],
    ['Windows 說無法辨識安裝程式。安全嗎？', 'GitHub 上的安裝程式還沒有簽署，Windows 對沒有簽署的新 App 會顯示警告。請按「其他資訊」→「仍要執行」。如果不想看到警告，請從 Microsoft Store 安裝 Kozue。'],
    ['有鍵盤快速鍵嗎？', '很多：`j` 和 `k` 切換文章，空白鍵往下捲，`m` 標為已讀或未讀，`t` 顯示全文……在 Kozue 中按 `?` 可以看到全部。'],
    ['可以變更語言嗎？', '可以，在「設定」→「外觀」→「語言」。Kozue 支援 13 種語言；「自動」會使用 Windows 的語言。'],
    ['使用它需要什麼？', 'Windows 10（1809）或更新版本，64 位元。'],
    ['我發現了錯誤或有個點子，要在哪裡回報？', '在 [GitHub](https://github.com/kozue-app/kozue/issues)，或寫信到 hello@kozue.app。如果 Kozue 發生錯誤，「設定」→「診斷」→「傳送到 GitHub…」會幫你準備報告，不含你的網址和密碼，你可以在送出前先檢查。'],
  ],
};
