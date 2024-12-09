import { FilledShape } from '../FilledShape/FilledShape.js';
import { RectShape } from '../Shape/Shapes/RectShape.js';
import { Shape } from '../Shape/Shape.js';
import { MeasurementUtils } from '../Viewport/MeasurementUtils.js';

export class Rect extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'x', 'y', 'width', 'height', 'x-unit', 'y-unit', 'width-unit', 'height-unit'];
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }

    protected createShape() {
        const params: { [key: string]: string } = {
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

    get x(): number {
        return this.shape ? this.shape.x! : 0;
    }

    set x(value: number) {
        if (this.shape) {
            this.shape.x = value;
        }
        this.setAttribute('x', `${value}${MeasurementUtils.getUnitFromFactor(this.xUnit)}`);
    }

    get y(): number {
        return this.shape ? this.shape.y! : 0;
    }

    set y(value: number) {
        if (this.shape) {
            this.shape.y = value;
        }
        this.setAttribute('y', `${value}${MeasurementUtils.getUnitFromFactor(this.yUnit)}`);
    }

    get xUnit(): number {
        return this.shape ? this.shape.xUnit! : 1;
    }

    set xUnit(value: number) {
        if (this.shape) {
            this.shape.xUnit = value;
        }
        this.setAttribute('x', `${this.x}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get yUnit(): number {
        return this.shape ? this.shape.yUnit! : 1;
    }

    set yUnit(value: number) {
        if (this.shape) {
            this.shape.yUnit = value;
        }
        this.setAttribute('y', `${this.y}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get width(): number {
        return this.shape ? (this.shape as RectShape).width! : 0;
    }

    set width(value: number) {
        if (this.shape) {
            (this.shape as RectShape).width = value;
        }
        this.setAttribute('width', `${value}${MeasurementUtils.getUnitFromFactor(this.widthUnit)}`);
    }

    get widthUnit(): number {
        return this.shape ? (this.shape as RectShape).widthUnit! : 1;
    }

    set widthUnit(value: number) {
        if (this.shape) {
            (this.shape as RectShape).widthUnit = value;
        }
        this.setAttribute('width', `${this.width}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get height(): number {
        return this.shape ? (this.shape as RectShape).height! : 0;
    }

    set height(value: number) {
        if (this.shape) {
            (this.shape as RectShape).height = value;
        }
        this.setAttribute('height', `${value}${MeasurementUtils.getUnitFromFactor(this.heightUnit)}`);
    }

    get heightUnit(): number {
        return this.shape ? (this.shape as RectShape).heightUnit! : 1;
    }

    set heightUnit(value: number) {
        if (this.shape) {
            (this.shape as RectShape).heightUnit = value;
        }
        this.setAttribute('height', `${this.height}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get mmX(): number {
        return this.shape ? (this.shape as RectShape).mmX : 0;
    }

    get mmY(): number {
        return this.shape ? (this.shape as RectShape).mmY : 0;
    }

    public move(dx: number, dy: number) {
        if (this.shape) {
            (this.shape as RectShape).updateOffset(dx, dy);
        }
    }

    protected updateFromCSS() {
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
