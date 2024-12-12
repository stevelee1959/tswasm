// wwwroot/application/track/CrossoverPart.ts

import { TrackPart } from './trackpart.js';
import { RailPart } from './rail/railpart.js';
import { Manufacturer } from '../../manufacturer/manufacturer.js';
import { Range } from '../../range/range.js';

export class CrossoverPart extends TrackPart {
    orientation: 'left' | 'right';
    constructor(code: string, name: string, manufacturer: Manufacturer, range: Range, rails: RailPart[], orientation: 'left' | 'right', icon: string) {
        super(code, name, manufacturer, range, rails, icon);
        this.orientation = orientation;
    }
}
