# What's new in Kozue

What changes in each version, since the first public one. The Microsoft Store updates Kozue on its own; the installer for each version is on [GitHub](https://github.com/kozue-app/kozue/releases).

## 0.45.1 · 12 Dec 2026

### Fixed
- If you opened an article right while the list was refreshing, it stayed open but not selected, and the keys (m, f, j…) didn't act on it.

## 0.45.0 · 12 Dec 2026

New articles are easy to spot, and the list stays put when it refreshes.

### Added
- “5 new above”: when articles arrive above what you are looking at in the list, a button appears that takes you to them. It only counts the ones you haven't seen yet, including those that arrive with an earlier date (some videos), and you don't need to turn on “Timeline position”.

### Fixed
- **Refreshing no longer moves the list**: if no article was open (or the open one was no longer in the list, as in “Unread” once it was read), it jumped back to the top, even when Kozue refreshed on its own. Now it stays on what you were looking at.
- Going back to the saved position and “Today” (S and D) take you to the exact article. Before, the list could end up a few articles further on.
- Deleting an account also deletes what Kozue kept about it on the PC: tags, links, filters, stations, channels, settings for each feed and positions. Before, it stayed there, and if it was the only account, the next one you added inherited it. The warning now says what gets deleted; with the “On this PC” account, also that its feeds and articles can't be recovered.
- When you delete the account in use and have others, Kozue switches to the next one. Before, it stayed on the deleted one.

## 0.44.0 · 4 Dec 2026

Accessibility: tested end to end with NVDA.

### Changed
- Enter moves forward one column and Esc goes back: in the sidebar, Enter opens the view and moves to the list; in the list, it moves to the article text. To open the article in the browser, o or v.
- m (and the read button or menu item) says “Marked as read” or “Marked as unread”, and refreshing (r, Shift+R or ↻) tells you when it starts and when it ends, with the unread count.

### Fixed
- With NVDA, j/k didn't move through the list (NVDA stayed in browse mode and took the letters as its own shortcuts) and there was no way to read the open article. Now the sidebar is a tree and the list a listbox: NVDA switches to focus mode on its own, the keys reach Kozue and the article is read in full (Insert+↓).
- With NVDA, when Kozue refreshes on its own or you mark an article as read, it no longer announces a nameless row or repeats the article.
- Screen readers hear “1003 unread” in the sidebar instead of a bare number, and “Unread” on the articles in the list you haven't read.
- Dialogs with a screen reader: each field reads its label (before, the placeholder or nothing), option groups are navigated with the arrow keys, the icon buttons have names and the help (?) is read shortcut by shortcut, each key with what it does.
- Screen readers read Kozue's notifications (before, none were heard).

## 0.43.0 · 2 Dec 2026

### Changed
- Offline with Google Reader accounts (FreshRSS, Inoreader, BazQux…): the background download no longer fetches all your unread and starred articles every time. It only asks for the list of articles, compares it with what is saved and downloads just what is new or has changed on the server since last time; what you read or unstarred on another device is updated without downloading it again. Less data and faster syncs.

## 0.42.0 · 1 Dec 2026

### Changed
- YouTube live streams, without reading YouTube's pages (its terms don't allow it): with a YouTube API key, free and yours (Settings → Reading → “YouTube API key”; how to get one, in the help on kozue.app), Kozue reads each channel's RSS feed and asks the API which ones are live. Without a key, the YouTube channels in Live are shortcuts to their page, like Twitch ones, and you add them with the channel ID instead of `@handle`.
- The privacy policy explains what is sent to the YouTube API if you enter a key.

## 0.41.0 · 1 Dec 2026

### Added
- Beta channel: “Try beta versions” (Settings → Data, off by default) makes Kozue also get test versions (X.Y.Z-beta.N), which come out on GitHub before the final version. It never goes back a version: if you turn it off, it stays on the beta until the next final version.
- In the help (`?`), “Feedback and suggestions” opens Kozue's Discussions on GitHub.

## 0.40.1 · 1 Dec 2026

### Added
- While Kozue downloads a new version, Settings → Data shows how far it has got: the percentage in the status and a progress bar.

## 0.40.0 · 1 Dec 2026

### Added
- Automatic updates: Kozue installed with `Kozue-Setup` checks for new versions when it opens and every 6 hours, downloads them in the background and installs them when it closes (or when you click “Restart now” in the notice). The portable version only lets you know and takes you to the download; the Microsoft Store version is still updated by the Store. You can turn it off in Settings → Data → “Check for updates”, where you'll also find the status and “Check now”.
- The privacy policy mentions the request to GitHub to check for updates.

## 0.39.0 · 30 Nov 2026

### Changed
- Twitch, without its API: Kozue no longer asks Twitch whether a channel is live, because it used an internal twitch.tv API that Twitch's terms don't allow for other apps (the official one requires signing in with Twitch). Twitch channels stay in Live as shortcuts: “Open the channel” (or double-click) opens it in its Kozue window or in the floating window, where you can see whether it's live. There's no longer a live notification or badge for Twitch.
- In the “On this PC” account, “twitch @channel” in “Add feed” adds the channel to Live. Twitch as a feed (added in 0.38.0) is gone: those feeds say the channel has to be added in Live.
- The privacy policy no longer lists requests to Twitch.
- YouTube: Kozue no longer touches the YouTube player from the inside, because YouTube's terms don't allow it. To move a video to the floating window at the same second and to pause it when something else plays, it uses the player's API. Over a YouTube video, the mouse pointer hides when YouTube decides, not after 4 s. A window with the YouTube website (a channel opened from Live) is muted when something else plays, and plays again when you go back to it.

### Fixed
- With Bionic Reading on, the “Floating window” button next to a YouTube video showed its text split and out of place.

## 0.38.0 · 30 Nov 2026

### Added
- Nostr without a server: in the “On this PC” account, Nostr authors (npub, nprofile, naddr or user@domain) can be followed without the kozue-nostr service. Kozue asks the relays for their articles directly (the usual ones and the ones the author announces) and shows them with their formatting.
- Twitch as a feed without a server: in the “On this PC” account, a Twitch channel (twitch @channel or the channel's address) can be followed without the Live service, with its live stream (🔴) and its latest videos. Its articles have “Watch the stream” or “Watch the video” (in a Kozue window), “Floating window” and “In the browser”: Twitch doesn't allow its player to be embedded inside Kozue. When you import the OPML of an account with a server, its Twitch channels come along too.
- Stations from their website: in “Add station or stream” you can enter the radio's website address (for example, bbradio.de). Kozue looks for the stream on the page and, if it isn't there, on Radio Browser (radio-browser.info), using only the station's name; if there are several stations, it lets you choose. The stream address still works as before.

### Changed
- The privacy policy now also covers Nostr relays, Twitch as a feed and Radio Browser.
- Settings → Reading: in the “On this PC” account, “Live service” and “Nostr service” no longer appear, since they aren't used there (Twitch and Nostr work without a server).
- Live: when you open a Twitch channel, Kozue asks right then whether it's streaming. Before, it relied on the last check (every 10 minutes), and a stream that had just started showed up as “Open the channel”.
- Live: double-clicking a Twitch channel opens it in its Kozue window, like “Watch the stream” (before, in the browser). Enter still opens it in the browser.
- Stations, Live channels (Twitch and the YouTube channels added with @channel) and filters now belong to each account: a new account starts clean. Before, all accounts shared them, even though they synced with each account's server. When you update, the accounts you already had keep a copy of what was there.

### Fixed
- Adding an “On this PC” account from Settings → Connection gave “t is not a function” and Kozue didn't switch to it (since 0.31.0; it worked from the setup wizard).

## 0.37.0 · 25 Nov 2026

### Added
- The license agreement (in English and Spanish) and the third-party license notices are installed next to Kozue.exe.

### Changed
- In the shortcuts help (?): Shift+click on the refresh button also asks Miniflux to refresh your feeds.

### Fixed
- The floating window for YouTube videos has its bar again, now above the video so it doesn't cover it: title, “Back to the article” and close. “Back to the article” always opens the video's article, even if you've moved on to another one and the list shows only unread, and brings the Kozue window to the front.

## 0.36.0 · 22 Nov 2026

### Added
- Kozue is on the [Microsoft Store](https://apps.microsoft.com/detail/9N1N12TKRVL7), for free. It has its own data folder, so it can sit alongside the GitHub version.

### Fixed
- With no account yet (on the welcome screen), an empty round button showed above the list.

## 0.35.0 · 18 Nov 2026

First public version.

### Changed
- Versions are published at [github.com/kozue-app/kozue](https://github.com/kozue-app/kozue/releases), where you can also open issues (or use “Send to GitHub…” in Settings → Diagnostics). The publisher shown in Windows (“Installed apps”) is now “Kozue”.

### Fixed
- Opening “Add feed” before the folders had loaded (or with no folders) left “New folder…” selected without the name field, and subscribing failed. The name field now shows right away.
