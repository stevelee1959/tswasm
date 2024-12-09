import { BaseShape } from '../BaseShape/BaseShape.js';
import { PolygonShape } from '../Shape/Shapes/PolygonShape.js';
import { Shape } from '../Shape/Shape.js';
export class Polygon extends BaseShape {
    static get observedAttributes() {
        return ['points', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width', 'fill'];
    }
    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }
    createShape() {
        const params = {
            points: this.getAttribute('points') || '',
            stroke: this.getAttribute('stroke') || '',
            'stroke-width': this.getAttribute('stroke-width') || '0',
            fill: this.getAttribute('fill') || ''
        };
        this.shape = new PolygonShape(params);
    }
    get points() {
        return this.getAttribute('points') || '';
    }
    set points(value) {
        this.setAttribute('points', value);
    }
    get mmX() {
        return this.shape.mmX;
    }
    get mmY() {
        return this.shape.mmY;
    }
    move(dx, dy) {
        if (this.shape) {
            this.shape.updateOffset(dx, dy);
        }
    }
    updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.points = Shape.getCSSValue({
            '--points': style.getPropertyValue('--points'),
            item: this.points
        });
    }
}
customElements.define('app-polygon', Polygon);
//# sourceMappingURL=Polygon.js.map