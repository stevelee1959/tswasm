import { FilledShape } from '../filledshape/filledshape.js';
import { Measurement } from '../../measurement/measurement.js';

export class Rect extends FilledShape {
    constructor() {
        super();
    }

    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'x', 'y', 'width', 'height'];
    }

    static getBasePath(): string {
        return 'src/components/shape';
    }

    get centerX(): number {
        if (!this._centerX) {
            const x = Measurement.toMM(this.x);
            const w = Measurement.toMM(this.width);
            this._centerX = x + w / 2;
        }
        return this._centerX;
    }

    set centerX(value: number) {
        this.x = Measurement.deltaFromMM(this.x, value - this.centerX);
        this._centerX = value;
    }

    get centerY(): number {
        if (!this._centerY) {
            const y = Measurement.toMM(this.y);
            const h = Measurement.toMM(this.height);
            this._centerY = y + h / 2;
        }
        return this._centerY;
    }

    set centerY(value: number) {
        this.y = Measurement.deltaFromMM(this.y, value - this.centerY);
        this._centerY = value;
    }

    get x(): string | null {
        return this.getAttribute('x') || '0mm';
    }

    set x(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('x', value);
            this.ignoreUpdate = true;
            this._centerX = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('x');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get y(): string | null {
        return this.getAttribute('y') || '0mm';
    }

    set y(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('y', value);
            this.ignoreUpdate = true;
            this._centerY = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('y');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get width(): string | null {
        return this.getAttribute('width') || '0mm';
    }

    set width(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('width', value);
            this.ignoreUpdate = true;
            this._centerX = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('width');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get height(): string | null {
        return this.getAttribute('height') || '0mm';
    }

    set height(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('height', value);
            this.ignoreUpdate = true;
            this._centerY = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('height');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        const x = style.getPropertyValue('--x');
        const y = style.getPropertyValue('--y');
        const width = style.getPropertyValue('--width');
        const height = style.getPropertyValue('--height');

        if (x) {
            this.x = x;
            this._centerX = undefined;
        }

        if (y) {
            this.y = y;
            this._centerY = undefined;
        }

        if (width) {
            this.width = width;
        }

        if (height) {
            this.height = height;
        }
    }

    protected render() {
        this.ctx.rect(Measurement.toMM(this.x), Measurement.toMM(this.y), Measurement.toMM(this.width), Measurement.toMM(this.height));
    }

}

customElements.define('app-rect', Rect);
