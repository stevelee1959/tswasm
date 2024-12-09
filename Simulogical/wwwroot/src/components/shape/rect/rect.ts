import { FilledShape } from '../filledshape/filledshape.js';
import { MeasurementUtils } from '../../viewport/measurementutils.js';

export class Rect extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'x', 'y', 'width', 'height'];
    }

    get mmx() {
        return super.mmX;
    }

    set mmX(value: number) {
        if (this.ignoreUpdate) {
            return;
        }

        super.mmX = value;
        this.ignoreUpdate = true;
        this.x = MeasurementUtils.updateFromMM(this.x, value);
        this.ignoreUpdate = false;
    }

    get mmY() {
        return super.mmY;
    }

    set mmY(value: number) {
        if (this.ignoreUpdate) {
            return;
        }

        super.mmY = value;
        this.ignoreUpdate = true;
        this.y = MeasurementUtils.updateFromMM(this.y, value);
        this.ignoreUpdate = false;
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
            this.mmX = MeasurementUtils.parseMeasurement(value);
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
            this.mmX = MeasurementUtils.parseMeasurement(value);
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
            this.mmX = MeasurementUtils.parseMeasurement(value);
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
            this.mmX = MeasurementUtils.parseMeasurement(value);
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
        }

        if (y) {
            this.y = y;
        }

        if (width) {
            this.width = width;
        }

        if (height) {
            this.height = height;
        }
    }

    protected render() {
        this.ctx.rect(MeasurementUtils.parseMeasurement(this.x), MeasurementUtils.parseMeasurement(this.y), MeasurementUtils.parseMeasurement(this.width), MeasurementUtils.parseMeasurement(this.height));
    }

    public move(dx: number, dy: number) {
        this.mmX += dx;
        this.mmY += dy;
    }
}

customElements.define('app-rect', Rect);
