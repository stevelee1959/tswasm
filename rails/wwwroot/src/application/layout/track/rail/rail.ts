// scripts/application/layout/track/rail/Rail.ts

import { StraightRail } from './straightrail.js';
import { CurvedRail } from './curvedrail.js';

export type Rail = StraightRail | CurvedRail;
