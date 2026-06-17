# GZTICK v0 (draft)

Tick-time **game engine** state packet. Complements **GZSTATE** (load-time **render** state from doom-wad-core).

## Magic

- Magic: `GZTK` (`0x4B545A47`)
- Version: `0`
- Header size: 64 bytes

## Header (64 bytes)

| Offset | Type | Field |
|--------|------|-------|
| 0 | u32 | magic |
| 4 | u32 | version |
| 8 | u32 | tick_number |
| 12 | u32 | map_name_offset (string table) |
| 16 | u32 | section_count |
| 20 | u32 | string_table_offset |
| 24 | u32 | string_table_bytes |
| 28 | u32 | flags |
| 32 | char[8] | engine_tag (`GZDOOM` or `GZENGINE`) |
| 40 | u32 | reserved |
| 44 | u32 | section_directory_offset |

## Section directory

Same shape as GZSTATE: `{ u32 id, u32 offset, u32 byte_length, u32 reserved }`.

## Section IDs (v0)

| ID | Name | Contents |
|----|------|----------|
| 1 | STRING_TABLE | UTF-8/Latin-1 blob |
| 2 | SECTOR_DYNAMICS | per-sector floor/ceil height, light, special, tag (runtime) |
| 3 | LINE_DYNAMICS | activated lines, floor/ceil type changes |
| 4 | THINGS | mobj id, type, x/y/z, angle, health, state, flags |
| 5 | THINKERS | compressed thinker list (movers, crushers, …) |
| 6 | PLAYER | player 0..N: health, armor, weapons, ammo, powers |
| 7 | EVENT_LOG | ordered events since tick 0 or last snapshot (for parity) |
| 8 | RNG_STATE | prandom index + seed chain |
| 9 | INVENTORY_FLAGS | keys, map flags, intermission skip, … |

Renderer WASM typically consumes **patches** derived from sections 2–4 rather than full GZTICK every frame.

## Patch stream (separate from snapshot)

Compact delta format for real-time host ↔ renderer:

```text
u32 patch_count
repeat:
  u8  patch_type
  u32 payload_bytes
  u8  payload[payload_bytes]
```

Patch types (v0):

| Type | Payload |
|------|---------|
| 1 | SECTOR_HEIGHT — sector_index, floor, ceil |
| 2 | SECTOR_LIGHT — sector_index, lightlevel |
| 3 | THING_SPAWN — id, type, x, y, z, angle |
| 4 | THING_MOVE — id, x, y, z, angle |
| 5 | THING_REMOVE — id |
| 6 | THING_STATE — id, state_name_index, frame |
| 7 | LINE_ACTIVATED — line_index, side |

## Versioning

Any structural change bumps version. GZDoom fork exporter and WASM engine must agree on version.

## Relation to GZSTATE

- **t=0 GZTICK** after map load should be consistent with **GZSTATE** geometry (vertices/sectors at load).
- After ticks, sector heights and thing positions diverge — only GZTICK (or patches) carry that.
