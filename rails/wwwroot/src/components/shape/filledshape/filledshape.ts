import { BaseShape } from '../baseshape/baseshape.js';


export abstract class FilledShape extends BaseShape {
    static get observedAttributes() {
        return [...BaseShape.observedAttributes, 'fill'];
    }

    get fill(): string | null {
        return this.getAttribute('fill');
    }

    set fill(value: string | null) {
        if (value) {
            this.setAttribute('fill', value);
        } else {
            this.removeAttribute('fill');
        }
    }

    protected updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.fill = this.getCSSValue({
            fill: style.fill,
            backgroundColor: style.backgroundColor,
            item: this.fill
        });
    }

    protected setFillStyle(ctx: CanvasRenderingContext2D): void {
        if (this.fill) {
            ctx.fillStyle = this.fill;
        }
    }
}