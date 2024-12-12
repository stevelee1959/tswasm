import { BaseShape } from '../baseshape/baseshape.js';
import { Measurement } from '../../measurement/measurement.js';

export class Bezier extends BaseShape {

    static get observedAttributes() {
        return [...BaseShape.observedAttributes, 'x1', 'y1', 'x2', 'y2', 'x3', 'y3', 'rotate', 'transform', 'selected', 'stroke', 'stroke-width'];
    }

    static getBasePath(): string {
        return 'src/components/shape';
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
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
        this.updatePoints(deltaX, 0);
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
        this.updatePoints(0, deltaY);
        this._centerY = value;
    }

    get x1(): string | null {
        return this.getAttribute('x1') || '0mm';
    }

    set x1(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('x1', value);
            this.ignoreUpdate = true;
            this._centerX = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('x1');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get y1(): string | null {
        return this.getAttribute('y1') || '0mm';
    }

    set y1(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('y1', value);
            this.ignoreUpdate = true;
            this._centerY = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('y1');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get x2(): string | null {
        return this.getAttribute('x2') || '0mm';
    }

    set x2(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('x2', value);
            this.ignoreUpdate = true;
            this._centerX = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('x2');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get y2(): string | null {
        return this.getAttribute('y2') || '0mm';
    }

    set y2(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('y2', value);
            this.ignoreUpdate = true;
            this._centerY = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('y2');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get x3(): string | null {
        return this.getAttribute('x3') || '0mm';
    }

    set x3(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('x3', value);
            this.ignoreUpdate = true;
            this._centerX = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('x3');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get y3(): string | null {
        return this.getAttribute('y3') || '0mm';
    }

    set y3(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('y3', value);
            this.ignoreUpdate = true;
            this._centerY = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('y3');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    private parsePoints(): { x: number, y: number }[] {
        return [
            { x: Measurement.toMM(this.x1), y: Measurement.toMM(this.y1) },
            { x: Measurement.toMM(this.x2), y: Measurement.toMM(this.y2) },
            { x: Measurement.toMM(this.x3), y: Measurement.toMM(this.y3) }
        ];
    }

    private updatePoints(deltaX: number, deltaY: number): void {
        const points = this.parsePoints();
        this.x1 = Measurement.deltaFromMM(points[0].x.toString(), deltaX);
        this.y1 = Measurement.deltaFromMM(points[0].y.toString(), deltaY);
        this.x2 = Measurement.deltaFromMM(points[1].x.toString(), deltaX);
        this.y2 = Measurement.deltaFromMM(points[1].y.toString(), deltaY);
        this.x3 = Measurement.deltaFromMM(points[2].x.toString(), deltaX);
        this.y3 = Measurement.deltaFromMM(points[2].y.toString(), deltaY);
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        const x1Value = style.getPropertyValue('--x1');
        const y1Value = style.getPropertyValue('--y1');
        const x2Value = style.getPropertyValue('--x2');
        const y2Value = style.getPropertyValue('--y2');
        const x3Value = style.getPropertyValue('--x3');
        const y3Value = style.getPropertyValue('--y3');

        if (x1Value) {
            this.x1 = x1Value;
            this._centerX = undefined;
        }

        if (y1Value) {
            this.y1 = y1Value;
            this._centerY = undefined;
        }

        if (x2Value) {
            this.x2 = x2Value;
            this._centerX = undefined;
        }

        if (y2Value) {
            this.y2 = y2Value;
            this._centerY = undefined;
        }

        if (x3Value) {
            this.x3 = x3Value;
            this._centerX = undefined;
        }

        if (y3Value) {
            this.y3 = y3Value;
            this._centerY = undefined;
        }
    }

    protected render() {
        this.ctx.bezierCurveTo(
            Measurement.toMM(this.x1), Measurement.toMM(this.y1),
            Measurement.toMM(this.x2), Measurement.toMM(this.y2),
            Measurement.toMM(this.x3), Measurement.toMM(this.y3),
        );
    }
}

customElements.define('app-bezier', Bezier);

