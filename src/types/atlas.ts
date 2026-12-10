export type RealmId = 'central' | 'west' | 'south' | 'east' | 'north';

export type EntityCategory = 'creature' | 'location' | 'water';

export type ExpansionPackId =
  | 'core-atlas'
  | 'sacred-waters'
  | 'wilderness-legends'
  | 'bestiary-homelands'
  | 'eighteen-scrolls'
  | 'mythic-pantheon'
  | 'celestial-realms'
  | 'primordial-wonders'
  | 'ancient-sagas'
  | 'heroic-myths'
  | 'immortal-chronicles'
  | 'shifting-sands-chronicles'
  | 'sacred-mountains';

export type PlacementMode = 'world' | 'waterway' | 'sea' | 'nested';

export type MonumentStyle =
  | 'kunlun_citadel'
  | 'fusang_tree'
  | 'penglai_pavilion'
  | 'qingqiu_shrine'
  | 'zhongshan_beacon'
  | 'denglin_grove'
  | 'broken_pillar'
  | 'jade_altar'
  | 'overseas_pavilion'
  | 'avian_spirit'
  | 'serpent_deity'
  | 'guardian_beast';

export interface Coordinates2D {
  x: number;
  z: number;
}

export interface RiverPathSpec {
  waypoints: ReadonlyArray<readonly [number, number]>;
  colorHex: string;
  width: number;
}

export interface CameraViewPreset {
  position: [number, number, number];
  target: [number, number, number];
}

export interface ExpansionPackMetadata {
  id: ExpansionPackId;
  nameEn: string;
  nameZh: string;
  shortLabel: string;
  description: string;
  order: number;
}

export interface ShanHaiEntity {
  id: string;
  catalogNumber: string;
  packId: ExpansionPackId;
  placementMode: PlacementMode;
  parentHubId?: string;
  riverPath?: RiverPathSpec;
  nameEn: string;
  nameZh: string;
  pinyin: string;
  category: EntityCategory;
  realm: RealmId;
  chapterZh: string;
  chapterEn: string;
  coordinates: Coordinates2D;
  monumentStyle: MonumentStyle;
  accentHex: string;
  omenOrNature: string;
  summary: string;
  historicalDescription: string[];
  originalChinese: string;
  englishTranslation: string;
  appearanceOrGeography: string;
  culturalSignificance: string;
  illustrationPath?: string;
  illustrationCaption?: string;
}

export interface RealmMetadata {
  id: RealmId;
  nameEn: string;
  nameZh: string;
  directionLabel: string;
  classicTitle: string;
  description: string;
  camera: CameraViewPreset;
}

export type DiscoveryFilter = 'all' | 'discovered' | 'undiscovered';

export type EntityArchetype = 'deity' | 'beast' | 'location' | 'water';

export type ClassicDivisionId = 'mountains' | 'seas' | 'wilderness';

export type ScrollId =
  | 'south-mountains'
  | 'west-mountains'
  | 'north-mountains'
  | 'east-mountains'
  | 'central-mountains'
  | 'overseas-south'
  | 'overseas-west'
  | 'overseas-north'
  | 'overseas-east'
  | 'within-seas-south'
  | 'within-seas-west'
  | 'within-seas-north'
  | 'within-seas-east'
  | 'wilderness-east'
  | 'wilderness-south'
  | 'wilderness-west'
  | 'wilderness-north'
  | 'within-seas-classic';

export type ClassicFilterValue =
  | 'all'
  | `div:${ClassicDivisionId}`
  | `scroll:${ScrollId}`;

export interface AtlasFilterState {
  searchQuery: string;
  realm: RealmId | 'all';
  archetype: EntityArchetype | 'all';
  classic: ClassicFilterValue;
  discovery: DiscoveryFilter;
}

export interface PersistedProgress {
  discoveredIds: string[];
  favoriteIds: string[];
  notes: Record<string, string>;
}

export type DrawerTab = 'index' | 'library' | 'progress';

export type LoreReadingMode = 'parallel' | 'chinese' | 'english';

export type AtlasViewMode = 'atlas' | 'explorer';

export type TravelerVehicle = 'foot' | 'boat';

export type ExplorerDayPeriod = 'night' | 'dawn' | 'day' | 'dusk';

export interface ExplorerHudSnapshot {
  x: number;
  z: number;
  yaw: number;
  cameraYaw: number;
  vehicle: TravelerVehicle;
  hitWorldEdge: boolean;
  nearestEntityId: string | null;
  nearestDistance: number;
  nearestReveal: number;
  inspectEntityId: string | null;
  dayPeriod: ExplorerDayPeriod;
  clockLabel: string;
}

export interface RealmProgressStat {
  realm: RealmId;
  nameEn: string;
  nameZh: string;
  discovered: number;
  total: number;
  percentage: number;
}

export interface ClassicProgressStat {
  divisionId: ClassicDivisionId;
  nameEn: string;
  nameZh: string;
  scrollRangeLabel: string;
  discovered: number;
  total: number;
  percentage: number;
}

export interface AtlasProgressSummary {
  discoveredCount: number;
  totalCount: number;
  percentage: number;
  favoriteCount: number;
  deitiesDiscovered: number;
  deitiesTotal: number;
  beastsDiscovered: number;
  beastsTotal: number;
  creaturesDiscovered: number;
  creaturesTotal: number;
  locationsDiscovered: number;
  locationsTotal: number;
  watersDiscovered: number;
  watersTotal: number;
  byRealm: RealmProgressStat[];
  byClassic: ClassicProgressStat[];
}
