// scripts/application/state/Slope.ts

import { isTrack } from '../track/track.js';

export type Constructor<T = {}> = new (...args: any[]) => T;

export function Slope<TBase extends Constructor>(Base: TBase) {
    return class extends Base {
        private _gradient: number = 0;

        get gradient(): number {
            return this._gradient;
        }

        set gradient(value: number) {
            this._gradient = value;
            if (isTrack(this)) {
                this.updateConnections();
            }
        }
    };
}
