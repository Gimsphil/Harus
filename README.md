<p align="center">
  <a href="https://github.com/Gimsphil/Harus">
    <img src="https://img.shields.io/badge/⚡-Harus_CLI-gold?style=for-the-badge" alt="Harus CLI">
  </a>
</p>

<p align="center"><strong>Harus CLI</strong> — AI coding agent</p>

<p align="center">
  <a href="https://github.com/Gimsphil/Harus/releases"><img alt="Release" src="https://img.shields.io/github/v/release/Gimsphil/Harus?style=flat-square" /></a>
  <a href="https://github.com/Gimsphil/Harus/actions/workflows/test.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/Gimsphil/Harus/test.yml?style=flat-square&branch=dev" /></a>
  <a href="https://github.com/anomalyco/opencode"><img alt="Upstream" src="https://img.shields.io/badge/upstream-OpenCode-blue?style=flat-square" /></a>
</p>



> **Harus CLI**는 Awakening에서 소스를 받아 재개발한 AI 코딩 에이전트입니다. [OpenCode](https://github.com/anomalyco/opencode) 포크를 기반으로 구축되었으며, 기능 팩, 디자인 자동 라우팅, 메모리, 터미널 및 웹 UI를 제공하는 **Harus** 에이전트 런타임을 포함합니다. 이 저장소는 [Gimsphil/Harus](https://github.com/Gimsphil/Harus)에서 유지 관리 및 개발됩니다.

---

## Installation

Requires [Bun](https://bun.sh) 1.3+.

```bash
git clone https://github.com/Gimsphil/Harus.git
cd Harus
bun install
bun run --cwd packages/harus build
bun link
harus
```

### From release binaries

Download the latest from [GitHub Releases](https://github.com/Gimsphil/Harus/releases).

```bash
./install --version 1.0.0
```

The install script places the binary in `~/.harus/bin` and adds it to `$PATH`.

```bash
# Custom install directory
HARUS_INSTALL_DIR=$HOME/.local/bin ./install --version 1.0.0
```

## Quick start

```bash
harus          # terminal UI
harus serve      # local server + web app
harus --version  # should print 1.0.0
```

Configuration lives in `.harus/` (project) or `~/.harus/` (global). See [AGENTS.md](./AGENTS.md) for contributor conventions.

## Agents

Switch agents with `Tab` in the TUI:

- **build** — full-access development agent (default)
- **plan** — read-only analysis and exploration

Use `@general` for complex multi-step searches. Capability packs (e.g. **harus-design**) activate automatically and appear as `using <pack-id>` in the UI.

## Desktop app (beta)

Desktop builds are published on [Releases](https://github.com/Gimsphil/Harus/releases) when available:

| Platform              | Artifact                           |
| --------------------- | ---------------------------------- |
| macOS (Apple Silicon) | `harus-desktop-mac-arm64.dmg`   |
| macOS (Intel)         | `harus-desktop-mac-x64.dmg`     |
| Windows               | `harus-desktop-windows-x64.exe` |
| Linux                 | `.deb`, `.rpm`, or `.AppImage`     |

## Documentation

- [CONTRIBUTING.md](./CONTRIBUTING.md) — dev setup and PR guidelines
- [SECURITY.md](./SECURITY.md) — threat model and reporting
- [AGENTS.md](./AGENTS.md) — coding standards for this repo
- Upstream reference: [OpenCode docs](https://opencode.ai/docs)

## Contributing

Contributions welcome on this fork. Read [CONTRIBUTING.md](./CONTRIBUTING.md) first. For upstream OpenCode changes, consider contributing to [anomalyco/opencode](https://github.com/anomalyco/opencode) as well.

## License

MIT — see [LICENSE](./LICENSE). Based on OpenCode; see upstream for original copyright.
