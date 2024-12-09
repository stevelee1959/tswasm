import { FilledShape } from '../FilledShape/FilledShape.js';
import { RectShape } from '../Shape/Shapes/RectShape.js';
import { MeasurementUtils } from '../Viewport/MeasurementUtils.js';
export class Rect extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'x', 'y', 'width', 'height', 'x-unit', 'y-unit', 'width-unit', 'height-unit'];
    }
    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }
    createShape() {
        const params = {
            x: this.getAttribute('x') || '0',
            y: this.getAttribute('y') || '0',
            width: this.getAttribute('width') || '0',
            height: this.getAttribute('height') || '0',
            stroke: this.getAttribute('stroke') || '',
            'stroke-width': this.getAttribute('stroke-width') || '0',
            fill: this.getAttribute('fill') || ''
        };
        this.shape = new RectShape(params);
    }
    get x() {
        return this.shape ? this.shape.x : 0;
    }
    set x(value) {
        if (this.shape) {
            this.shape.x = value;
        }
        this.setAttribute('x', `${value}${MeasurementUtils.getUnitFromFactor(this.xUnit)}`);
    }
    get y() {
        return this.shape ? this.shape.y : 0;
    }
    set y(value) {
        if (this.shape) {
            this.shape.y = value;
        }
        this.setAttribute('y', `${value}${MeasurementUtils.getUnitFromFactor(this.yUnit)}`);
    }
    get xUnit() {
        return this.shape ? this.shape.xUnit : 1;
    }
    set xUnit(value) {
        if (this.shape) {
            this.shape.xUnit = value;
        }
        this.setAttribute('x', `${this.x}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get yUnit() {
        return this.shape ? this.shape.yUnit : 1;
    }
    set yUnit(value) {
        if (this.shape) {
            this.shape.yUnit = value;
        }
        this.setAttribute('y', `${this.y}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get width() {
        return this.shape ? this.shape.width : 0;
    }
    set width(value) {
        if (this.shape) {
            this.shape.width = value;
        }
        this.setAttribute('width', `${value}${MeasurementUtils.getUnitFromFactor(this.widthUnit)}`);
    }
    get widthUnit() {
        return this.shape ? this.shape.widthUnit : 1;
    }
    set widthUnit(value) {
        if (this.shape) {
            this.shape.widthUnit = value;
        }
        this.setAttribute('width', `${this.width}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get height() {
        return this.shape ? this.shape.height : 0;
    }
    set height(value) {
        if (this.shape) {
            this.shape.height = value;
        }
        this.setAttribute('height', `${value}${MeasurementUtils.getUnitFromFactor(this.heightUnit)}`);
    }
    get heightUnit() {
        return this.shape ? this.shape.heightUnit : 1;
    }
    set heightUnit(value) {
        if (this.shape) {
            this.shape.heightUnit = value;
        }
        this.setAttribute('height', `${this.height}${MeasurementUtils.getUnitFromFactor(value)}`);
    }
    get mmX() {
        return this.shape ? this.shape.mmX : 0;
    }
    get mmY() {
        return this.shape ? this.shape.mmY : 0;
    }
    move(dx, dy) {
        if (this.shape) {
            this.shape.updateOffset(dx, dy);
        }
    }
    updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        const xValue = style.getPropertyValue('--x');
        const yValue = style.getPropertyValue('--y');
        const widthValue = style.getPropertyValue('--width');
        const heightValue = style.getPropertyValue('--height');
        if (xValue) {
            this.x = MeasurementUtils.parseMeasurement(xValue);
            this.xUnit = MeasurementUtils.getUnitFactor(xValue);
        }
        if (yValue) {
            this.y = MeasurementUtils.parseMeasurement(yValue);
            this.yUnit = MeasurementUtils.getUnitFactor(yValue);
        }
        if (widthValue) {
            this.width = MeasurementUtils.parseMeasurement(widthValue);
            this.widthUnit = MeasurementUtils.getUnitFactor(widthValue);
        }
        if (heightValue) {
            this.height = MeasurementUtils.parseMeasurement(heightValue);
            this.heightUnit = MeasurementUtils.getUnitFactor(heightValue);
        }
        const right = parseFloat(style.right);
        if (!isNaN(right)) {
            this.width += right - (this.x + this.width);
        }
        const bottom = parseFloat(style.bottom);
        if (!isNaN(bottom)) {
            this.height += bottom - (this.y + this.height);
        }
    }
}
customElements.define('app-rect', Rect);
//# sourceMappingURL=Rect.js.map