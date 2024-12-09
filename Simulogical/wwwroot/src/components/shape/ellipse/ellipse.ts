import { FilledShape } from '../filledshape/filledshape.js';

import { MeasurementUtils } from '../../viewport/measurementutils.js';

export class Ellipse extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'cx', 'cy', 'radius-x', 'radius-y', 'start-angle', 'end-angle', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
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
        this.cx = MeasurementUtils.updateFromMM(this.cx, value);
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
        this.cy = MeasurementUtils.updateFromMM(this.cy, value);
        this.ignoreUpdate = false;
    }

    get cx(): string | null {
        return this.getAttribute('cx') || '0mm';
    }

    set cx(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('cx', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('cx');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get cy(): string | null {
        return this.getAttribute('cy') || '0mm';
    }

    set cy(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('cy', value);
            this.ignoreUpdate = true;
            this.mmX = MeasurementUtils.parseMeasurement(value);
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('cy');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get radiusX(): string | null {
        return this.getAttribute('radius-x') || '0mm';
    }

    set radiusX(value: string) {
        if (value) {
            this.setAttribute('radius-x', value);
        } else {
            this.removeAttribute('radius-x');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get radiusY(): string | null {
        return this.getAttribute('radius-y') || '0mm';
    }

    set radiusY(value: string) {
        if (value) {
            this.setAttribute('radius-y', value);
        } else {
            this.removeAttribute('radius-y');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get startAngle(): number {
        return Number(this.getAttribute('start-angle')) || 0;
    }

    set startAngle(value: number) {
        this.setAttribute('start-angle', value.toString());
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get endAngle(): number {
        return Number(this.getAttribute('end-angle')) || 0;
    }

    set endAngle(value: number) {
        this.setAttribute('end-angle', value.toString());
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    protected updateFromCSS() {

        super.updateFromCSS();

        const style = getComputedStyle(this);
        const cxValue = style.getPropertyValue('--cx');
        const cyValue = style.getPropertyValue('--cy');
        const radiusX = style.getPropertyValue('--radius-x');
        const radiusY = style.getPropertyValue('--radius-y');
        const startAngle = style.getPropertyValue('--start-angle');
        const endAngle = style.getPropertyValue('--end-angle');

        if (cxValue) {
            this.cx = cxValue;
        }

        if (cyValue) {
            this.cy = cyValue;
        }

        if (radiusX) {
            this.radiusX = radiusX;
        }

        if (radiusY) {
            this.radiusY = radiusY;
        }

        if (startAngle) {
            this.startAngle = Number(startAngle) || 0;
        }

        if (endAngle) {
            this.endAngle = Number(endAngle) || 0;
        }

    }

    protected render() {
        this.ctx.ellipse(
            MeasurementUtils.parseMeasurement(this.cx),
            MeasurementUtils.parseMeasurement(this.cy),
            MeasurementUtils.parseMeasurement(this.radiusX),
            MeasurementUtils.parseMeasurement(this.radiusY),
            0,
            0,
            2 * Math.PI
        );
    }

    public move(dx: number, dy: number) {
        this.mmX += dx;
        this.mmY += dy;
    }

}
customElements.define('app-ellipse', Ellipse);
