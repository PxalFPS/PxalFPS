<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/wordmark-dark.svg">
    <img src="assets/wordmark-light.svg" width="100%" alt="PxalFPS">
  </picture>
</h1>

**I build Windows apps, many of them for people who play GTA V and FiveM.**

A clip cutter, a web browser written in Rust, weapon sound tools and PC tuning. Several of them touch game files or Windows settings, so they follow the same rule: back up first, and make it easy to undo.

You can download [Clipo](https://github.com/PxalFPS/clipo/releases/latest) and [SoundShift](https://github.com/PxalFPS/SoundShift/releases/latest) for Windows. The other projects are private for now, and I'll link them here as they come out.

## Selected work

### [Clipo](https://github.com/PxalFPS/clipo)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/clipo-dark.svg">
  <img src="assets/clipo-light.svg" width="100%" alt="Pixel drawing of a video timeline with three kept clips, hatched gaps and a playhead">
</picture>

A clip cutter for long recordings. Mark in, mark out and export without re-encoding. When a clip needs more, it can add smooth motion blur, change the frame rate up to 240 fps, or compress to fit a file size limit. It's a fork of [LosslessCut](https://github.com/mifi/lossless-cut) by Mikael Finstad, with a redesigned interface.

`TypeScript` `Electron` `FFmpeg`

### Orbit

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/orbit-dark.svg">
  <img src="assets/orbit-light.svg" width="100%" alt="Pixel drawing of five browser tabs with one lit and four asleep">
</picture>

A web browser for Windows 11. The window, tabs, toolbar and New Tab page are drawn natively with Direct2D. WebView2 only handles websites, and doesn't start until you visit one. Idle tabs go to sleep unless they're playing sound, downloading or holding something you typed.

`Rust` `Direct2D` `WebView2` `SQLite`

### [SoundShift](https://github.com/PxalFPS/SoundShift)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/soundshift-dark.svg">
  <img src="assets/soundshift-light.svg" width="100%" alt="Pixel drawing of one gunshot waveform being swapped for another">
</picture>

A FiveM sound pack manager. Import packs into a library, preview them, and switch with one click. Every install backs up the original files, checks each new one by hash, and rolls back if anything fails, even if the PC shuts down halfway.

`TypeScript` `Electron` `React`

## Also built

- **CoreBoost** scans a Windows PC for performance issues, explains each one, and applies only what you approve. `C#` `WPF` `SQLite`
- **PULSE** makes weapon sound packs for GTA V and FiveM, with a waveform editor and archive builder. Built with [CodeWalker](https://github.com/dexyfex/CodeWalker). `C#` `WPF`
- **PadDeck Pro** runs a Mirabox HSV 293S button pad from the Windows tray, with an editor built on [Bitfocus Companion](https://github.com/bitfocus/companion). `C#` `TypeScript`
