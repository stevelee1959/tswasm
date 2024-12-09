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

    get points(): string {
        return this.getAttribute('points') || '';
    }

    set points(value: string) {
        this.setAttribute('points', value);
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.points = this.getCSSValue({
            '--points': style.getPropertyValue('--points'),
            item: this.points
        });
    }

    protected render() {
        this.ctx.moveTo(MeasurementUtils.parseMeasurement(this.points[0]), MeasurementUtils.parseMeasurement(this.points[1]));
   //     this.points.slice(2).forEach(point => {
    //        ctx.lineTo(point.x * point.xUnit, point.y * point.yUnit);
    //    });
        this.ctx.closePath();
    }

    public move(dx: number, dy: number) {
        this.mmX += dx;
        this.mmY += dy;
    }
}

customElements.define('app-polygon', Polygon);
