// scripts/application/state/Position.ts

import { isTrack } from '../track/track.js';

export type Constructor<T = {}> = new (...args: any[]) => T;

export function Position<TBase extends Constructor>(Base: TBase) {
    return class extends Base {
        private _x: number = 0;
        private _y: number = 0;

        get x(): number {
            return this._x;
        }

        set x(value: number) {
            this._x = value;
            if (isTrack(this)) {
                this.updateConnections();
            }
        }

        get y(): number {
            return this._y;
        }

        set y(value: number) {
            this._y = value;
            if (isTrack(this)) {
                this.updateConnections();
            }
        }
    };
}
