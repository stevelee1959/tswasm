// wwwroot/application/track/Point.ts

import { TrackPart } from './trackpart.js';
import { RailPart } from './rail/railpart.js';
import { Manufacturer } from '../../manufacturer/manufacturer.js';
import { Range } from '../../range/range.js';

export class PointPart extends TrackPart {
    orientation: 'left' | 'right';
    radius: number;

    constructor(code: string, name: string, manufacturer: Manufacturer, range: Range, rails: RailPart[], orientation: 'left' | 'right', radius: number, icon: string) {
        super(code, name, manufacturer, range, rails, icon);
        this.orientation = orientation;
        this.radius = radius;
    }
}
