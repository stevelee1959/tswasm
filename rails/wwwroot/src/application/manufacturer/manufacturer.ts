// wwwroot/application/manufacturers/Manufacturer.ts

import { Range } from '../range/range.js';

export abstract class Manufacturer {
    name: string;
    ranges: Map<string, Range>;

    constructor(name: string) {
        this.name = name;
        this.ranges = new Map<string, Range>();
    }

    addRange(range: Range) {
        this.ranges.set(range.name, range);
    }

    getRange(rangeName: string): Range | undefined {
        return this.ranges.get(rangeName);
    }
}
