// wwwroot/scripts/application/part/Part.ts

import { PartKey, PartType } from './partkey.js';
import { Manufacturer } from '../manufacturer/manufacturer.js';
import { Range } from '../range/range.js';

export abstract class Part extends PartKey {
    public type: PartType;
    public manufacturer: Manufacturer;
    public range: Range;
    public code: string;
    public name: string;
    public description: string;
    public icon: string;

    constructor(type: PartType, manufacturer: Manufacturer, range: Range, code: string, name: string, description: string, icon: string) {
        super(type, manufacturer.name, range.name, code);
        this.type = type;
        this.manufacturer = manufacturer;
        this.range = range;
        this.code = code;
        this.name = name;
        this.description = description;
        this.icon = icon;
    }
}

