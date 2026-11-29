# Flowpad

**A better place to write.**

Flowpad 1.0.0 is a Windows text editor built with Rust, Tauri 2, React, TypeScript, CodeMirror 6, Motion and Lucide. The editor, preview, sound synthesis and recovery storage run locally. Open a plain-text file, start typing in an untitled tab, or choose **File → Quick note** to keep a note in the local workspace.

[Download Flowpad 1.0.0 for Windows x64](docs/downloads/Flowpad_1.0.0_x64-setup.exe?raw=true)

![Flowpad editing a lakeshore packing list in its dark blue writing area](docs/assets/editor.png)

## What you can do with Flowpad

| When you want to | Use |
| --- | --- |
| Capture a thought without picking a folder | **File → Quick note** |
| Get back to a draft after restarting | Session recovery with cursor and scroll restoration |
| Write without the menus and tabs | **F11** for focus mode |
| Read a formatted draft beside its source | **View → Markdown preview** |
| Find a tool without remembering its shortcut | **Ctrl+Shift+P** for the command palette |
| Check length and reading time | Click the word count in the status bar |

## Installation

Run the Windows setup program in `src-tauri/target/release/bundle/nsis/`. The installer registers Flowpad as an available editor and creates its Start menu entry. Windows manages the default application. Right-click a text file, select **Open with → Choose another app → Flowpad → Always**. Remove Flowpad through Windows **Settings → Apps → Installed apps**.

The standalone application is `src-tauri/target/release/flowpad.exe`. Windows needs the Microsoft Edge WebView2 Evergreen Runtime. Install the runtime first on offline systems that lack it. The app itself needs no network connection. This build is unsigned.

## Development

Install Node.js 24 or newer, npm, the stable Rust MSVC toolchain, Visual Studio C++ Build Tools with the Windows SDK, and WebView2. From the project directory:

```powershell
npm ci
npm run tauri -- dev
```

Use `npm run dev` for the browser UI alone. Native file dialogs, file access and window controls require the desktop host.

```powershell
npm run lint
npm run typecheck
npm test
cargo test --manifest-path src-tauri/Cargo.toml
npm run build
npm run tauri -- build --bundles nsis
```

The Playwright test uses locally installed Microsoft Edge. With Flowpad closed, run `node tests/native-smoke.mjs` after building to exercise the release executable with temporary files and a separate WebView2 profile. The first build downloads dependencies and installer tooling. The release command generates both the executable and the installer.

## Editing and recovery

- Use **Ctrl+Shift+P** to find a command, **F11** to focus, **Ctrl+H** to replace, or click the word count for document statistics.
- File → Recent documents opens previously selected paths. Drop files onto the window or pass one or more filenames to the executable. A second invocation forwards files to the running window.
- Each open tab has its own editing history. Session snapshots preserve text, cursor position and vertical scroll. Undo history lasts for the running session.
- Recovery writes are debounced into local IndexedDB. Closing the window flushes the session. An abrupt termination can lose the latest edits within the configured recovery interval. Disabling session restoration still retains modified documents and quick notes.
- Saving an existing file verifies its content hash and replaces it through a temporary file in the same directory. If another application modifies the original, Flowpad reports the conflict. Use Save As to select another path or explicitly confirm replacement. Automatic disk saves are opt-in.
- Files support UTF-8 with or without a byte-order mark and UTF-16 LE/BE with a byte-order mark. Mixed line endings are normalized on save. Full documents are held in memory. This editor is intended for ordinary text files rather than multi-gigabyte logs.
- Markdown preview displays local text. Embedded HTML and remote images are excluded. Sound synthesis, font choices and all preferences are local to the Windows profile.



## Project website

The GitHub Pages site is in `docs/`. To publish it, push this project to your GitHub repository, open **Settings → Pages**, choose **Deploy from a branch**, and select the branch containing this README and the **/docs** folder. GitHub displays the site URL after deployment. The page uses relative links and includes the installer so the download works under a repository subpath.

For a new release, replace the installer in `docs/downloads/` and update its filename, version, and size on the page and in this README.
