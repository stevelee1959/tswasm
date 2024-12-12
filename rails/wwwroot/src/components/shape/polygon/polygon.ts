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
        this._centerX = undefined;
        this._centerY = undefined;
    }

    get centerX(): number {
        if (this._centerX === undefined) {
            const pointsArray = this.parsePoints();
            const xValues = pointsArray.map(point => point.x);
            this._centerX = (Math.min(...xValues) + Math.max(...xValues)) / 2;
        }
        return this._centerX;
    }

    set centerX(value: number) {
        const deltaX = value - this.centerX;
        this.points = this.updatePoints(deltaX, 0);
        this._centerX = value;
    }

    get centerY(): number {
        if (this._centerY === undefined) {
            const pointsArray = this.parsePoints();
            const yValues = pointsArray.map(point => point.y);
            this._centerY = (Math.min(...yValues) + Math.max(...yValues)) / 2;
        }
        return this._centerY;
    }

    set centerY(value: number) {
        const deltaY = value - this.centerY;
        this.points = this.updatePoints(0, deltaY);
        this._centerY = value;
    }

    private parsePoints(): { x: number, y: number }[] {
        return this.points.split(' ').map(point => {
            const [x, y] = point.split(',').map(coord => Measurement.toMM(coord));
            return { x, y };
        });
    }

    private updatePoints(deltaX: number, deltaY: number): string {
        return this.parsePoints().map(point => {
            const newX = Measurement.deltaFromMM(point.x.toString(), deltaX);
            const newY = Measurement.deltaFromMM(point.y.toString(), deltaY);
            return `${newX},${newY}`;
        }).join(' ');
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
        const pointsArray = this.parsePoints();
        if (pointsArray.length > 0) {
            this.ctx.moveTo(pointsArray[0].x, pointsArray[0].y);
            pointsArray.slice(1).forEach(point => {
                this.ctx.lineTo(point.x, point.y);
            });
            this.ctx.closePath();
        }
    }
}

customElements.define('app-polygon', Polygon);
