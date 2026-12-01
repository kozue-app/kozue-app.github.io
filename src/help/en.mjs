// kozue.app help in English (translated from es.mjs). Names in “” are the app's own labels in this language.
export default {
  nav: 'Help',
  changes: 'What\'s new',
  title: 'Help · Kozue',
  description: 'How to connect Kozue to Miniflux, FreshRSS, Inoreader, Feedbin, Nextcloud News, NewsBlur, Tiny Tiny RSS or Fever, or use it without a server, plus answers to common questions.',
  h1: 'Help',
  toc: 'On this page',
  guidesH: 'Connect your service',
  guidesIntro: 'The first time you open Kozue, it asks which service you use. To add another account later, click the “Settings” button at the top of the sidebar, then “Connection” → “Add account”. You can have several and switch between them by clicking the Kozue logo.',
  inService: 'In {s}',
  inServer: 'On your server',
  inKozue: 'In Kozue',
  guides: [
    {
      id: 'local', h: 'No server',
      p: 'Kozue downloads your feeds itself and keeps everything on your PC. You don\'t need to sign up for anything.',
      kozue: [
        'Choose “No server” and click “Start without a server”.',
        'Add feeds with the **+** button in the sidebar: either the feed address or the website address works, and Kozue finds its feed.',
        'Coming from another reader? Import your subscriptions with “Import OPML…”.',
      ],
      note: 'Everything works, including full text. The only thing missing is sync with other devices: for that, use a service.',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        'Open “Settings” → “API Keys” and create a new key (for example, named Kozue).',
        'Copy the key.',
      ],
      kozue: [
        '“Service”: Miniflux.',
        '“Server URL”: the address you use to open Miniflux, without `/v1` (for example, `https://miniflux.example.com`).',
        '“API key”: the key you just copied.',
      ],
      note: 'Everything works with Miniflux: full text, server-side search, and syncing your tags, links and filters between your PCs.',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        'As an administrator, in “Administration” → “Authentication”, allow API access.',
        'In your profile, set an API password. It\'s different from the one you use to log in on the web.',
      ],
      kozue: [
        '“Service”: Google Reader API.',
        '“Server URL”: your FreshRSS address ending in `/api/greader.php` (for example, `https://freshrss.example.com/api/greader.php`). FreshRSS shows it in your profile.',
        '“Username or email”: your FreshRSS username. “Password”: the API password.',
      ],
      note: 'FreshRSS also has a Fever API (see below), but with the Google Reader API you can also add feeds and folders.',
    },
    {
      id: 'greader', h: 'The Old Reader, BazQux and others with the Google Reader API',
      kozue: [
        '“Service”: Google Reader API.',
        '“Server URL”: `https://theoldreader.com` for The Old Reader or `https://bazqux.com` for BazQux.',
        '“Username or email” and “Password”: those of your account.',
      ],
      note: 'Miniflux has this API too: turn it on in Miniflux under “Settings” → “Integrations” → “Google Reader”, with its own username and password, and use your Miniflux address. Even so, Miniflux\'s own connection is better: it has more features.',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        'Open “Preferences” → “Developer” and create an app (any name, for example Kozue).',
        'Copy its App ID and App Key.',
        'If you sign in to Inoreader with Google or Apple, set a password for your account first: Kozue signs in with email and password.',
      ],
      kozue: [
        '“Service”: Inoreader. “Server URL” can stay empty.',
        '“Username or email” and “Password”: those of your Inoreader account.',
        '“App ID” and “App Key”: those of your app.',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        'Install the News app on your Nextcloud, if you haven\'t already.',
        'In “Personal settings” → “Security” → “Devices & sessions”, create an app password named Kozue.',
      ],
      kozue: [
        '“Service”: Nextcloud News.',
        '“Server URL”: the main address of your Nextcloud (for example, `https://cloud.example.com`).',
        '“Username or email”: your Nextcloud username. “Password”: the app password.',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '“Service”: Feedbin. “Server URL” can stay empty.',
        '“Username or email” and “Password”: the email and password of your Feedbin account.',
      ],
      note: 'Feedbin offers full text. Its tags show up in Kozue as folders.',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '“Service”: NewsBlur. Leave “Server URL” empty, unless you run your own NewsBlur server.',
        '“Username or email” and “Password”: those of your NewsBlur account.',
      ],
      note: 'NewsBlur offers full text.',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        'In “Preferences”, turn on “Enable API” and save.',
      ],
      kozue: [
        '“Service”: Tiny Tiny RSS.',
        '“Server URL”: the address you use to open Tiny Tiny RSS (for example, `https://example.com/tt-rss`).',
        '“Username or email” and “Password”: those of your user.',
      ],
      note: 'Folders are created and arranged in the Tiny Tiny RSS web interface.',
    },
    {
      id: 'fever', h: 'Fever API (FreshRSS, Miniflux, Selfoss)',
      service: [
        'FreshRSS: use the same API password as for the Google Reader API (see FreshRSS).',
        'Miniflux: in “Settings” → “Integrations” → “Fever”, turn it on and set a username and password.',
      ],
      kozue: [
        '“Service”: Fever API.',
        '“Server URL”: in FreshRSS, the address ending in `/api/fever.php`; in Miniflux, ending in `/fever/`.',
        '“Username or email” and “Password”: those of the Fever API.',
      ],
      note: 'Fever only lets you read and mark: feeds are added and removed on the server, and you can\'t import an OPML file from Kozue. If your server has another API, use that one instead.',
    },
  ],
  troubleH: 'If it won\'t connect',
  trouble: [
    'Kozue tells you what happened and what to do. The most common cases:',
    '**Invalid password:** FreshRSS needs the API password, not the web one; for Nextcloud, an app password is best (and required if you use two-step verification).',
    '**“That address isn\'t…”:** check the end of the address (`/api/greader.php`, `/api/fever.php`, `/fever/`). For Miniflux, without `/v1`.',
    '**`http://`:** Kozue only uses `http://` inside your home network or Tailscale. On the internet, the address must be `https://`.',
    '**Invalid certificate:** expired, self-signed or issued for another name. Kozue won\'t send your password that way.',
    '**Tailscale or a VPN:** if your server is on Tailscale, check that Tailscale is connected. With a VPN such as NordVPN, add Kozue and Tailscale to its split tunneling.',
  ],
  youtubeH: "YouTube live streams: the API key",
  youtube: {
    p: "Kozue can tell you when your YouTube channels go live. For that it needs a YouTube API key, which is free and yours: Kozue doesn't read YouTube's pages, because its terms don't allow it. Without a key, the YouTube channels you add to Live are shortcuts to their page.",
    steps: [
      "Go to [Google Cloud Console](https://console.cloud.google.com/) with your Google account and create a project (for example, “Kozue”). No card is needed.",
      "In “APIs & Services” → “Library”, search for **YouTube Data API v3** and click “Enable”.",
      "In “APIs & Services” → “Credentials”, click “Create credentials” → “API key” and copy the key.",
      "Recommended: on that key, “API restrictions” → “Restrict key”, and pick only YouTube Data API v3.",
      "In Kozue: “Settings” → “Reading” → “YouTube API key”. Paste the key and click “Save key”.",
    ],
    note: "Google gives 10,000 units a day per project, and Kozue spends one for every 50 videos it looks up: with 100 channels, about 4,000 a day. Kozue looks at each channel's latest 15 videos, so it may miss a non-stop stream that started months ago. With the key you can also add channels by their @handle; without it, use the channel ID (on YouTube, “Share channel” → “Copy channel ID”). The key is stored encrypted on your PC and is only sent to Google.",
  },
  faqH: 'Frequently asked questions',
  faq: [
    ['Is Kozue free?', 'Yes. Free on the Microsoft Store and on GitHub, with no ads and no in-app purchases.'],
    ['Do I need an account or a server?', 'No. With “No server”, Kozue downloads your feeds on your PC. If you already use a feed service, connect it and you\'ll read the same as on your phone.'],
    ['Does it sync with my phone or other PCs?', 'With a service, yes: what you\'ve read, your favorites and your feeds live on the server, so any app connected to that account sees the same. Without a server, everything stays on this PC.'],
    ['What data does Kozue collect?', 'None. There are no analytics or telemetry, and Kozue never sends anything on its own. Errors are logged only on your PC, and they\'re sent only if you click “Send to GitHub…”. More in the [privacy policy]({privacy}).'],
    ['Where are my passwords stored?', 'On your PC, encrypted by Windows. They never leave it, not even in the settings backup.'],
    ['How do I bring my subscriptions from another reader?', 'Export an OPML file from your old reader. In Kozue, import it at the end of the setup, or later in “Settings” → “Data” → “Subscriptions (OPML)” → “Import…”.'],
    ['Does it work offline?', 'Yes. With a service, Kozue keeps up to 1,000 unread articles and all your favorites on your PC, and what you mark while offline is sent when you\'re back online. Without a server, everything is already on your PC.'],
    ['How do I move Kozue to another PC?', 'In “Settings” → “Data” → “Kozue settings”, click “Export…”, and on the other PC, “Import…”. Passwords don\'t travel in the file: Kozue will ask you for them. With a service, your feeds are already on the server; without a server, export them as OPML too.'],
    ['What\'s the difference between the Store version and the GitHub version?', 'It\'s the same Kozue. The Store version is signed by Microsoft and updates itself. The GitHub version (the installer) also updates itself since 0.40.0; you can turn this off in “Settings” → “Data” → “Check for updates”. The portable version only lets you know when there’s a new version. Both can be installed at once: each keeps its data separately.'],
    ['Windows says the installer isn\'t recognized. Is it safe?', 'The GitHub installer isn\'t signed yet, and Windows warns about new unsigned apps. Click “More info” → “Run anyway”. If you\'d rather avoid the warning, install Kozue from the Microsoft Store.'],
    ['Does it have keyboard shortcuts?', 'Lots: `j` and `k` to move between articles, Space to scroll, `m` for read or unread, `t` for full text… Press `?` in Kozue to see them all.'],
    ['Can I change the language?', 'Yes, in “Settings” → “Appearance” → “Language”. Kozue comes in 13 languages; “Automatic” uses your Windows language.'],
    ['What do I need to run it?', 'Windows 10 (1809) or later, 64-bit.'],
    ['I found a bug or have an idea. Where do I tell you?', 'On [GitHub](https://github.com/kozue-app/kozue/issues), or by writing to hello@kozue.app. If Kozue hit an error, “Settings” → “Diagnostics” → “Send to GitHub…” prepares the report, without your addresses or passwords, and you review it before sending.'],
  ],
};
