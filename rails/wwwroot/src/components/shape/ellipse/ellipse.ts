import { FilledShape } from '../filledshape/filledshape.js';

import { Measurement } from '../../measurement/measurement.js';

export class Ellipse extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'cx', 'cy', 'radius-x', 'radius-y', 'start-angle', 'end-angle', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
    }

    static getBasePath(): string {
        return 'src/components/shape';
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }

    get centerX(): number {
        if (!this._centerX) {
            this._centerX = Measurement.toMM(this.cx);
        }
        return this._centerX;
    }

    set centerX(value: number) {
        this.cx = Measurement.deltaFromMM(this.cx, value - this.centerX);
        this._centerX = value;
    }

    get centerY(): number {
        if (!this._centerY) {
            this._centerY = Measurement.toMM(this.cy);
        }
        return this._centerY;
    }

    set centerY(value: number) {
        this.cy = Measurement.deltaFromMM(this.cy, value - this.centerY);
        this._centerY = value;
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
            this._centerX = undefined;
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
            this._centerY = undefined;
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
            this._centerX = undefined;
        }

        if (cyValue) {
            this.cy = cyValue;
            this._centerY = undefined;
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
            Measurement.toMM(this.cx),
            Measurement.toMM(this.cy),
            Measurement.toMM(this.radiusX),
            Measurement.toMM(this.radiusY),
            0,
            0,
            2 * Math.PI
        );
    }
}
customElements.define('app-ellipse', Ellipse);
