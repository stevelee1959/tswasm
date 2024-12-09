import { FilledShape } from '../FilledShape/FilledShape.js';
import { EllipseShape } from '../Shape/Shapes/EllipseShape.js';
import { Shape } from '../Shape/Shape.js';
import { MeasurementUtils } from '../Viewport/MeasurementUtils.js';

export class Ellipse extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'cx', 'cy', 'rx', 'ry'];
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }

    protected createShape() {
        const params: { [key: string]: string } = {
            cx: this.getAttribute('cx') || '0',
            cy: this.getAttribute('cy') || '0',
            rx: this.getAttribute('rx') || '0',
            ry: this.getAttribute('ry') || '0',
            stroke: this.getAttribute('stroke') || '',
            'stroke-width': this.getAttribute('stroke-width') || '0',
            fill: this.getAttribute('fill') || ''
        };
        this.shape = new EllipseShape(params);
    }

    get cx(): number {
        return this.shape ? this.shape.cx! : 0;
    }

    set cx(value: number) {
        if (this.shape) {
            this.shape.cx = value;
        }
        this.setAttribute('cx', `${value}${MeasurementUtils.getUnitFromFactor(this.cxUnit)}`);
    }

    get cy(): number {
        return this.shape ? this.shape.cy! : 0;
    }

    set cy(value: number) {
        if (this.shape) {
            this.shape.cy = value;
        }
        this.setAttribute('cy', `${value}${MeasurementUtils.getUnitFromFactor(this.cyUnit)}`);
    }

    get cxUnit(): number {
        return this.shape ? this.shape.cxUnit! : 1;
    }

    set cxUnit(value: number) {
        if (this.shape) {
            this.shape.cxUnit = value;
        }
        this.setAttribute('cx', `${this.cx}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get cyUnit(): number {
        return this.shape ? this.shape.cyUnit! : 1;
    }

    set cyUnit(value: number) {
        if (this.shape) {
            this.shape.cyUnit = value;
        }
        this.setAttribute('cy', `${this.cy}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get rx(): number {
        return this.shape ? (this.shape as EllipseShape).rx! : 0;
    }

    set rx(value: number) {
        if (this.shape) {
            (this.shape as EllipseShape).rx = value;
        }
        this.setAttribute('rx', `${value}${MeasurementUtils.getUnitFromFactor(this.rxUnit)}`);
    }

    get rxUnit(): number {
        return this.shape ? (this.shape as EllipseShape).rxUnit! : 1;
    }

    set rxUnit(value: number) {
        if (this.shape) {
            (this.shape as EllipseShape).rxUnit = value;
        }
        this.setAttribute('rx', `${this.rx}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get ry(): number {
        return this.shape ? (this.shape as EllipseShape).ry! : 0;
    }

    set ry(value: number) {
        if (this.shape) {
            (this.shape as EllipseShape).ry = value;
        }
        this.setAttribute('ry', `${value}${MeasurementUtils.getUnitFromFactor(this.ryUnit)}`);
    }

    get ryUnit(): number {
        return this.shape ? (this.shape as EllipseShape).ryUnit! : 1;
    }

    set ryUnit(value: number) {
        if (this.shape) {
            (this.shape as EllipseShape).ryUnit = value;
        }
        this.setAttribute('ry', `${this.ry}${MeasurementUtils.getUnitFromFactor(value)}`);
    }

    get mmX(): number {
        return (this.shape as EllipseShape).mmX;
    }

    get mmY(): number {
        return (this.shape as EllipseShape).mmY;
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        const cxValue = style.getPropertyValue('--cx');
        const cyValue = style.getPropertyValue('--cy');
        const rxValue = style.getPropertyValue('--rx');
        const ryValue = style.getPropertyValue('--ry');

        if (cxValue) {
            this.cx = MeasurementUtils.parseMeasurement(cxValue);
            this.cxUnit = MeasurementUtils.getUnitFactor(cxValue);
        }

        if (cyValue) {
            this.cy = MeasurementUtils.parseMeasurement(cyValue);
            this.cyUnit = MeasurementUtils.getUnitFactor(cyValue);
        }

        if (rxValue) {
            this.rx = MeasurementUtils.parseMeasurement(rxValue);
            this.rxUnit = MeasurementUtils.getUnitFactor(rxValue);
        }

        if (ryValue) {
            this.ry = MeasurementUtils.parseMeasurement(ryValue);
            this.ryUnit = MeasurementUtils.getUnitFactor(ryValue);
        }
    }

    public move(dx: number, dy: number) {
        if (this.shape) {
            (this.shape as EllipseShape).updateOffset(dx, dy);
        }
    }
}

customElements.define('app-ellipse', Ellipse);
