// scripts/application/state/Connection.ts

import { Position } from './position.js';
import { Elevation } from './elevation.js';
import { Accuracy } from './accuracy.js';
import { Angle } from './angle.js';
import { Rail } from '../track/rail/rail.js';

export enum ConnectionState {
    Disconnected,
    Isolated,
    Connected
}

export enum Polarity {
    Supply,
    Ground
}

export enum ConnectionType {
    Source,
    Sink
}

export type Constructor<T = {}> = new (...args: any[]) => T;

export class Connection extends Accuracy(Elevation(Position(Angle(class { })))) {
    readonly owner: Rail;
    state: ConnectionState = ConnectionState.Disconnected;
    type: ConnectionType;
    target?: Connection;

    constructor(owner: Rail, type: ConnectionType, state: ConnectionState, x: number, y: number, elevation: number, accuracy: number, proximity: number, rotation: number) {
        super();
        this.owner = owner;
        this.type = type;
        this.state = state;
        this.x = x;
        this.y = y;
        this.elevation = elevation;
        this.accuracy = accuracy;
        this.proximity = proximity;
        this.rotation = rotation;
        this.target = undefined;
    }

    // Method to check if this connection's sphere intersects with another connection's sphere
    intersects(other: Connection): boolean {
        const dx = this.x - other.x;
        const dy = this.y - other.y;
        const dz = this.elevation - other.elevation;
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        return distance <= (this.proximity + other.proximity) / 2;
    }
}
