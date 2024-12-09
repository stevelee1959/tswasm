import { BaseComponent } from '../../basecomponent/basecomponent.js';

export abstract class BaseShape extends BaseComponent {
    public ctx: CanvasRenderingContext2D | null = null;

    static get observedAttributes() {
        return ['rotate', 'transform', 'selected', 'stroke', 'stroke-width', 'stroke-dasharray', 'mmX', 'mmY', 'flip-horizontal', 'flip-vertical'];
    }

    connectedCallback() {
        super.connectedCallback();
        this.updateFromCSS();
    }

    attributeChangedCallback(name: string, oldValue: string, newValue: string) {
        if (oldValue !== newValue && this.ctx) {
            this.draw(this.ctx);
        }
        if (name === 'mmX') {
            this.mmX = newValue !== null ? Number(newValue) : 0;
        } else if (name === 'mmY') {
            this.mmY = newValue !== null ? Number(newValue) : 0;
        }
    }

    protected ignoreUpdate: boolean = false;

    get rotate(): number {
        return this.hasAttribute('rotate') ? Number(this.getAttribute('rotate')) : 0;
    }

    set rotate(value: number) {
        this.setAttribute('rotate', value.toString());
        if (this.ctx) { 
            this.draw(this.ctx);
        }
    }

    get transform(): string | null {
        return this.getAttribute('transform');
    }

    set transform(value: string | null) {
        if (value) {
            this.setAttribute('transform', value);
        } else {
            this.removeAttribute('transform');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get selected(): boolean {
        return this.hasAttribute('selected');
    }

    set selected(value: boolean) {
        if (value) {
            this.setAttribute('selected', '');
        } else {
            this.removeAttribute('selected');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get stroke(): string | null {
        return this.getAttribute('stroke');
    }

    set stroke(value: string | null) {
        if (value) {
            this.setAttribute('stroke', value);
        } else {
            this.removeAttribute('stroke');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get strokeWidth(): number {
        return this.hasAttribute('stroke-width') ? Number(this.getAttribute('stroke-width')) : 0;
    }

    set strokeWidth(value: number) {
        if (value) {
            this.setAttribute('stroke-width', value.toString());
        } else {
            this.removeAttribute('stroke-width');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get strokeDasharray(): string | null {
        return this.getAttribute('stroke-dasharray');
    }

    set strokeDasharray(value: string | null) {
        if (value) {
            this.setAttribute('stroke-dasharray', value);
        } else {
            this.removeAttribute('stroke-dasharray');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get mmX(): number {
        return this.hasAttribute('mmX') ? Number(this.getAttribute('mmX')) : 0;
    }

    set mmX(value: number) {
        if (value !== this.mmX) {
            this.setAttribute('mmX', value.toString());
        }
    }

    get mmY(): number {
        return this.hasAttribute('mmY') ? Number(this.getAttribute('mmY')) : 0;
    }

    set mmY(value: number) {
        if (value !== this.mmY) {
            this.setAttribute('mmY', value.toString());
        }
    }

    get flipHorizontal(): boolean {
        return this.hasAttribute('flip-horizontal');
    }

    set flipHorizontal(value: boolean) {
        if (value) {
            this.setAttribute('flip-horizontal', '');
        } else {
            this.removeAttribute('flip-horizontal');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get flipVertical(): boolean {
        return this.hasAttribute('flip-vertical');
    }

    set flipVertical(value: boolean) {
        if (value) {
            this.setAttribute('flip-vertical', '');
        } else {
            this.removeAttribute('flip-vertical');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    public abstract move(dx: number, dy: number): void;

    public draw(ctx: CanvasRenderingContext2D) {
        if (!(this.ctx = ctx)) {
            this.findParentSurfaceCtx();
        }

        if (!this.ctx) {
            throw new Error('No canvas context found. Ensure the shape is within an app-surface.');
        }

        this.beginDraw(ctx);
        this.render();
        this.endDraw(ctx);
    }

    private beginDraw(ctx: CanvasRenderingContext2D): void {
        ctx.save();

        this.setStrokeStyle(ctx);
        this.setFillStyle(ctx);
        this.setLineStyle(ctx);

        ctx.beginPath();
    }

    private endDraw(ctx: CanvasRenderingContext2D): void {
        this.applyStroke(ctx);
        this.applyFill(ctx);

        if (this.selected) {
            ctx.strokeStyle = 'red';
            ctx.lineWidth = Math.min(this.strokeWidth, 1);
            ctx.stroke();
        }

        ctx.restore();    }

    protected setStrokeStyle(ctx: CanvasRenderingContext2D) {
        if (this.stroke) {
            ctx.strokeStyle = this.stroke;
        }

        if (this.strokeWidth) {
            ctx.lineWidth = this.strokeWidth;
        }

        if (this.strokeDasharray) {
            ctx.setLineDash(this.strokeDasharray === 'dashed' ? [5, 5] : this.strokeDasharray === 'dotted' ? [1, 2] : []);
        }
    }

    protected setFillStyle(ctx: CanvasRenderingContext2D): void {
    }

    protected setLineStyle(ctx: CanvasRenderingContext2D): void {
    }

    protected applyStroke(ctx: CanvasRenderingContext2D) {
        ctx.stroke();
    }

    protected applyFill(ctx: CanvasRenderingContext2D): void {
        ctx.fill();
    }

    protected abstract render(): void;

    isPointInShape(ctx: CanvasRenderingContext2D, x: number, y: number): boolean {
        this.beginDraw(ctx);
        this.render();
        const result = ctx.isPointInPath(x, y);
        ctx.restore();
        return result;
    }

    private findParentSurfaceCtx() {
        let parent = this.parentElement;
        while (parent && parent.tagName !== 'APP-SURFACE') {
            parent = parent.parentElement;
        }
        if (parent) {
            this.ctx = (parent as any).ctx;
        }
    }

    protected updateFromCSS() {
        const style = getComputedStyle(this);
        this.rotate = Number(this.getCSSValue({
            rotate: style.rotate,
            item: this.rotate
        }));
        this.transform = this.getCSSValue({
            translate: style.translate,
            item: this.transform
        });
        this.selected = style.getPropertyValue('--selected') === 'true' || this.selected;
        this.stroke = this.getCSSValue({
            stroke: style.stroke,
            borderColor: style.borderColor,
            item: this.stroke
        });
        this.strokeWidth = this.getCSSValue({
            strokeWidth: style.strokeWidth,
            borderWidth: style.borderWidth,
            item: this.strokeWidth
        });
        this.strokeDasharray = this.getCSSValue({
            strokeDasharray: style.strokeDasharray,
            borderStyle: style.borderStyle,
            item: this.strokeDasharray
        });
        this.flipHorizontal = style.getPropertyValue('--flip-horizontal') === 'true' || this.flipHorizontal;
        this.flipVertical = style.getPropertyValue('--flip-vertical') === 'true' || this.flipVertical;
    }

    protected getCSSValue(propertyBucket: { [key: string]: any }): any {
        const defaultValues: { [key: string]: any } = {
            backgroundColor: 'rgba(0, 0, 0, 0)',
            fill: 'none',
            stroke: 'none',
            strokeWidth: '0',
            strokeDasharray: 'none',
            rotate: '0deg',
            translate: 'none',
            borderColor: 'rgb(0, 0, 0)',
            borderWidth: '0px',
            borderStyle: 'none',
            color: 'rgb(0, 0, 0)',
            width: 'auto',
            height: 'auto',
            left: 'auto',
            top: 'auto',
            right: 'auto',
            bottom: 'auto',
            strokelineCap: 'butt',
            // Add more default values as needed
        };

        // Check if the 'item' property is defined and not empty
        if (propertyBucket.item !== undefined && propertyBucket.item !== null && propertyBucket.item !== '') {
            return propertyBucket.item;
        }

        // Iterate over the properties in the bucket
        for (const key in propertyBucket) {
            if (key !== 'item' && propertyBucket[key] !== undefined && propertyBucket[key] !== null && propertyBucket[key] !== '' && !isNaN(propertyBucket[key])) {
                return propertyBucket[key];
            }
        }

        // Return the default value for the first key in the bucket
        const firstKey = Object.keys(propertyBucket)[0];
        return defaultValues[firstKey] !== undefined ? defaultValues[firstKey] : propertyBucket[firstKey];
    }
}





