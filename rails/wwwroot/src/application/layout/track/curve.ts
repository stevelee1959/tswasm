// scripts/application/layout/track/Curve.ts

import { CurvedPart } from '../../part/track/curvedpart.js';
import { Position } from '../state/position.js';
import { Angle } from '../state/angle.js';
import { Slope } from '../state/slope.js';
import { Elevation } from '../state/elevation.js';
import { Accuracy } from '../state/accuracy.js';
import { CurvedRail } from './rail/curvedrail.js';
import { Track } from './track.js';
import { RailType } from '../../part/track/rail/railpart.js';
import { Layout } from '../layout.js';
import { TrackControl } from '../../ui/trackcontrol/trackcontrol.js';
import { Polarity } from '../state/connection.js';

export class Curve extends Accuracy(Elevation(Slope(Angle(Position(CurvedPart))))) implements Track {
    owner: TrackControl;
    layout: Layout;
    part: CurvedPart;
    public readonly id: string;
    rails: CurvedRail[];
    private updating: boolean = false;

    constructor(owner: TrackControl, layout: Layout, part: CurvedPart, x: number, y: number, rotation: number, gradient: number, elevation: number) {
        super(part.code, part.name, part.manufacturer, part.range, part.rails, part.radius, part.angle, part.icon);
        this.owner = owner;
        this.layout = layout;
        this.part = part;
        this.id = `curve-${part.code}-${Date.now()}`;
        this.rails = [
            new CurvedRail(this, part.rails[1], RailType.Outer, Polarity.Supply),
            new CurvedRail(this, part.rails[0], RailType.Inner, Polarity.Ground)
        ];
        this.setProperties(x, y, rotation, gradient, elevation);
    }

    private setProperties(x: number, y: number, rotation: number, gradient: number, elevation: number) {
        this.updating = true;
        this.x = x;
        this.y = y;
        this.rotation = rotation;
        this.gradient = gradient;
        this.elevation = elevation;
        this.accuracy = this.layout.owner.accuracy;
        this.proximity = this.layout.owner.proximity;
        this.updating = false;
        this.updateConnections();
    }

    updateConnections() {
        if (!this.updating) {
            this.rails.forEach(rail => rail.updateConnections());
        }
    }
}
