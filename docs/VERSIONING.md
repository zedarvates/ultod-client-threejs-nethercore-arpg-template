# Versioning Policy

This repository uses Semantic Versioning for its original starter files.

## Version rules

- 0.y.z: experimental starter APIs, layouts, and presentation abstractions.
- 1.y.z: stable public starter contract with documented compatibility.
- Patch: compatible documentation or implementation correction.
- Minor: backward-compatible capability addition.
- Major: incompatible public contract, project layout or integration change.

## Compatibility is separate

A version number never proves compatibility. Every supported combination must be listed with its Three.js version, server protocol version, operating system, and tested browser. An absent combination is unsupported.

JSON templates use their own versions in the external registry. A client release must pin exact registry versions and SHA-256 values rather than inheriting the latest registry state.
