import { FilledShape } from '../filledshape/filledshape.js';
export class LineShape extends FilledShape {
    static get observedAttributes() {
        return [...FilledShape.observedAttributes, 'line-cap'];
    }
    get lineCap() {
        return this.getAttribute('line-cap');
    }
    set lineCap(value) {
        if (value) {
            this.setAttribute('line-cap', value);
        }
        else {
            this.removeAttribute('line-cap');
        }
    }
    updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.lineCap = this.getCSSValue({
            lineCap: style.strokeLinecap,
            item: this.lineCap
        });
    }
    setLineStyle(ctx) {
        if (this.lineCap) {
            ctx.lineCap = this.lineCap;
        }
    }
}
//# sourceMappingURL=linesshape.js.map