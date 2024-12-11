import { LineShape } from '../lineshape/linesshape.js';
import { Measurement } from '../../measurement/measurement.js';

export class Line extends LineShape {
    static get observedAttributes() {
        return [...LineShape.observedAttributes, 'x1', 'y1', 'x2', 'y2', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
    }

    static getBasePath(): string {
        return 'src/components/shape';
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }

    get centerX(): number {
        if (!this._centerX) {
            const x1 = Measurement.toMM(this.x1);
            const x2 = Measurement.toMM(this.x2);
            this._centerX = (x1 + x2) / 2;
        }
        return this._centerX;
    }

    set centerX(value: number) {
        this.x1 = Measurement.deltaFromMM(this.x1, value - this.centerX);
        this.x2 = Measurement.deltaFromMM(this.x2, value - this.centerX);
        this._centerX = value;
    }

    get centerY(): number {
        if (!this._centerY) {
            const y1 = Measurement.toMM(this.y1);
            const y2 = Measurement.toMM(this.y2);
            this._centerY = (y1 + y2) / 2;
        }
        return this._centerY;
    }

    set centerY(value: number) {
        this.y1 = Measurement.deltaFromMM(this.y1, value - this.centerY);
        this.y2 = Measurement.deltaFromMM(this.y2, value - this.centerY);
        this._centerY = value;
    }



    get x1(): string | null {
        return this.getAttribute('x1') || '0mm';
    }

    set x1(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('x1', value);
            this.ignoreUpdate = true;
            this._centerX = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('x1');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get y1(): string | null {
        return this.getAttribute('y1') || '0mm';
    }

    set y1(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('y1', value);
            this.ignoreUpdate = true;
            this._centerY = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('y1');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get x2(): string | null {
        return this.getAttribute('x2') || '0mm';
    }

    set x2(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('x2', value);
            this.ignoreUpdate = true;
            this._centerX = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('x2');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get y2(): string | null {
        return this.getAttribute('y2') || '0mm';
    }

    set y2(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('y2', value);
            this.ignoreUpdate = true;
            this._centerY = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('y2');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        const x1Value = style.getPropertyValue('--x1');
        const y1Value = style.getPropertyValue('--y1');
        const x2Value = style.getPropertyValue('--x2');
        const y2Value = style.getPropertyValue('--y2');

        if (x1Value) {
            this.x1 = x1Value;
            this._centerX = undefined;
        }

        if (y1Value) {
            this.y1 = y1Value;
            this._centerY = undefined;
        }

        if (x2Value) {
            this.x2 = x2Value;
            this._centerX = undefined;
        }

        if (y2Value) {
            this.y2 = y2Value;
            this._centerY = undefined;
        }
    }

    protected render() {
        this.ctx.lineCap = this.lineCap;
        this.ctx.moveTo(Measurement.toMM(this.x1), Measurement.toMM(this.y1));
        this.ctx.lineTo(Measurement.toMM(this.x2), Measurement.toMM(this.y2));
    }
}


customElements.define('app-line', Line);
