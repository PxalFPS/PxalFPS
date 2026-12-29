<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/wordmark-dark.svg">
    <img src="assets/wordmark-light.svg" width="100%" alt="PxalFPS">
  </picture>
</h1>

**I build Windows apps. The newest are Orbit, a small, dark web browser, and Sonify, a Spotify player. Both are written in Rust.**

I also make a clip cutter, FiveM sound tools and PC tuning apps. The ones that change game files or Windows settings back up first and make it easy to undo.

[Orbit](https://github.com/PxalFPS/Orbit), [Clipo](https://github.com/PxalFPS/clipo), [Sonify](https://github.com/PxalFPS/Sonify) and [SoundShift](https://github.com/PxalFPS/SoundShift) are free to download for Windows. The rest are private for now, and I'll link them here as they come out.

## [Orbit](https://github.com/PxalFPS/Orbit)

<a href="https://github.com/PxalFPS/Orbit/releases/download/v0.6.1/Orbit-launch-4K60.mp4"><img src="assets/orbit-launch.webp" width="100%" alt="Orbit's launch video: the browser window, a search, a website scrolling and the background changing colour"></a>

A web browser with its window, tabs and menus drawn straight by Windows, so there's no web page pretending to be an app. It blocks ads, keeps your passwords encrypted on your PC, runs Chrome extensions and puts idle tabs to sleep. Websites run in WebView2, which only starts when you open one.

`Rust` `Direct2D` `WebView2` `SQLite`

<a href="https://github.com/PxalFPS/Orbit/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/download-dark.svg"><img src="assets/download-light.svg" height="40" alt="Download Orbit"></picture></a> <a href="https://github.com/PxalFPS/Orbit/releases/download/v0.6.1/Orbit-launch-4K60.mp4"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/watch-dark.svg"><img src="assets/watch-light.svg" height="40" alt="Watch the Orbit launch video in 4K, with sound"></picture></a>

## [Clipo](https://github.com/PxalFPS/clipo)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/clipo-dark.svg">
  <img src="assets/clipo-light.svg" width="100%" alt="Pixel drawing of a video timeline with three kept clips, hatched gaps and a playhead">
</picture>

A clip cutter for long recordings. Mark in, mark out and export without re-encoding. When a clip needs more, it can add smooth motion blur, change the frame rate up to 240 fps, or compress to fit a file size limit. It's a fork of [LosslessCut](https://github.com/mifi/lossless-cut) by Mikael Finstad, with a redesigned interface.

`TypeScript` `Electron` `FFmpeg`

<a href="https://github.com/PxalFPS/clipo/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/download-dark.svg"><img src="assets/download-light.svg" height="40" alt="Download Clipo"></picture></a>

## [Sonify](https://github.com/PxalFPS/Sonify)

<a href="https://github.com/PxalFPS/Sonify/releases/download/v0.1.1/Sonify-launch-4K60.mp4"><img src="assets/sonify-launch.webp" width="100%" alt="Sonify's launch video: the logo, the app window, the command palette, colour themes and the mini player"></a>

A desktop player for Spotify, drawn straight by your graphics card. Press `Ctrl+K` to reach any song, playlist or setting, pick from nineteen colour themes, and play on your PC or on another device through Spotify Connect. It needs Spotify Premium. It's built on [Spotifast](https://github.com/crmne/spotifast) by Carmine Paolino, and isn't made or endorsed by Spotify.

`Rust` `egui`

<a href="https://github.com/PxalFPS/Sonify/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/download-dark.svg"><img src="assets/download-light.svg" height="40" alt="Download Sonify"></picture></a> <a href="https://github.com/PxalFPS/Sonify/releases/download/v0.1.1/Sonify-launch-4K60.mp4"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/watch-dark.svg"><img src="assets/watch-light.svg" height="40" alt="Watch the Sonify launch video in 4K, with sound"></picture></a>

## [SoundShift](https://github.com/PxalFPS/SoundShift)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/soundshift-dark.svg">
  <img src="assets/soundshift-light.svg" width="100%" alt="Pixel drawing of one gunshot waveform being swapped for another">
</picture>

A FiveM sound pack manager. Import packs into a library, preview them, and switch with one click. Every install backs up the original files, checks each new one by hash, and rolls back if anything fails, even if the PC shuts down halfway.

`TypeScript` `Electron` `React`

<a href="https://github.com/PxalFPS/SoundShift/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/download-dark.svg"><img src="assets/download-light.svg" height="40" alt="Download SoundShift"></picture></a>

## Also built

- **CoreBoost** scans a Windows PC for performance issues, explains each one, and applies only what you approve. `C#` `WPF` `SQLite`
- **PULSE** makes weapon sound packs for GTA V and FiveM, with a waveform editor and archive builder. Built with [CodeWalker](https://github.com/dexyfex/CodeWalker). `C#` `WPF`
- **PadDeck Pro** runs a Mirabox HSV 293S button pad from the Windows tray, with an editor built on [Bitfocus Companion](https://github.com/bitfocus/companion). `C#` `TypeScript`
