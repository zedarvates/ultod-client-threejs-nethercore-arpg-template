# Network Intent Contract (NetherCore ARPG Presentation)

Status: `decision`. This document maps the public `network-intent-v1` schema
from [ultimate-odycer-docs](https://github.com/zedarvates/ultimate-odycer-docs) to
the Three.js NetherCore ARPG client presentation shell.

## Authority boundary

The client NEVER validates skill cooldowns, mana consumption, weapon damage,
area-of-effect hit registration, monster deaths, or loot drops. It only
constructs synthetic intent payloads and renders authoritative state snapshots
received from the server.

## Intent mapping table

| Public family | Client intent method | Server validation required |
|---|---|---|
| `combat` | `request_cast_skill(actor_id, skill_id, target_point, target_entity_id)` | mana, cooldown, casting state, area bounds, authoritative hit detection |
| `combat` | `request_primary_attack(actor_id, target_entity_id)` | attack speed, weapon range, line of sight |
| `move` | `request_move(actor_id, destination_point, velocity, yaw)` | movement speed, navigation mesh, collision bounds |
| `interact` | `request_interact(actor_id, target_id)` | distance, ownership, permissions |
| `session` | `request_realm_handoff(token)` | token validity, realm capacity, account rights |

## No live socket rule

While server compatibility remains not validated in [docs/SERVER-COMPATIBILITY.md](../docs/SERVER-COMPATIBILITY.md),
no live network socket implementation is published or executed. Intent construction
is exercised exclusively via synthetic fixture tests.
