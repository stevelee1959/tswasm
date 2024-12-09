import { BaseShape } from '../baseshape/baseshape.js';
import { MeasurementUtils } from '../../viewport/measurementutils.js';
export class Polygon extends BaseShape {
    static get observedAttributes() {
        return [...BaseShape.observedAttributes, 'points'];
    }
    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }
    get points() {
        return this.getAttribute('points') || '';
    }
    set points(value) {
        this.setAttribute('points', value);
    }
    updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.points = this.getCSSValue({
            '--points': style.getPropertyValue('--points'),
            item: this.points
        });
    }
    render() {
        this.ctx.moveTo(MeasurementUtils.parseMeasurement(this.points[0]), MeasurementUtils.parseMeasurement(this.points[1]));
        //     this.points.slice(2).forEach(point => {
        //        ctx.lineTo(point.x * point.xUnit, point.y * point.yUnit);
        //    });
        this.ctx.closePath();
    }
    move(dx, dy) {
        this.mmX += dx;
        this.mmY += dy;
    }
}
customElements.define('app-polygon', Polygon);
//# sourceMappingURL=polygon.js.map