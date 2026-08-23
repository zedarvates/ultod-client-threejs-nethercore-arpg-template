# Original Shell Layout

Status: planned layout for the original Three.js NetherCore ARPG starter. These
files are isolated and original to this template repository.

```text
ultod-client-threejs-nethercore-arpg-template/
  package.json                       # project scripts and Three.js dependency
  tsconfig.json                      # TypeScript config
  index.html                         # viewport and ARPG HUD mount
  src/
    main.ts                          # top-down camera, dungeon lights, loop
    player_presentation.ts           # hero presentation mesh & casting anims
    enemy_presentation.ts            # monster proxy & selection highlight
    controls/
      arpg_controls.ts               # click-and-hold movement & QWER spells
  net/
    intent_contract.md               # documentation map to network-intent-v1
  content/
    pinned_templates.md              # version + SHA-256 only
  tests/
    synthetic_fixtures/              # player_demo_* / combat intent fixtures
```

Local canvas rendering, spell telegraphs, and input prediction provide immediate
feedback in the browser. They must not award loot, apply damage, change
inventory, or accept a speed hack.

No `net/*.ts` WebSocket / WebTransport socket implementation is allowed while
server compatibility is not validated. See [SERVER-COMPATIBILITY.md](SERVER-COMPATIBILITY.md)
and the public [network-intent-v1](https://github.com/zedarvates/ultimate-odycer-docs/blob/main/schemas/network-intent-v1.schema.json) fixture.
