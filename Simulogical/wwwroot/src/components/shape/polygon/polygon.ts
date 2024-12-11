import { BaseShape } from '../baseshape/baseshape.js';
import { Measurement } from '../../measurement/measurement.js';

export class Polygon extends BaseShape {
    static get observedAttributes() {
        return [...BaseShape.observedAttributes, 'points'];
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }

    static getBasePath(): string {
        return 'src/components/shape';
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
        this.ctx.moveTo(Measurement.toMM(this.points[0]), Measurement.toMM(this.points[1]));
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
