// wwwroot/application/track/TrackLibrary.ts

import { TrackPart } from './trackPart.js';
import { Scale } from '../../scale/scale.js';

export class TrackPartLibrary {
    manufacturer: string;
    scale: Scale;
    tracks: { [code: string]: TrackPart }; 

    constructor(manufacturer: string, scale: Scale) {
        this.manufacturer = manufacturer;
        this.scale = scale;
        this.tracks = {}; // Initialize tracks
    }

    addTrack(track: TrackPart) {
        this.tracks[track.code] = track; // Add track to tracks
    }

    getTrack(code: string): TrackPart | undefined {
        return this.tracks[code]; // Get track from tracks
    }
}
