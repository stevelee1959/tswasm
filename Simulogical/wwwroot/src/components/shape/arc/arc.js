import { BaseShape } from '../baseshape/baseshape.js';
import { Measurement } from '../../measurement/measurement.js';
export class Arc extends BaseShape {
    static get observedAttributes() {
        return [...BaseShape.observedAttributes, 'cx', 'cy', 'radius', 'start-angle', 'end-angle', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
    }
    static getBasePath() {
        return 'src/components/shape';
    }
    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }
    get centerX() {
        if (!this._centerX) {
            this._centerX = Measurement.toMM(this.cx);
        }
        return this._centerX;
    }
    set centerX(value) {
        this.cx = Measurement.deltaFromMM(this.cx, value - this.centerX);
        this._centerX = value;
    }
    get centerY() {
        if (!this._centerY) {
            this._centerY = Measurement.toMM(this.cy);
        }
        return this._centerY;
    }
    set centerY(value) {
        this.cy = Measurement.deltaFromMM(this.cy, value - this.centerY);
        this._centerY = value;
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
            this._centerX = undefined;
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
            this._centerY = undefined;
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
            this._centerX = undefined;
        }
        if (cyValue) {
            this.cy = cyValue;
            this._centerY = undefined;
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
        this.ctx.arc(Measurement.toMM(this.cx), Measurement.toMM(this.cy), Measurement.toMM(this.radius), this.startAngle * Math.PI / 180, this.endAngle * Math.PI / 180);
    }
}
customElements.define('app-arc', Arc);
//# sourceMappingURL=arc.js.map