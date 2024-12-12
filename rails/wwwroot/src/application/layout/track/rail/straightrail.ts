// scripts/application/layout/track/rail/StraightRail.ts

import { StraightRailPart } from '../../../part/track/rail/straightrailpart.js';
import { Position } from '../../state/position.js';
import { Elevation } from '../../state/elevation.js';
import { Connections } from '../../state/connections.js';
import { Track } from '../track.js';
import { Connection, ConnectionState, Polarity, ConnectionType } from '../../state/connection.js';
import { RailType } from '../../../part/track/rail/railpart.js';

export class StraightRail extends Connections(Elevation(StraightRailPart)) {
    owner: Track;
    part: StraightRailPart;
    type: RailType;
    source: Connection;
    sink: Connection;
    polarity: Polarity;

    constructor(owner: Track, part: StraightRailPart, type: RailType, polarity: Polarity) {
        super(part.type, part.length);
        this.owner = owner;
        this.part = part;
        this.type = type;
        this.polarity = polarity;
    }

    updateConnections() {
        const length = this.part.length;
        const gradientRadians = this.owner.gradient * (Math.PI / 180);

        const midpointElevation = this.owner.elevation;

        const dz = (length / 2) * Math.tan(gradientRadians);

        // Source coordinates
        let sourceX = this.owner.x;
        let sourceY = this.owner.y;
        const sourceElevation = midpointElevation - dz;

        // Sink coordinates
        let sinkX = sourceX + length;
        let sinkY = sourceY;
        const sinkElevation = midpointElevation + dz;

        // Adjust Y coordinates based on RailType
        if (this.type === RailType.Inner) {
            const adjustment = this.owner.part.range.scale.distanceBetweenRails;
            sourceY += adjustment;
            sinkY += adjustment;
        }

        if (!this.source) {
            this.source = new Connection(
                this,
                ConnectionType.Source,
                ConnectionState.Disconnected,
                sourceX,
                sourceY,
                sourceElevation,
                this.owner.accuracy,
                this.owner.proximity,
                this.owner.rotation
            );
        } else {
            this.source.x = sourceX;
            this.source.y = sourceY;
            this.source.elevation = sourceElevation;
            this.source.rotation = this.owner.rotation;
        }

        if (!this.sink) {
            this.sink = new Connection(
                this,
                ConnectionType.Sink,
                ConnectionState.Disconnected,
                sinkX,
                sinkY,
                sinkElevation,
                this.owner.accuracy,
                this.owner.proximity,
                this.owner.rotation
            );
        } else {
            this.sink.x = sinkX;
            this.sink.y = sinkY;
            this.sink.elevation = sinkElevation;
            this.sink.rotation = this.owner.rotation;
        }
    }
}

