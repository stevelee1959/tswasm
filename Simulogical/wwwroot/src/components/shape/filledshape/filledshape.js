import { BaseShape } from '../baseshape/baseshape.js';
export class FilledShape extends BaseShape {
    static get observedAttributes() {
        return [...BaseShape.observedAttributes, 'fill'];
    }
    get fill() {
        return this.getAttribute('fill');
    }
    set fill(value) {
        if (value) {
            this.setAttribute('fill', value);
        }
        else {
            this.removeAttribute('fill');
        }
    }
    updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.fill = this.getCSSValue({
            fill: style.fill,
            backgroundColor: style.backgroundColor,
            item: this.fill
        });
    }
    setFillStyle(ctx) {
        if (this.fill) {
            ctx.fillStyle = this.fill;
        }
    }
}
//# sourceMappingURL=filledshape.js.map