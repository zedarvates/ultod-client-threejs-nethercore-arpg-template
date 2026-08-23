# JSON Template Registry Contract

The future ARPG client may consume published snapshots from [ultod-json-template-registry](https://github.com/zedarvates/ultod-json-template-registry), but the registry is not a live game database or an authoritative server configuration.

## Consumption rules

- Pin an explicit template version (abilities, items, monsters, dungeons).
- Resolve the file through templates/catalog.json.
- Verify its SHA-256 before use.
- Treat experimental status as unstable.
- Treat an empty compatibility list as no certified compatibility.
- Vendor a reviewed snapshot for deterministic builds.
- Never download or activate templates automatically at runtime.
- Never infer ownership or asset rights from a JSON identifier.
- Validate all gameplay values, damage numbers, and permissions on the server.

## Client boundary

Templates may describe presentation, ability animations, particle hints, or synthetic local fixtures. They must not grant inventory, currency, progression, permissions, damage, or movement speed.
