import { FilledShape } from '../FilledShape/FilledShape.js';
import { CircleShape } from '../Shape/Shapes/CircleShape.js';
import { MeasurementUtils } from '../Viewport/MeasurementUtils.js';
export class Circle extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'cx', 'cy', 'radius'];
    }
    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }
    createShape() {
        const params = {
            cx: this.getAttribute('cx') || '0',
            cy: this.getAttribute('cy') || '0',
            radius: this.getAttribute('radius') || '0',
            stroke: this.getAttribute('stroke') || '',
            'stroke-width': this.getAttribute('stroke-width') || '0',
            fill: this.getAttribute('fill') || ''
        };
        this.shape = new CircleShape(params);
    }
    get cx() {
        return this.shape ? this.shape.cx : 0;
    }
    set cx(value) {
        if (this.shape) {
            this.shape.cx = value;
        }
        this.setAttribute('cx', `${value}${MeasurementUtils.getUnitFromFactor(this.cxUnit)}`);
    }
    get cy() {
        return this.shape ? this.shape.cy : 0;
    }
    set cy(value) {
        if (this.shape) {
            this.shape.cy = value;
        }
        this.setAttribute('cy', `${value}${MeasurementUtils.getUnitFromFactor(this.cyUnit)}`);
    }
    get cxUnit() {
        return this.shape ? this.shape.cxUnit : 1;
    }
    set cxUnit(value) {
        if (this.shape) {
            this.shape.cxUnit = value;
        }
        this.setAttribute('cx', `${this.cx}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get cyUnit() {
        return this.shape ? this.shape.cyUnit : 1;
    }
    set cyUnit(value) {
        if (this.shape) {
            this.shape.cyUnit = value;
        }
        this.setAttribute('cy', `${this.cy}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get radius() {
        return this.shape ? this.shape.radius : 0;
    }
    set radius(value) {
        if (this.shape) {
            this.shape.radius = value;
        }
        this.setAttribute('radius', `${value}${MeasurementUtils.getUnitFromFactor(this.radiusUnit)}`);
    }
    get radiusUnit() {
        return this.shape ? this.shape.radiusUnit : 1;
    }
    set radiusUnit(value) {
        if (this.shape) {
            this.shape.radiusUnit = value;
        }
        this.setAttribute('radius', `${this.radius}${MeasurementUtils.getUnitFromFactor(value)}`);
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
        const cxValue = style.getPropertyValue('--cx');
        const cyValue = style.getPropertyValue('--cy');
        const radiusValue = style.getPropertyValue('--radius');
        if (cxValue) {
            this.cx = MeasurementUtils.parseMeasurement(cxValue);
            this.cxUnit = MeasurementUtils.getUnitFactor(cxValue);
        }
        if (cyValue) {
            this.cy = MeasurementUtils.parseMeasurement(cyValue);
            this.cyUnit = MeasurementUtils.getUnitFactor(cyValue);
        }
        if (radiusValue) {
            this.radius = MeasurementUtils.parseMeasurement(radiusValue);
            this.radiusUnit = MeasurementUtils.getUnitFactor(radiusValue);
        }
    }
    move(dx, dy) {
        if (this.shape) {
            this.shape.updateOffset(dx, dy);
        }
    }
}
customElements.define('app-circle', Circle);
//# sourceMappingURL=Circle.js.map