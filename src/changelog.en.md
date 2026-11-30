# What's new in Kozue

What changes in each version, since the first public one. The Microsoft Store updates Kozue on its own; the installer for each version is on [GitHub](https://github.com/kozue-app/kozue/releases).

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
