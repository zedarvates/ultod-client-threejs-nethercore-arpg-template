# Server Compatibility Gate

## Current decision

**Not validated.** This documentation repository does not claim compatibility with any historical or current Ultimate Odycer server.

## Required evidence before an ARPG network layer

- Canonical Zig server version and WebSocket / WebTransport socket protocol specification
- High-frequency input stream framing for continuous click-to-move and fast spell bursts
- Server-authoritative validation rules for skill cooldowns, resource costs, area-of-effect bounds, and monster targeting
- Packet serialization formats and transport security (WSS/TLS) expectations
- Synthetic loopback fixture with no production endpoint or credential
- Compatibility matrix naming the Three.js and server versions tested

## Fail-closed rule

Missing, ambiguous, or outdated evidence means unsupported, not compatible. An isolated desktop browser execution does not prove production or cross-platform multiplayer interoperability.
