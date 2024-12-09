import { LineShape } from '../lineshape/linesshape.js';
import { MeasurementUtils } from '../../viewport/measurementutils.js';

export class Line extends LineShape {
    static get observedAttributes() {
        return [...LineShape.observedAttributes, 'x1', 'y1', 'x2', 'y2', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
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
        this.x1 = MeasurementUtils.updateFromMM(this.x1, value);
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
        this.y1 = MeasurementUtils.updateFromMM(this.y1, value);
        this.ignoreUpdate = false;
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
            this.mmX = MeasurementUtils.parseMeasurement(value);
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
            this.mmX = MeasurementUtils.parseMeasurement(value);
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
            this.mmX = MeasurementUtils.parseMeasurement(value);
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
            this.mmX = MeasurementUtils.parseMeasurement(value);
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
        }

        if (y1Value) {
            this.y1 = y1Value;
        }

        if (x2Value) {
            this.x2 = x2Value;
        }

        if (y2Value) {
            this.y2 = y2Value;
        }
    }

    protected render() {
        this.ctx.lineCap = this.lineCap;
        this.ctx.moveTo(MeasurementUtils.parseMeasurement(this.x1), MeasurementUtils.parseMeasurement(this.y1));
        this.ctx.lineTo(MeasurementUtils.parseMeasurement(this.x2), MeasurementUtils.parseMeasurement(this.y2));
    }

    public move(dx: number, dy: number) {
        this.mmX += dx;
        this.mmY += dy;
    }
}


customElements.define('app-line', Line);
