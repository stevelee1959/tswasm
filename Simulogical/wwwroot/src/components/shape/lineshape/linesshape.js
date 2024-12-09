import { BaseShape } from '../BaseShape/BaseShape.js';
import { Shape } from '../Shape/Shape.js';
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
        if (this.shape) {
            this.shape.fill = value || '';
        }
    }
    updateFromCSS() {
        super.updateFromCSS();
        const style = getComputedStyle(this);
        this.fill = Shape.getCSSValue({
            fill: style.fill,
            backgroundColor: style.backgroundColor,
            item: this.fill
        });
    }
}
//# sourceMappingURL=FilledShape.js.map