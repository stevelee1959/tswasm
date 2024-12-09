import { BaseShape } from '../baseshape/baseshape.js';
import { MeasurementUtils } from '../../viewport/measurementutils.js';
export class Arc extends BaseShape {
    static get observedAttributes() {
        return [...BaseShape.observedAttributes, 'cx', 'cy', 'radius', 'start-angle', 'end-angle', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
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
        this.cx = MeasurementUtils.updateFromMM(this.cx, value);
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
        this.cy = MeasurementUtils.updateFromMM(this.cy, value);
        this.ignoreUpdate = false;
    }
    get cx() {
        return this.getAttribute('cx') || '0mm';
    }
    set cx(value) {
        if (this.ignoreUpdate) {
            return;
        }
        if (value) {
            this.setAttribute('cx', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        }
        else {
            this.removeAttribute('cx');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get cy() {
        return this.getAttribute('cy') || '0mm';
    }
    set cy(value) {
        if (this.ignoreUpdate) {
            return;
        }
        if (value) {
            this.setAttribute('cy', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        }
        else {
            this.removeAttribute('cy');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get radius() {
        return this.getAttribute('radius') || '0mm';
    }
    set radius(value) {
        if (value) {
            this.setAttribute('radius', value);
        }
        else {
            this.removeAttribute('radius');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get startAngle() {
        return Number(this.getAttribute('start-angle')) || 0;
    }
    set startAngle(value) {
        this.setAttribute('start-angle', value.toString());
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    get endAngle() {
        return Number(this.getAttribute('end-angle')) || 0;
    }
    set endAngle(value) {
        this.setAttribute('end-angle', value.toString());
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }
    updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        const cxValue = style.getPropertyValue('--cx');
        const cyValue = style.getPropertyValue('--cy');
        const radius = style.getPropertyValue('--radius');
        const startAngle = style.getPropertyValue('--start-angle');
        const endAngle = style.getPropertyValue('--end-angle');
        if (cxValue) {
            this.cx = cxValue;
        }
        if (cyValue) {
            this.cy = cyValue;
        }
        if (radius) {
            this.radius = radius;
        }
        if (startAngle) {
            this.startAngle = Number(startAngle) || 0;
        }
        if (endAngle) {
            this.endAngle = Number(endAngle) || 0;
        }
    }
    render() {
        this.ctx.arc(MeasurementUtils.parseMeasurement(this.cx), MeasurementUtils.parseMeasurement(this.cy), MeasurementUtils.parseMeasurement(this.radius), this.startAngle * Math.PI / 180, this.endAngle * Math.PI / 180);
    }
    move(dx, dy) {
        this.mmX += dx;
        this.mmY += dy;
    }
}
customElements.define('app-arc', Arc);
//# sourceMappingURL=arc.js.map