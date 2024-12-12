// scripts/application/state/Connections.ts

import { Connection, ConnectionState, Polarity } from './connection.js';

export type Constructor<T = {}> = new (...args: any[]) => T;

export function Connections<TBase extends Constructor>(Base: TBase) {
    return class extends Base {
        source: Connection;
        sink: Connection;

        constructor(...args: any[]) {
            super(...args);
            this.source = null;
            this.sink = null;
        }
    };
}

