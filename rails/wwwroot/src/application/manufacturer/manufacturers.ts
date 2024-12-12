// wwwroot/application/manufacturers/Manufacturers.ts

import { Manufacturer } from './manufacturer.js';

export class Manufacturers extends Map<string, Manufacturer> {
    addManufacturer(manufacturer: Manufacturer) {
        this.set(manufacturer.name, manufacturer);
    }

    getManufacturer(manufacturerName: string): Manufacturer | undefined {
        return this.get(manufacturerName);
    }
}
