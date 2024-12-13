// scripts/application/layout/track/Track.ts

import { Rail } from './rail/rail.js';
import { Layout } from '../layout.js';
import { TrackControl } from '../../ui/trackcontrol/trackcontrol.js';
import { TrackPart } from '../../part/track/trackpart.js';

export interface Track {
    owner: TrackControl;
    layout: Layout;
    id: string;
    part: TrackPart; 
    rails: Rail[];
    x: number;
    y: number;
    rotation: number;
    gradient: number;
    elevation: number;
    accuracy: number;
    proximity: number;
    updateConnections(): void;
}

export function isTrack(instance: any): instance is Track {
    return instance && Array.isArray(instance.rails);
}
