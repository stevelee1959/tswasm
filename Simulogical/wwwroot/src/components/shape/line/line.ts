import { BaseShape } from '../BaseShape/BaseShape.js';
import { LineShape } from '../Shape/Shapes/LineShape.js';
import { Shape } from '../Shape/Shape.js';
import { MeasurementUtils } from '../Viewport/MeasurementUtils.js';

export class Line extends BaseShape {
    static get observedAttributes() {
        return ['x1', 'y1', 'x2', 'y2', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }

    protected createShape() {
        const params: { [key: string]: string } = {
            x1: this.getAttribute('x1') || '0',
            y1: this.getAttribute('y1') || '0',
            x2: this.getAttribute('x2') || '0',
            y2: this.getAttribute('y2') || '0',
            stroke: this.getAttribute('stroke') || '',
            'stroke-width': this.getAttribute('stroke-width') || '0'
        };
        this.shape = new LineShape(params);
    }

    get x1(): number {
        return this.shape ? (this.shape as LineShape).x1! : 0;
    }

    set x1(value: number) {
        if (this.shape) {
            (this.shape as LineShape).x1 = value;
        }
        this.setAttribute('x1', `${value}${MeasurementUtils.getUnitFromFactor(this.x1Unit)}`);
    }

    get y1(): number {
        return this.shape ? (this.shape as LineShape).y1! : 0;
    }

    set y1(value: number) {
        if (this.shape) {
            (this.shape as LineShape).y1 = value;
        }
        this.setAttribute('y1', `${value}${MeasurementUtils.getUnitFromFactor(this.y1Unit)}`);
    }

    get x1Unit(): number {
        return this.shape ? (this.shape as LineShape).x1Unit! : 1;
    }

    set x1Unit(value: number) {
        if (this.shape) {
            (this.shape as LineShape).x1Unit = value;
        }
        this.setAttribute('x1', `${this.x1}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get y1Unit(): number {
        return this.shape ? (this.shape as LineShape).y1Unit! : 1;
    }

    set y1Unit(value: number) {
        if (this.shape) {
            (this.shape as LineShape).y1Unit = value;
        }
        this.setAttribute('y1', `${this.y1}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get x2(): number {
        return this.shape ? (this.shape as LineShape).x2! : 0;
    }

    set x2(value: number) {
        if (this.shape) {
            (this.shape as LineShape).x2 = value;
        }
        this.setAttribute('x2', `${value}${MeasurementUtils.getUnitFromFactor(this.x2Unit)}`);
    }

    get y2(): number {
        return this.shape ? (this.shape as LineShape).y2! : 0;
    }

    set y2(value: number) {
        if (this.shape) {
            (this.shape as LineShape).y2 = value;
        }
        this.setAttribute('y2', `${value}${MeasurementUtils.getUnitFromFactor(this.y2Unit)}`);
    }

    get x2Unit(): number {
        return this.shape ? (this.shape as LineShape).x2Unit! : 1;
    }

    set x2Unit(value: number) {
        if (this.shape) {
            (this.shape as LineShape).x2Unit = value;
        }
        this.setAttribute('x2', `${this.x2}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get y2Unit(): number {
        return this.shape ? (this.shape as LineShape).y2Unit! : 1;
    }

    set y2Unit(value: number) {
        if (this.shape) {
            (this.shape as LineShape).y2Unit = value;
        }
        this.setAttribute('y2', `${this.y2}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get mmX(): number {
        return (this.shape as LineShape).mmX;
    }

    get mmY(): number {
        return (this.shape as LineShape).mmY;
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        const x1Value = style.getPropertyValue('--x1');
        const y1Value = style.getPropertyValue('--y1');
        const x2Value = style.getPropertyValue('--x2');
        const y2Value = style.getPropertyValue('--y2');

        if (x1Value) {
            this.x1 = MeasurementUtils.parseMeasurement(x1Value);
            this.x1Unit = MeasurementUtils.getUnitFactor(x1Value);
        }

        if (y1Value) {
            this.y1 = MeasurementUtils.parseMeasurement(y1Value);
            this.y1Unit = MeasurementUtils.getUnitFactor(y1Value);
        }

        if (x2Value) {
            this.x2 = MeasurementUtils.parseMeasurement(x2Value);
            this.x2Unit = MeasurementUtils.getUnitFactor(x2Value);
        }

        if (y2Value) {
            this.y2 = MeasurementUtils.parseMeasurement(y2Value);
            this.y2Unit = MeasurementUtils.getUnitFactor(y2Value);
        }
    }

    public move(dx: number, dy: number) {
        if (this.shape) {
            (this.shape as LineShape).updateOffset(dx, dy);
        }
    }
}

customElements.define('app-line', Line);
