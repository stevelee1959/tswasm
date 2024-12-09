import { BaseComponent } from '../BaseComponent/BaseComponent.js';
import { Shape } from '../Shape/Shape.js';
export class BaseShape extends BaseComponent {
    constructor() {
        super(...arguments);
        this.shape = null;
        this.ctx = null;
    }
    static get observedAttributes() {
        return ['rotate', 'transform', 'selected', 'stroke', 'stroke-width', 'stroke-dasharray', 'mmX', 'mmY', 'flip-horizontal', 'flip-vertical'];
    }
    connectedCallback() {
        super.connectedCallback();
        this.createShape();
        this.updateFromCSS();
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue && this.ctx) {
            this.updateShapes(this.ctx);
        }
        if (name === 'mmX') {
            this.mmX = newValue !== null ? Number(newValue) : 0;
        }
        else if (name === 'mmY') {
            this.mmY = newValue !== null ? Number(newValue) : 0;
        }
    }
    get rotate() {
        return this.hasAttribute('rotate') ? Number(this.getAttribute('rotate')) : 0;
    }
    set rotate(value) {
        this.setAttribute('rotate', value.toString());
        if (this.shape) {
            this.shape.setRotation(value.toString());
        }
    }
    get transform() {
        return this.getAttribute('transform');
    }
    set transform(value) {
        if (value) {
            this.setAttribute('transform', value);
        }
        else {
            this.removeAttribute('transform');
        }
        if (this.shape) {
            this.shape.setTransform(value || '');
        }
    }
    get selected() {
        return this.hasAttribute('selected');
    }
    set selected(value) {
        if (value) {
            this.setAttribute('selected', '');
        }
        else {
            this.removeAttribute('selected');
        }
    }
    get stroke() {
        return this.getAttribute('stroke');
    }
    set stroke(value) {
        if (value) {
            this.setAttribute('stroke', value);
        }
        else {
            this.removeAttribute('stroke');
        }
        if (this.shape) {
            this.shape.stroke = value || '';
        }
    }
    get strokeWidth() {
        return this.getAttribute('stroke-width');
    }
    set strokeWidth(value) {
        if (value) {
            this.setAttribute('stroke-width', value);
        }
        else {
            this.removeAttribute('stroke-width');
        }
        if (this.shape) {
            this.shape.strokeWidth = value ? Number(value) : undefined;
        }
    }
    get strokeDasharray() {
        return this.getAttribute('stroke-dasharray');
    }
    set strokeDasharray(value) {
        if (value) {
            this.setAttribute('stroke-dasharray', value);
        }
        else {
            this.removeAttribute('stroke-dasharray');
        }
        if (this.shape) {
            this.shape.strokeDasharray = value || '';
        }
    }
    get mmX() {
        return this.hasAttribute('mmX') ? Number(this.getAttribute('mmX')) : 0;
    }
    set mmX(value) {
        if (value !== this.mmX) {
            this.setAttribute('mmX', value.toString());
        }
    }
    get mmY() {
        return this.hasAttribute('mmY') ? Number(this.getAttribute('mmY')) : 0;
    }
    set mmY(value) {
        if (value !== this.mmY) {
            this.setAttribute('mmY', value.toString());
        }
    }
    get orgX() {
        return this.mmX;
    }
    get orgY() {
        return this.mmY;
    }
    get flipHorizontal() {
        return this.hasAttribute('flip-horizontal');
    }
    set flipHorizontal(value) {
        if (value) {
            this.setAttribute('flip-horizontal', '');
        }
        else {
            this.removeAttribute('flip-horizontal');
        }
    }
    get flipVertical() {
        return this.hasAttribute('flip-vertical');
    }
    set flipVertical(value) {
        if (value) {
            this.setAttribute('flip-vertical', '');
        }
        else {
            this.removeAttribute('flip-vertical');
        }
    }
    updateShapes(ctx) {
        if (!(this.ctx = ctx)) {
            this.findParentSurfaceCtx();
        }
        if (!this.ctx) {
            throw new Error('No canvas context found. Ensure the shape is within an app-surface.');
        }
        // Draw the shape
        if (this.shape) {
            this.shape.drawShape(ctx, this.selected);
        }
    }
    isPointInShape(ctx, x, y) {
        return this.shape ? this.shape.isPointInShape(ctx, x, y) : false;
    }
    findParentSurfaceCtx() {
        let parent = this.parentElement;
        while (parent && parent.tagName !== 'APP-SURFACE') {
            parent = parent.parentElement;
        }
        if (parent) {
            this.ctx = parent.ctx;
        }
    }
    updateFromCSS() {
        const style = getComputedStyle(this);
        this.rotate = Number(Shape.getCSSValue({
            rotate: style.rotate,
            item: this.rotate
        }));
        this.transform = Shape.getCSSValue({
            translate: style.translate,
            item: this.transform
        });
        this.selected = style.getPropertyValue('--selected') === 'true' || this.selected;
        this.stroke = Shape.getCSSValue({
            stroke: style.stroke,
            borderColor: style.borderColor,
            item: this.stroke
        });
        this.strokeWidth = Shape.getCSSValue({
            strokeWidth: style.strokeWidth,
            borderWidth: style.borderWidth,
            item: this.strokeWidth
        });
        this.strokeDasharray = Shape.getCSSValue({
            strokeDasharray: style.strokeDasharray,
            borderStyle: style.borderStyle,
            item: this.strokeDasharray
        });
        this.flipHorizontal = style.getPropertyValue('--flip-horizontal') === 'true' || this.flipHorizontal;
        this.flipVertical = style.getPropertyValue('--flip-vertical') === 'true' || this.flipVertical;
    }
}
//# sourceMappingURL=BaseShape.js.map