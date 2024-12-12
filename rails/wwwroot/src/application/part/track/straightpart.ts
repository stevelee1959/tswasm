// wwwroot/application/track/Straight.ts

import { TrackPart } from './trackpart.js';
import { RailPart } from './rail/railpart.js';
import { Manufacturer } from '../../manufacturer/manufacturer.js';
import { Range } from '../../range/range.js';
import { StraightRailPart } from './rail/straightrailpart.js';

export class StraightPart extends TrackPart {
    rails: StraightRailPart[];
    constructor(code: string, name: string, manufacturer: Manufacturer, range: Range, rails: RailPart[], icon: string) {
        super(code, name, manufacturer, range, rails, icon);
        this.rails = rails;
    }
}
