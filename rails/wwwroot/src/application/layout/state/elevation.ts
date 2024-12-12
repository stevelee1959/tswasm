// scripts/application/state/Elevation.ts

import { isTrack } from '../track/track.js';

export type Constructor<T = {}> = new (...args: any[]) => T;

export function Elevation<TBase extends Constructor>(Base: TBase) {
    return class extends Base {
        private _elevation: number = 0;

        get elevation(): number {
            return this._elevation;
        }

        set elevation(value: number) {
            this._elevation = value;
            if (isTrack(this)) {
                this.updateConnections();
            }
        }
    };
}
