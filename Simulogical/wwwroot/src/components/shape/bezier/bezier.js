import { BaseShape } from '../BaseShape/BaseShape.js';
import { BezierShape } from '../Shape/Shapes/BezierShape.js';
import { MeasurementUtils } from '../Viewport/MeasurementUtils.js';
export class Bezier extends BaseShape {
    static get observedAttributes() {
        return ['x1', 'y1', 'x2', 'y2', 'x3', 'y3', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
    }
    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }
    createShape() {
        const params = {
            x1: this.getAttribute('x1') || '0',
            y1: this.getAttribute('y1') || '0',
            x2: this.getAttribute('x2') || '0',
            y2: this.getAttribute('y2') || '0',
            x3: this.getAttribute('x3') || '0',
            y3: this.getAttribute('y3') || '0',
            stroke: this.getAttribute('stroke') || '',
            'stroke-width': this.getAttribute('stroke-width') || '0'
        };
        this.shape = new BezierShape(params);
    }
    get x1() {
        return this.shape ? this.shape.x1 : 0;
    }
    set x1(value) {
        if (this.shape) {
            this.shape.x1 = value;
        }
        this.setAttribute('x1', `${value}${MeasurementUtils.getUnitFromFactor(this.x1Unit)}`);
    }
    get y1() {
        return this.shape ? this.shape.y1 : 0;
    }
    set y1(value) {
        if (this.shape) {
            this.shape.y1 = value;
        }
        this.setAttribute('y1', `${value}${MeasurementUtils.getUnitFromFactor(this.y1Unit)}`);
    }
    get x1Unit() {
        return this.shape ? this.shape.x1Unit : 1;
    }
    set x1Unit(value) {
        if (this.shape) {
            this.shape.x1Unit = value;
        }
        this.setAttribute('x1', `${this.x1}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get y1Unit() {
        return this.shape ? this.shape.y1Unit : 1;
    }
    set y1Unit(value) {
        if (this.shape) {
            this.shape.y1Unit = value;
        }
        this.setAttribute('y1', `${this.y1}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get x2() {
        return this.shape ? this.shape.x2 : 0;
    }
    set x2(value) {
        if (this.shape) {
            this.shape.x2 = value;
        }
        this.setAttribute('x2', `${value}${MeasurementUtils.getUnitFromFactor(this.x2Unit)}`);
    }
    get y2() {
        return this.shape ? this.shape.y2 : 0;
    }
    set y2(value) {
        if (this.shape) {
            this.shape.y2 = value;
        }
        this.setAttribute('y2', `${value}${MeasurementUtils.getUnitFromFactor(this.y2Unit)}`);
    }
    get x2Unit() {
        return this.shape ? this.shape.x2Unit : 1;
    }
    set x2Unit(value) {
        if (this.shape) {
            this.shape.x2Unit = value;
        }
        this.setAttribute('x2', `${this.x2}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get y2Unit() {
        return this.shape ? this.shape.y2Unit : 1;
    }
    set y2Unit(value) {
        if (this.shape) {
            this.shape.y2Unit = value;
        }
        this.setAttribute('y2', `${this.y2}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get x3() {
        return this.shape ? this.shape.x3 : 0;
    }
    set x3(value) {
        if (this.shape) {
            this.shape.x3 = value;
        }
        this.setAttribute('x3', `${value}${MeasurementUtils.getUnitFromFactor(this.x3Unit)}`);
    }
    get y3() {
        return this.shape ? this.shape.y3 : 0;
    }
    set y3(value) {
        if (this.shape) {
            this.shape.y3 = value;
        }
        this.setAttribute('y3', `${value}${MeasurementUtils.getUnitFromFactor(this.y3Unit)}`);
    }
    get x3Unit() {
        return this.shape ? this.shape.x3Unit : 1;
    }
    set x3Unit(value) {
        if (this.shape) {
            this.shape.x3Unit = value;
        }
        this.setAttribute('x3', `${this.x3}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get y3Unit() {
        return this.shape ? this.shape.y3Unit : 1;
    }
    set y3Unit(value) {
        if (this.shape) {
            this.shape.y3Unit = value;
        }
        this.setAttribute('y3', `${this.y3}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get mmX() {
        return this.shape.mmX;
    }
    get mmY() {
        return this.shape.mmY;
    }
    updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        const x1Value = style.getPropertyValue('--x1');
        const y1Value = style.getPropertyValue('--y1');
        const x2Value = style.getPropertyValue('--x2');
        const y2Value = style.getPropertyValue('--y2');
        const x3Value = style.getPropertyValue('--x3');
        const y3Value = style.getPropertyValue('--y3');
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
        if (x3Value) {
            this.x3 = MeasurementUtils.parseMeasurement(x3Value);
            this.x3Unit = MeasurementUtils.getUnitFactor(x3Value);
        }
        if (y3Value) {
            this.y3 = MeasurementUtils.parseMeasurement(y3Value);
            this.y3Unit = MeasurementUtils.getUnitFactor(y3Value);
        }
    }
    move(dx, dy) {
        if (this.shape) {
            this.shape.updateOffset(dx, dy);
        }
    }
}
customElements.define('app-bezier', Bezier);
//# sourceMappingURL=Bezier.js.map