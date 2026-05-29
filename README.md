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

## 설치 및 시작하기 (Installation & Quick Start)

처음 방문자도 매우 쉽게 설치하고 운용할 수 있도록 아래 가이드를 제공합니다.

### 1. 빌드된 실행 파일로 간단히 설치하기 (추천)
가장 빠르고 간편한 방법입니다. 터미널에 아래 명령어를 차례대로 입력하세요.

```bash
# 1.0.0 버전을 다운로드하여 설치합니다.
./install --version 1.0.0
```

> [!NOTE]
> 이 스크립트는 실행 파일을 `~/.harus/bin` 경로에 저장하고 자동으로 환경 변수(`$PATH`)에 등록해 줍니다. 만약 설치 경로를 직접 지정하고 싶다면 아래와 같이 실행할 수 있습니다.

```bash
HARUS_INSTALL_DIR=$HOME/.local/bin ./install --version 1.0.0
```

---

### 2. 소스 코드에서 직접 빌드하여 설치하기
이 방법을 사용하려면 먼저 시스템에 [Bun](https://bun.sh) 1.3 이상 버전이 설치되어 있어야 합니다.

```bash
# 1. 저장소 코드를 컴퓨터로 복사하고 해당 디렉터리로 이동합니다.
git clone https://github.com/Gimsphil/Harus.git
cd Harus

# 2. 필요한 의존성 패키지들을 설치합니다.
bun install

# 3. Harus 에이전트를 빌드합니다.
bun run --cwd packages/harus build

# 4. 글로벌 명령어로 사용할 수 있도록 링크합니다.
bun link
```

---

### 설치 완료 후 확인 및 실행
설치가 잘 되었는지 확인하거나 실행할 때는 아래 명령어를 사용합니다.

```bash
harus --version  # 버전 확인 (1.0.0이 출력되어야 합니다)
harus            # 터미널 UI(TUI) 실행
harus serve      # 로컬 서버 및 웹 앱 실행
```

설정(Configuration) 파일은 프로젝트 폴더의 `.harus/` 또는 글로벌 홈 경로의 `~/.harus/`에 생성됩니다. 자세한 기여 방식 및 설정은 [AGENTS.md](./AGENTS.md) 문서를 참고해 주세요.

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
