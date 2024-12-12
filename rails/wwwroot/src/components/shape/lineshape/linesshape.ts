import { FilledShape } from '../filledshape/filledshape.js';


export abstract class LineShape extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'line-cap'];
    }

    get lineCap(): CanvasLineCap | null {
        return this.getAttribute('line-cap') as CanvasLineCap;
    }

    set lineCap(value: CanvasLineCap | null) {
        if (value) {
            this.setAttribute('line-cap', value);
        } else {
            this.removeAttribute('line-cap');
        }
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.lineCap = this.getCSSValue({
            lineCap: style.strokeLinecap,
            item: this.lineCap
        }) as CanvasLineCap;
    }

    protected setLineStyle(ctx: CanvasRenderingContext2D): void {
        if (this.lineCap) {
            ctx.lineCap = this.lineCap;
        }
    }
}