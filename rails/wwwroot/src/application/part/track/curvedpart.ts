// wwwroot/application/track/CurvedPart.ts

import { TrackPart } from './trackpart.js';
import { CurvedRailPart } from './rail/curvedrailpart.js';
import { Manufacturer } from '../../manufacturer/manufacturer.js';
import { Range } from '../../range/range.js';

export class CurvedPart extends TrackPart {
    radius: number;
    angle: number;
    rails: CurvedRailPart[];

    constructor(code: string, name: string, manufacturer: Manufacturer, range: Range, rails: CurvedRailPart[], radius: number, angle: number, icon: string) {
        super(code, name, manufacturer, range, rails, icon);
        this.radius = radius;
        this.angle = angle;
        this.rails = rails;
    }
}
