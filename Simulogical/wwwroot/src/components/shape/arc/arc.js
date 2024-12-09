import { BaseShape } from '../BaseShape/BaseShape.js';
import { ArcShape } from '../Shape/Shapes/ArcShape.js';
import { Shape } from '../Shape/Shape.js';
import { MeasurementUtils } from '../Viewport/MeasurementUtils.js';
export class Arc extends BaseShape {
    static get observedAttributes() {
        return ['cx', 'cy', 'radius', 'start-angle', 'end-angle', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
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
            'start-angle': this.getAttribute('start-angle') || '0',
            'end-angle': this.getAttribute('end-angle') || '0',
            stroke: this.getAttribute('stroke') || '',
            'stroke-width': this.getAttribute('stroke-width') || '0'
        };
        this.shape = new ArcShape(params);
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
        return this.shape ? this.shape.mmX : 0;
    }
    get mmY() {
        return this.shape ? this.shape.mmY : 0;
    }
    get startAngle() {
        return Number(this.getAttribute('start-angle')) || 0;
    }
    set startAngle(value) {
        this.setAttribute('start-angle', value.toString());
    }
    get endAngle() {
        return Number(this.getAttribute('end-angle')) || 0;
    }
    set endAngle(value) {
        this.setAttribute('end-angle', value.toString());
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
        this.startAngle = Shape.getCSSValue({
            '--start-angle': style.getPropertyValue('--start-angle'),
            item: this.startAngle
        });
        this.endAngle = Shape.getCSSValue({
            '--end-angle': style.getPropertyValue('--end-angle'),
            item: this.endAngle
        });
    }
    move(dx, dy) {
        if (this.shape) {
            this.shape.updateOffset(dx, dy);
        }
    }
}
customElements.define('app-arc', Arc);
//# sourceMappingURL=Arc.js.map