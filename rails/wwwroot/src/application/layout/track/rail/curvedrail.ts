// scripts/application/layout/track/rail/CurvedRail.ts

import { CurvedRailPart } from '../../../part/track/rail/curvedrailpart.js';
import { Position } from '../../state/position.js';
import { Elevation } from '../../state/elevation.js';
import { Connections } from '../../state/connections.js';
import { Track } from '../track.js';
import { Connection, ConnectionState, Polarity, ConnectionType } from '../../state/connection.js';
import { RailType } from '../../../part/track/rail/railpart.js';

export class CurvedRail extends Connections(Elevation(CurvedRailPart)) {
    owner: Track;
    part: CurvedRailPart;
    type: RailType;
    source: Connection;
    sink: Connection;
    polarity: Polarity;

    constructor(owner: Track, part: CurvedRailPart, type: RailType, polarity: Polarity) {
        super(part.type, part.radius, part.angle, part.distanceBetweenRails);
        this.owner = owner;
        this.part = part;
        this.type = type;
        this.polarity = polarity;
    }

    updateConnections() {
        const radius = this.part.radius;
        const angle = this.part.angle;

        // Start coordinates
        let startX = this.owner.x;
        let startY = this.owner.y;

        // Adjust startX based on RailType
        if (this.type === RailType.Outer) {
            startX += this.owner.part.range.scale.distanceBetweenRails;
        }

        // Calculate center coordinates
        const startAngleRad = this.owner.rotation * (Math.PI / 180);
        const centerX = startX - radius * Math.cos(startAngleRad);
        const centerY = startY - radius * Math.sin(startAngleRad);

        // Calculate end coordinates
        const endAngle = this.owner.rotation + angle;
        const endAngleRad = endAngle * (Math.PI / 180);
        const endX = centerX + radius * Math.cos(endAngleRad);
        const endY = centerY + radius * Math.sin(endAngleRad);

        if (!this.source) {
            this.source = new Connection(
                this,
                ConnectionType.Source,
                ConnectionState.Connected,
                startX,
                startY,
                this.owner.elevation,
                this.owner.accuracy,
                this.owner.proximity,
                this.owner.rotation
            );
        } else {
            this.source.x = startX;
            this.source.y = startY;
            this.source.elevation = this.owner.elevation;
            this.source.rotation = this.owner.rotation;
        }

        if (!this.sink) {
            this.sink = new Connection(
                this,
                ConnectionType.Sink,
                ConnectionState.Connected,
                endX,
                endY,
                this.owner.elevation,
                this.owner.accuracy,
                this.owner.proximity,
                this.owner.rotation + this.part.angle
            );
        } else {
            this.sink.x = endX;
            this.sink.y = endY;
            this.sink.elevation = this.owner.elevation;
            this.sink.rotation = this.owner.rotation + this.part.angle;
        }
    }
}

