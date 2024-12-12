// scripts/application/part/track/TrackPart.ts

import { Part } from '../part.js';
import { RailPart } from './rail/railpart.js';
import { Manufacturer } from '../../manufacturer/manufacturer.js';
import { Range } from '../../range/range.js';
import { PartType } from '../partkey.js';

export abstract class TrackPart extends Part {
    rails: RailPart[];

    constructor(code: string, name: string, manufacturer: Manufacturer, range: Range, rails: RailPart[], icon: string) {
        const description = `Manufacturer: ${manufacturer.name}, Range: ${range.name}, Scale: ${range.scale.name}, Track: ${name}`;
        super(PartType.Track, manufacturer, range, code, name, description, icon);
        this.rails = rails;
    }
}
