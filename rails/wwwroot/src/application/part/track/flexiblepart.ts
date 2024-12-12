// wwwroot/application/track/Flexible.ts

import { TrackPart } from './trackpart.js';
import { RailPart } from './rail/railpart.js';
import { Manufacturer } from '../../manufacturer/manufacturer.js';
import { Range } from '../../range/range.js';

export class FlexiblePart extends TrackPart {
    constructor(code: string, name: string, manufacturer: Manufacturer, range: Range, rails: RailPart[], icon: string) {
        super(code, name, manufacturer, range, rails, icon);
    }
}
