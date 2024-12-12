// wwwroot/application/track/rail/StraightRail.ts

import { RailType, RailPart } from './railpart.js';

export class StraightRailPart extends RailPart {
    constructor(type: RailType, length: number) {
        super(type, length);
    }
}
