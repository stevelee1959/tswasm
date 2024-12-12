// scripts/application/state/Angle.ts

import { isTrack } from '../track/track.js';

export type Constructor<T = {}> = new (...args: any[]) => T;

export function Angle<TBase extends Constructor>(Base: TBase) {
    return class extends Base {
        private _rotation: number = 0;

        get rotation(): number {
            return this._rotation;
        }

        set rotation(value: number) {
            this._rotation = value;
            if (isTrack(this)) {
                this.updateConnections();
            }
        }
    };
}
