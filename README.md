<p align="center">
  <img src="Flowpad%20App%20Logo%20Lockup.png" width="650" alt="Flowpad Logo">
</p>

<h3 align="center">Your everyday Notepad. Reimagined.</h3>

<p align="center">
  A better place to write.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue">
  <img src="https://img.shields.io/badge/platform-Windows-0078D4">
  <img src="https://img.shields.io/badge/built%20with-Rust-orange">
  <img src="https://img.shields.io/badge/price-Free-success">
</p>

---

# 📝 Flowpad

### Your everyday Notepad. Reimagined.

**A better place to write.**

Flowpad is a free, modern alternative to Windows Notepad, rebuilt with Rust to deliver a clean, responsive, and satisfying writing experience.

Everything you love about traditional Notepad, with a sleek dark-blue interface, smooth animations, useful new features, and no unnecessary clutter.

No accounts. No subscriptions. No distractions.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Platform](https://img.shields.io/badge/platform-Windows%20x64-0078D4)
![Rust](https://img.shields.io/badge/built%20with-Rust-orange)
![Offline](https://img.shields.io/badge/offline-supported-success)
![Price](https://img.shields.io/badge/price-free-success)

## 📥 Download

**[Download Flowpad 1.0.0 for Windows](docs/downloads/Flowpad_1.0.0_x64-setup.exe?raw=true)**

Available for Windows x64.

Simply download, install, and start writing.

---

## ✨ Meet Flowpad

![Flowpad Editor](docs/assets/editor.png)

Flowpad takes the simplicity of Windows Notepad and gives it a modern upgrade.

Whether you're writing notes, saving ideas, editing text files, drafting lyrics, or simply making a quick to-do list, Flowpad gives you a beautiful space to do it.

## 🚀 Features

| Feature | Description |
| --- | --- |
| 🎨 Modern Design | A sleek dark-blue interface with minimal distractions. |
| ✨ Smooth Animations | Polished transitions and satisfying interactions. |
| 📝 Responsive Typing | A smooth, customizable writing experience. |
| 📑 Multiple Tabs | Work on multiple documents at once. |
| 💾 Automatic Recovery | Recover unfinished documents after restarting. |
| ⚡ Quick Notes | Capture thoughts without creating a file. |
| 🎯 Focus Mode | Hide distractions and concentrate on writing. |
| 🔍 Find & Replace | Quickly search and edit your documents. |
| 📄 Markdown Preview | View formatted Markdown beside your text. |
| 🎵 Typing Sounds | Optional satisfying typing sound effects. |
| 📊 Writing Statistics | Track words, characters, and reading time. |
| ⌨️ Command Palette | Quickly access commands and tools. |
| 🔒 Offline & Private | Your documents and preferences stay on your device. |

## 💙 Why Flowpad?

Windows Notepad is simple. That's what makes it great.

Flowpad keeps that simplicity while improving the overall experience.

- Modern, minimalistic design.
- Built with Rust and Tauri.
- Smooth and satisfying animations.
- Customizable writing experience.
- No unnecessary dashboards or complicated tools.
- No account or internet connection required.

Flowpad isn't trying to become another complicated productivity app.

**It's simply a better Notepad.**

## 💻 Installation

1. Download the latest Windows installer.
2. Run the setup file.
3. Open Flowpad from your Start menu.
4. Start writing!

### Make Flowpad your default Notepad

1. Right-click any `.txt` file.
2. Select **Open with → Choose another app**.
3. Select **Flowpad**.
4. Choose **Always**.

Flowpad can now open your text files by default, without removing the original Windows Notepad.

**Note:** Flowpad 1.0.0 is currently unsigned, so Windows may display a security warning. Microsoft Edge WebView2 Runtime is required.

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl + Shift + P | Command palette |
| Ctrl + H | Find and replace |
| F11 | Focus mode |
| Click word count | Document statistics |

## 🔐 Your Text. Your Device.

Flowpad is designed to work entirely offline.

Your documents, quick notes, preferences, and recovery data are stored locally. No account is required, and your writing is not uploaded to a cloud service.

Automatic disk saving is optional, and Flowpad checks for external file changes before overwriting existing documents.

## 🛠️ Built With

Flowpad combines native Rust functionality with modern interface technologies.

- **Rust** — Native backend and file management.
- **Tauri 2** — Desktop application framework.
- **React** — User interface.
- **TypeScript** — Application logic.
- **CodeMirror 6** — Text editing engine.
- **Motion** — Smooth interface animations.
- **Lucide** — Clean, modern icons.

## 👨‍💻 Development

### Requirements

- Node.js 24 or newer
- npm
- Rust stable MSVC toolchain
- Visual Studio C++ Build Tools
- Windows SDK
- Microsoft Edge WebView2 Runtime

### Run Locally

```powershell
npm ci
npm run tauri -- dev
```

### Build for Windows

```powershell
npm run tauri -- build --bundles nsis
```

The generated installer can be found in:

```
src-tauri/target/release/bundle/nsis/
```

### Testing

```powershell
npm run lint
npm run typecheck
npm test
cargo test --manifest-path src-tauri/Cargo.toml
npm run build
```

After building, close Flowpad and run the native smoke test:

```powershell
node tests/native-smoke.mjs
```

## 📋 Technical Notes

- Supports UTF-8 and BOM-marked UTF-16 text files.
- Restores document text, cursor position, and scroll position.
- Protects against accidental overwriting of externally modified files.
- Recovery snapshots are saved locally using IndexedDB.
- Unexpected termination may lose edits made within the latest recovery interval.
- Designed for everyday text editing rather than multi-gigabyte files.

## 🌐 Project Website

The official Flowpad website is located in the `docs/` directory and can be hosted using GitHub Pages.

## 📦 Current Release

**Flowpad 1.0.0**

The beginning of a better everyday writing experience.

Have a suggestion, found a bug, or want to request a feature? Open an issue on this repository.

---

**Flowpad**

Your everyday Notepad. Reimagined.

*Simple. Smooth. Yours.*

Made with Rust. Built for everyday use.
