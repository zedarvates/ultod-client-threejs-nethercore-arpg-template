# Architecture Decisions

| Decision | State | Rule |
|---|---|---|
| ADR-001 | accepted | Keep this repository documentation-only and presentation-only until its publication gates are approved. |
| ADR-002 | accepted | The server remains strictly authoritative for hit registration, spell costs, damage calculation, cooldown validation, loot drops, and inventory. |
| ADR-003 | accepted | Consume JSON registry snapshots only by pinned version and verified SHA-256 from ultod-json-template-registry. |
| ADR-004 | accepted | NetherCore ARPG client uses top-down perspective camera with click-and-hold movement and hotbar ability triggers for local presentation. |
| ADR-005 | accepted | UI prioritizes classic ARPG diegetic/semi-diegetic readouts (Health and Mana globes, visual skill cooldowns). |
| ADR-006 | accepted | Future starter files must be original and created from the public extraction allowlist; proprietary client paths remain denied. |

## Change policy

New decisions are appended rather than rewriting historical intent. A decision may move to superseded only when its replacement and evidence are documented.
