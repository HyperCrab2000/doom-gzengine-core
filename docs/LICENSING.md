# Licensing note (engine port)

## TypeScript scaffold (this repo)

MIT — `@hypercrab2000/doom-gzengine-core` types, tests, and host glue.

## Future WASM linked to GZDoom

GZDoom is **GPL v2+**. When `gzengine_core.wasm` links GZDoom simulation sources:

- The WASM binary and combined distribution must comply with GPL.
- Provide source offer for the linked engine portion.
- Keep renderer and engine as **separate modules** so GPL scope is clear.

Recommended split:

- `doom-gzengine-core` — GPL engine WASM + GZDoom-derived sources  
- `doom-wad-core` — MIT WAD parse + GZSTATE (no GZDoom link)  
- Renderer WASM — GPL if linked to GZDoom draw code, or MIT if clean-room from GZSTATE only

Legal review before npm publish of GPL-linked artifacts.
