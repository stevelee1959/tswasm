// scripts/application/state/Accuracy.ts

import { isTrack } from '../track/track.js';

export type Constructor<T = {}> = new (...args: any[]) => T;

export function Accuracy<TBase extends Constructor>(Base: TBase) {
    return class extends Base {
        private _accuracy: number = 0;
        private _proximity: number = 0;

        get accuracy(): number {
            return this._accuracy;
        }

        set accuracy(value: number) {
            this._accuracy = value;
            if (isTrack(this)) {
                this.updateConnections();
            }
        }

        get proximity(): number {
            return this._proximity;
        }

        set proximity(value: number) {
            this._proximity = value;
            if (isTrack(this)) {
                this.updateConnections();
            }
        }
    };
}
