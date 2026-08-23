# Changelog

All notable public changes will be documented here once versioned releases begin.

## Unreleased

### Minimal Three.js NetherCore ARPG presentation shell

- Added original `package.json`, `tsconfig.json`, `index.html`, and TypeScript presentation sources (`src/main.ts`, `src/player_presentation.ts`, `src/enemy_presentation.ts`, `src/controls/arpg_controls.ts`).
- Implemented top-down isometric ARPG camera, dungeon floor, dynamic lighting, click-and-hold movement, and skill casting.
- Added classic dark ARPG HUD (Health orb, Mana orb, ability hotbar with cooldowns).
- Documented public extraction design, file-level allowlist, and original shell layout.
- Documented intent contract mapping to `network-intent-v1` and pinned templates rules.
- Added synthetic combat presentation test fixture.

### Documentation foundation

- Defined public and excluded scope for the Three.js NetherCore ARPG template.
- Established security and publication gates.
- Recorded server-authoritative architecture decisions for ARPG / Hack 'n' Slash mechanics.
- Added versioned JSON registry consumption rules.
- Added contribution, support and versioning policies.

### Runtime

- No production client or network runtime code has been published.
- No server, browser, or production compatibility is claimed.
