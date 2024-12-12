// wwwroot/application/range/Range.ts

import { Manufacturer } from '../manufacturer/manufacturer.js';
import { Scale } from '../scale/scale.js';
import { TrackPartLibrary } from '../part/track/trackpartlibrary.js';

export abstract class Range {
    public readonly owner: Manufacturer;
    public name: string;
    public scale: Scale;
    public trackLibrary: TrackPartLibrary;

    constructor(owner: Manufacturer, name: string, scale: Scale, trackLibrary: TrackPartLibrary) {
        this.owner = owner;
        this.name = name;
        this.scale = scale;
        this.trackLibrary = trackLibrary;
    }
}
