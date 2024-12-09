import { BaseShape } from '../baseshape/baseshape.js';
import { MeasurementUtils } from '../../viewport/measurementutils.js';
export class Bezier extends BaseShape {
    static get observedAttributes() {
        return [...BaseShape.observedAttributes, 'x1', 'y1', 'x2', 'y2', 'x3', 'y3', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
    }
    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }
    get mmx() {
        return super.mmX;
    }
    set mmX(value) {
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
    set mmY(value) {
        if (this.ignoreUpdate) {
            return;
        }
        super.mmY = value;
        this.ignoreUpdate = true;
        this.y1 = MeasurementUtils.updateFromMM(this.y1, value);
        this.ignoreUpdate = false;
    }
    get x1() {
        return this.getAttribute('x1') || '0mm';
    }
    set x1(value) {
        if (this.ignoreUpdate) {
            return;
        }
        if (value) {
            this.setAttribute('x1', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        }
        else {
            this.removeAttribute('x1');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get y1() {
        return this.getAttribute('y1') || '0mm';
    }
    set y1(value) {
        if (this.ignoreUpdate) {
            return;
        }
        if (value) {
            this.setAttribute('y1', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        }
        else {
            this.removeAttribute('y1');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get x2() {
        return this.getAttribute('x2') || '0mm';
    }
    set x2(value) {
        if (this.ignoreUpdate) {
            return;
        }
        if (value) {
            this.setAttribute('x2', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        }
        else {
            this.removeAttribute('x2');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get y2() {
        return this.getAttribute('y2') || '0mm';
    }
    set y2(value) {
        if (this.ignoreUpdate) {
            return;
        }
        if (value) {
            this.setAttribute('y2', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        }
        else {
            this.removeAttribute('y2');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get x3() {
        return this.getAttribute('x3') || '0mm';
    }
    set x3(value) {
        if (this.ignoreUpdate) {
            return;
        }
        if (value) {
            this.setAttribute('x3', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        }
        else {
            this.removeAttribute('x3');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get y3() {
        return this.getAttribute('y3') || '0mm';
    }
    set y3(value) {
        if (this.ignoreUpdate) {
            return;
        }
        if (value) {
            this.setAttribute('y3', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        }
        else {
            this.removeAttribute('y3');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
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
        if (x3Value) {
            this.x3 = x3Value;
        }
        if (y3Value) {
            this.y3 = y3Value;
        }
    }
    render() {
        this.ctx.bezierCurveTo(MeasurementUtils.parseMeasurement(this.x1), MeasurementUtils.parseMeasurement(this.y1), MeasurementUtils.parseMeasurement(this.x2), MeasurementUtils.parseMeasurement(this.y2), MeasurementUtils.parseMeasurement(this.x3), MeasurementUtils.parseMeasurement(this.y3));
    }
    move(dx, dy) {
        this.mmX += dx;
        this.mmY += dy;
    }
}
customElements.define('app-bezier', Bezier);
//# sourceMappingURL=bezier.js.map