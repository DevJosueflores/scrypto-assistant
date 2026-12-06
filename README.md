# Scrypto Assistant

**Scrypto Assistant** is a VS Code extension that helps developers write and test [Scrypto](https://docs.radixdlt.com/) smart contracts on the Radix network. It brings syntax highlighting, ready-made code snippets and one-click build/test commands to your editor.

> Scrypto is the smart-contract language of Radix, based on Rust. This extension does not replace the Scrypto CLI — it makes it easier to use.

![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.85.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Syntax highlighting** for Scrypto/Rust files (`.rs`): keywords, macros (`blueprint!`, `metadata!`, ...), Scrypto types (`Bucket`, `Vault`, `ResourceManager`, `Decimal`, ...), strings, numbers and comments.
- **Snippets** for the most common Scrypto patterns:
  - `scrypto-blueprint` — blueprint skeleton with `instantiate`, `deposit` and `withdraw`
  - `scrypto-instantiate` — instantiate a blueprint component
  - `scrypto-deposit` / `scrypto-withdraw` — move buckets in and out of vaults
  - `scrypto-fungible` — create a fungible token with initial supply
  - `scrypto-mint` / `scrypto-burn` — mint and burn tokens
  - `scrypto-access-rule` / `scrypto-access-allow-all` — access rules (badge-gated or open)
  - `scrypto-test` — test skeleton with `LedgerSimulator`
- **Commands** (Command Palette, `Ctrl+Shift+P` / `Cmd+Shift+P`):
  - `Scrypto: New Blueprint` — creates a `src/<name>.rs` file with a ready blueprint
  - `Scrypto: Build (scrypto build)` — runs `scrypto build` in the integrated terminal
  - `Scrypto: Test (scrypto test)` — runs `scrypto test` in the integrated terminal
  - `Scrypto: New Project` — runs `scrypto new-package <name>` in the integrated terminal
- **Language support**: bracket matching and `//` / `/* */` comments for `.rs` files, and a clear warning (with a link to the install docs) when the Scrypto CLI is not installed.

## Requirements

- Visual Studio Code **1.85.0** or newer.
- **Scrypto CLI** (and Rust) to build and test contracts. Install it following the official guide: https://docs.radixdlt.com/
- Syntax highlighting and snippets work without the CLI; only the build/test/project commands need it.

## Install (from VSIX)

1. Download the `.vsix` file from the [Releases](../../releases) page.
2. In VS Code: **Extensions** → `...` → **Install from VSIX...** → select the file.
3. Open a Scrypto project folder (a `.rs` file) and start coding.

## Usage

1. Open your Scrypto project in VS Code.
2. Create a new blueprint: `Ctrl+Shift+P` → **Scrypto: New Blueprint** → type the name.
3. Inside a `.rs` file, type a snippet prefix (e.g. `scrypto-blueprint`) and press `Tab`.
4. Build with **Scrypto: Build** and test with **Scrypto: Test** — the output appears in the integrated terminal.

## Development

```bash
npm install
npm run compile   # builds src/extension.ts into out/extension.js
npm run watch     # rebuild on every change
npm run package   # builds a .vsix with vsce (needs vsce installed)
```

To try it locally: press `F5` in VS Code to open an Extension Development Host window.

## Project structure

```
scrypto-assistant/
├── package.json                  # extension manifest (commands, grammar, snippets)
├── tsconfig.json
├── language-configuration.json # brackets and comments for .rs
├── src/
│   └── extension.ts              # commands: New Blueprint / Build / Test / New Project
├── syntaxes/
│   └── scrypto.tmLanguage.json   # TextMate grammar for Scrypto
├── snippets/
│   └── scrypto.code-snippets     # Scrypto code snippets
├── README.md
└── LICENSE
```

## License

MIT — see [LICENSE](LICENSE).
