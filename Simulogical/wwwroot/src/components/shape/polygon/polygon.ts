import { BaseShape } from '../BaseShape/BaseShape.js';
import { PolygonShape } from '../Shape/Shapes/PolygonShape.js';
import { Shape } from '../Shape/Shape.js';
import { MeasurementUtils } from '../Viewport/MeasurementUtils.js';

export class Polygon extends BaseShape {
    static get observedAttributes() {
        return ['points', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width', 'fill'];
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }

    protected createShape() {
        const params: { [key: string]: string } = {
            points: this.getAttribute('points') || '',
            stroke: this.getAttribute('stroke') || '',
            'stroke-width': this.getAttribute('stroke-width') || '0',
            fill: this.getAttribute('fill') || ''
        };
        this.shape = new PolygonShape(params);
    }

    get points(): string {
        return this.getAttribute('points') || '';
    }

    set points(value: string) {
        this.setAttribute('points', value);
    }

    get mmX(): number {
        return (this.shape as PolygonShape).mmX;
    }

    get mmY(): number {
        return (this.shape as PolygonShape).mmY;
    }

    public move(dx: number, dy: number) {
        if (this.shape) {
            (this.shape as PolygonShape).updateOffset(dx, dy);
        }
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.points = Shape.getCSSValue({
            '--points': style.getPropertyValue('--points'),
            item: this.points
        });
    }
}

customElements.define('app-polygon', Polygon);
