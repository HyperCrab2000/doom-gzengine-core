/** GZTICK v0 magic: 'GZTK' little-endian */
export const GZTICK_MAGIC = 0x4b545a47;
export const GZTICK_VERSION = 0;
export const GZTICK_HEADER_SIZE = 64;

export const GZTICK_SECTION = {
  STRING_TABLE: 1,
  SECTOR_DYNAMICS: 2,
  LINE_DYNAMICS: 3,
  THINGS: 4,
  THINKERS: 5,
  PLAYER: 6,
  EVENT_LOG: 7,
  RNG_STATE: 8,
  INVENTORY_FLAGS: 9,
} as const;

export type GztickSectionId = (typeof GZTICK_SECTION)[keyof typeof GZTICK_SECTION];

export const GZTICK_PATCH = {
  SECTOR_HEIGHT: 1,
  SECTOR_LIGHT: 2,
  THING_SPAWN: 3,
  THING_MOVE: 4,
  THING_REMOVE: 5,
  THING_STATE: 6,
  LINE_ACTIVATED: 7,
} as const;

export type GztickPatchType = (typeof GZTICK_PATCH)[keyof typeof GZTICK_PATCH];

export interface GztickHeader {
  magic: number;
  version: number;
  tickNumber: number;
  mapName: string;
  engineTag: string;
  flags: number;
}

export interface GztickSectorDynamic {
  sectorIndex: number;
  floorHeight: number;
  ceilingHeight: number;
  lightLevel: number;
  special: number;
  tag: number;
}

export interface GztickThing {
  thingId: number;
  thingType: number;
  x: number;
  y: number;
  z: number;
  angle: number;
  health: number;
  stateName: string;
  frame: number;
  flags: number;
}

export interface GztickDocument {
  header: GztickHeader;
  strings: string[];
  sectorDynamics: GztickSectorDynamic[];
  things: GztickThing[];
  /** Ordered parity events (sounds, line triggers, …) since map start. */
  eventLog: string[];
}

export interface GztickPatchSectorHeight {
  type: typeof GZTICK_PATCH.SECTOR_HEIGHT;
  sectorIndex: number;
  floorHeight: number;
  ceilingHeight: number;
}

export interface GztickPatchThingMove {
  type: typeof GZTICK_PATCH.THING_MOVE;
  thingId: number;
  x: number;
  y: number;
  z: number;
  angle: number;
}

export type GztickPatch = GztickPatchSectorHeight | GztickPatchThingMove;

export interface GzEngineHostApi {
  /** Load post-load GZSTATE bytes (from doom-wad-core or GZDoom dump). */
  loadGzstate(buffer: ArrayBuffer): Promise<void>;
  /** Advance simulation by classic tics (35 Hz). */
  tick(tics: number): void;
  /** Drain renderer-facing patches since last drain. */
  drainPatches(): GztickPatch[];
  /** Full snapshot for parity tests. */
  exportGztick(): ArrayBuffer;
  dispose(): void;
}

/** Placeholder until WASM module ships. */
export function createGzEngineHost(): GzEngineHostApi {
  return {
    async loadGzstate() {
      throw new Error('gzengine WASM not built — see doom-gzengine-core/docs/ARCHITECTURE.md');
    },
    tick() {
      throw new Error('gzengine WASM not built');
    },
    drainPatches() {
      return [];
    },
    exportGztick() {
      return new ArrayBuffer(0);
    },
    dispose() {},
  };
}
