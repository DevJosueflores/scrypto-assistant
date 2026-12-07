<p align="center">
  <img src="assets/logo.png" alt="Scrypto Assistant logo" width="128" height="128" />
</p>

<h1 align="center">Scrypto Assistant</h1>

<p align="center">
  <strong>Write Scrypto smart contracts faster in VS Code.</strong><br />
  Syntax highlighting, ready-made snippets and one-click build/test commands for Scrypto on Radix.
</p>

<p align="center">
  <a href="https://github.com/DevJosueflores/scrypto-assistant/releases"><img src="https://img.shields.io/badge/version-0.1.0-blue" alt="Version 0.1.0" /></a>
  <img src="https://img.shields.io/badge/VS%20Code-%5E1.85.0-blue" alt="VS Code ^1.85.0" />
  <img src="https://img.shields.io/badge/Scrypto-Radix-052CC0" alt="Scrypto on Radix" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License MIT" />
</p>

## 👀 Preview

![Scrypto Assistant — write Scrypto smart contracts faster in VS Code](assets/preview-banner.png)

> Want the full visual tour? Open the interactive presentation in this repo: **[docs/presentation.html](docs/presentation.html)** — it shows the editor mockup, every command and snippet, and the install steps.

## ✨ Features

- **Syntax highlighting** for Scrypto/Rust files (`.rs`): keywords, macros (`blueprint!`, `metadata!`, ...), Scrypto types (`Bucket`, `Vault`, `ResourceManager`, `Decimal`, ...), strings, numbers and comments.
- **9 snippets** for the most common Scrypto patterns:
  - `scrypto-blueprint` — blueprint skeleton with `instantiate`, `deposit` and `withdraw`
  - `scrypto-instantiate` — instantiate a blueprint component
  - `scrypto-deposit` / `scrypto-withdraw` — move buckets in and out of vaults
  - `scrypto-fungible` — create a fungible token with initial supply
  - `scrypto-mint` / `scrypto-burn` — mint and burn tokens
  - `scrypto-access-rule` / `scrypto-access-allow-all` — access rules (badge-gated or open)
  - `scrypto-test` — test skeleton with `LedgerSimulator`
- **Commands** (Command Palette, `Ctrl+Shift+P` / `Cmd+Shift+P`):

  | Command | What it does |
  | --- | --- |
  | `Scrypto: New Blueprint` | Creates a `src/<name>.rs` file with a ready blueprint |
  | `Scrypto: New Project` | Runs `scrypto new-package <name>` in the integrated terminal |
  | `Scrypto: Build (scrypto build)` | Runs `scrypto build` in the integrated terminal |
  | `Scrypto: Test (scrypto test)` | Runs `scrypto test` in the integrated terminal |

- **Language support**: bracket matching and `//` / `/* */` comments for `.rs` files, and a clear warning (with a link to the install docs) when the Scrypto CLI is not installed.

> Scrypto is the smart-contract language of Radix, based on Rust. This extension does not replace the Scrypto CLI — it makes it easier to use.

## 📦 Install

### Option 1 — From a VSIX file (available now)

1. Download the `.vsix` file from the [Releases](https://github.com/DevJosueflores/scrypto-assistant/releases) page.
2. In VS Code: **Extensions** → `...` → **Install from VSIX...** → select the file.
3. Open a Scrypto project folder (a `.rs` file) and start coding.

### Option 2 — VS Code Marketplace (coming soon)

The extension will be published on the [VS Code Marketplace](https://marketplace.visualstudio.com/) — then it can be installed with one click from the Extensions view.

## ✅ Requirements

- Visual Studio Code **1.85.0** or newer.
- **Scrypto CLI** (and Rust) to build and test contracts. Install it following the official guide: https://docs.radixdlt.com/
- Syntax highlighting and snippets work without the CLI; only the build/test/project commands need it.

## 🚀 Usage

1. Open your Scrypto project in VS Code.
2. Create a new blueprint: `Ctrl+Shift+P` → **Scrypto: New Blueprint** → type the name.
3. Inside a `.rs` file, type a snippet prefix (e.g. `scrypto-blueprint`) and press `Tab`.
4. Build with **Scrypto: Build** and test with **Scrypto: Test** — the output appears in the integrated terminal.

## 🛠️ Development

```bash
npm install
npm run compile   # builds src/extension.ts into out/extension.js
npm run watch     # rebuild on every change
npm run package   # builds a .vsix with vsce (needs vsce installed)
```

To try it locally: press `F5` in VS Code to open an Extension Development Host window.

## 📁 Project structure

```
scrypto-assistant/
├── package.json                  # extension manifest (commands, grammar, snippets, icon)
├── tsconfig.json
├── language-configuration.json # brackets and comments for .rs
├── assets/
│   ├── logo.png                  # extension icon (128x128)
│   └── preview-banner.png        # README banner (1280x640)
├── docs/
│   └── presentation.html         # visual presentation of the extension
├── src/
│   └── extension.ts              # commands: New Blueprint / Build / Test / New Project
├── syntaxes/
│   └── scrypto.tmLanguage.json   # TextMate grammar for Scrypto
├── snippets/
│   └── scrypto.code-snippets     # Scrypto code snippets
├── README.md
└── LICENSE
```

## 🤝 Contributing

Issues and pull requests are welcome. If you use Scrypto on Radix every day, tell us which snippet or command is missing — that is what this extension is for.

## 📄 License

MIT — see [LICENSE](LICENSE).
