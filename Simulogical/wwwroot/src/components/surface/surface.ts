import { Viewport } from '../viewport/viewport.js';

import { Rect } from '../shape/rect/rect.js';
import { Circle } from '../shape/circle/circle.js';
import { Bezier } from '../shape/bezier/bezier.js';
import { Arc } from '../shape/arc/arc.js';
import { Line } from '../shape/line/line.js';
import { Ellipse } from '../shape/ellipse/ellipse.js';
import { Polygon } from '../shape/polygon/polygon.js';

export type AnyShape = Rect | Circle | Bezier | Arc | Line | Ellipse | Polygon;

export class Surface extends Viewport {
    public canvas: HTMLCanvasElement | null = null;
    public ctx: CanvasRenderingContext2D | null = null;
    private offscreenCanvas: HTMLCanvasElement | null = null;
    private offscreenCtx: CanvasRenderingContext2D | null = null;
    private shapes: AnyShape[] | null = null;
    private isMouseDown: boolean = false;
    private lastMouseX: number = 0;
    private lastMouseY: number = 0;
    private draggingShape: AnyShape | null = null;
    private _mmX: number = 0;
    private _mmY: number = 0;

    constructor() {
        super();
    }

    static get observedAttributes(): string[] {
        return [...Viewport.observedAttributes, 'contextmenu'];
    }

    protected onComponentLoaded(): void {
        super.onComponentLoaded();
        this.canvas = this.shadowRoot?.querySelector('.surface-canvas') as HTMLCanvasElement;
        this.ctx = this.canvas?.getContext('2d') || null;

        // Create an offscreen canvas
        this.offscreenCanvas = document.createElement('canvas');
        this.offscreenCtx = this.offscreenCanvas.getContext('2d');

        // Set the callback to repaint the canvas when the display size changes
        this.onDisplaySizeChange = () => {
            if (this.shapes) {
                this.drawShapes();
            }
        };

        // Also listen for window resize to reinitialize the canvas
        window.addEventListener('resize', () => {
            if (this.shapes) {
                this.drawShapes();
            }
        });

        this.addEventListeners();
    }

    protected notifyAllChildrenReady(): void {
        this.shapes = Array.from(this.querySelectorAll('*')).filter(el => this.isShapeInstance(el)) as AnyShape[];
        this.drawShapes();
    }

    get contextMenu(): HTMLElement | null {
        const contextMenuId = this.getAttribute('contextmenu');
        return contextMenuId ? document.getElementById(contextMenuId) : null;
    }

    set contextMenu(value: HTMLElement | null) {
        if (value) {
            this.setAttribute('contextmenu', value.id);
        } else {
            this.removeAttribute('contextmenu');
        }
    }

    public addShape(shape: AnyShape): void {
        if (!this.shapes) {
            this.shapes = [];
        }
        this.shapes.push(shape);
        this.drawShapes();
    }

    public dropShape(shape: AnyShape): void {
        if (!this.shapes) {
            this.shapes = [];
        }

        // Calculate the offset required to move the shape to the surface's mmX and mmY values
        const dx = this.mmX - (shape.mmX || 0);
        const dy = this.mmY - (shape.mmY || 0);

        // Move the shape using the calculated offset
        shape.move(dx, dy);

        // Add the shape to the shapes array
        this.shapes.push(shape);

        // Draw the shapes
        this.drawShapes();

        // Dispatch the custom shapemove event
        this.shapeMove(shape);
    }

    public drawShapes(): void {
        if (!this.shapes || !this.ctx || !this.offscreenCanvas || !this.offscreenCtx) return;

        // Ensure the offscreen canvas dimensions match the view
        const viewWidth = Math.floor(this.viewDiv?.clientWidth || 0);
        const viewHeight = Math.floor(this.viewDiv?.clientHeight || 0);
        this.offscreenCanvas.width = viewWidth;
        this.offscreenCanvas.height = viewHeight;

        // Clear the offscreen canvas
        this.offscreenCtx.clearRect(0, 0, viewWidth, viewHeight);

        // Disable image smoothing for crisp edges
        this.offscreenCtx.imageSmoothingEnabled = true;
        this.offscreenCtx.imageSmoothingQuality = 'high';

        this.offscreenCtx.save();
        this.offscreenCtx.scale(this.pixelsPerMM, this.pixelsPerMM);

        // Draw the shapes on the offscreen canvas
        this.shapes.forEach(shape => {
            if (this.isShapeInstance(shape)) {
                this.offscreenCtx.save();
                this.offscreenCtx.translate(shape.mmX, shape.mmY);
                if (shape.flipHorizontal) {
                    this.offscreenCtx.scale(-1, 1);
                }
                if (shape.flipVertical) {
                    this.offscreenCtx.scale(1, -1);
                }
                this.offscreenCtx.rotate(shape.rotate * Math.PI / 180);
                this.offscreenCtx.translate(-shape.mmX, -shape.mmY);
                this.beginDrawShape(this.offscreenCtx, shape);
                //shape.updateShapes(this.offscreenCtx);
                this.endDrawShape(this.offscreenCtx, shape);
                this.offscreenCtx.restore();
            }
        });

        this.offscreenCtx.restore();

        // Transfer the offscreen canvas to the onscreen canvas
        this.canvas.width = viewWidth;
        this.canvas.height = viewHeight;
        this.ctx.clearRect(0, 0, viewWidth, viewHeight);
        this.ctx.drawImage(this.offscreenCanvas, 0, 0, viewWidth, viewHeight);
    }

    protected beginDrawShape(ctx: CanvasRenderingContext2D, shape: AnyShape): void {
        // Stub function for beginning to draw a shape
    }

    protected endDrawShape(ctx: CanvasRenderingContext2D, shape: AnyShape): void {
        // Stub function for ending drawing a shape 
    }

    private isShapeInstance(el: any): el is AnyShape {
        return [Rect, Circle, Bezier, Arc, Line, Ellipse, Polygon].some(cls => el instanceof cls);
    }

    protected addEventListeners() {
        this.addEventListener('mousemove', this.handleEvent.bind(this));
        this.addEventListener('mousedown', this.handleEvent.bind(this));
        this.addEventListener('mouseup', this.handleEvent.bind(this));
        this.addEventListener('contextmenu', this.handleEvent.bind(this));
        this.addEventListener('dragover', this.handleDragOver.bind(this));
        this.addEventListener('drop', this.handleDrop.bind(this));
    }

    protected handleDragOver(event: DragEvent) {
        // Stub function for handling dragover
        event.preventDefault();
    }

    protected handleDrop(event: DragEvent) {
        // Stub function for handling drop

        const mouseX = event.offsetX - this.viewOffsetX;
        const mouseY = event.offsetY - this.viewOffsetY;

        // Update mmX and mmY
        this._mmX = mouseX / this.pixelsPerMM;
        this._mmY = mouseY / this.pixelsPerMM;

        event.preventDefault();
    }

    private handleEvent(event: MouseEvent) {
        if (!this.shapes || !this.offscreenCtx) return;

        this.offscreenCtx.save();
        this.offscreenCtx.scale(this.pixelsPerMM, this.pixelsPerMM);

        const mouseX = event.offsetX - this.viewOffsetX;
        const mouseY = event.offsetY - this.viewOffsetY;
        let hoveredShape: AnyShape | null = null;

        this.shapes.forEach(shape => {
            this.offscreenCtx.save();
            this.offscreenCtx.translate(shape.mmX, shape.mmY);
            if (shape.flipHorizontal) {
                this.offscreenCtx.scale(-1, 1);
            }
            if (shape.flipVertical) {
                this.offscreenCtx.scale(1, -1);
            }
            this.offscreenCtx.rotate(shape.rotate * Math.PI / 180);
            this.offscreenCtx.translate(-shape.mmX, -shape.mmY);
            const inShape = shape.isPointInShape(this.offscreenCtx, mouseX, mouseY);
            this.offscreenCtx.restore();

            if (inShape) {
                hoveredShape = shape;
            }
        });

        this.offscreenCtx.restore();

        // Update mmX and mmY
        this._mmX = mouseX / this.pixelsPerMM;
        this._mmY = mouseY / this.pixelsPerMM;

        if (event.type === 'mousemove') {
            if (this.isMouseDown && this.draggingShape) {
                const dx = mouseX - this.lastMouseX;
                const dy = mouseY - this.lastMouseY;

                this.draggingShape.selected = true;

                this.shapes.forEach(shape => {
                    if (shape.selected) {
                        shape.move(dx / this.pixelsPerMM, dy / this.pixelsPerMM);
                    }
                });

                this.lastMouseX = mouseX;
                this.lastMouseY = mouseY;

                this.style.cursor = 'move';
                this.drawShapes();

                // Dispatch the custom shapemove event
                this.shapeMove(this.draggingShape);
            } else {
                if (hoveredShape) {
                    this.style.cursor = 'pointer';
                } else {
                    this.style.cursor = 'default';
                }
            }
        } else if (event.type === 'mousedown') {
            if (hoveredShape) {
                this.isMouseDown = true;
                this.draggingShape = hoveredShape;
                this.lastMouseX = mouseX;
                this.lastMouseY = mouseY;
                hoveredShape.selected = !hoveredShape.selected;
                if (!event.ctrlKey) {
                    this.shapes.forEach(s => {
                        if (s !== hoveredShape) {
                            s.selected = false;
                        }
                    });
                }
                this.shapeGrab(this.draggingShape);
            } else {
                this.shapes.forEach(s => {
                    s.selected = false;
                });
            }

            this.drawShapes();
        } else if (event.type === 'mouseup') {
            this.isMouseDown = false;
            if (this.draggingShape) {
                this.shapeRelease(this.draggingShape);
            }
            this.draggingShape = null;
            this.style.cursor = 'default';
        } else if (event.type === 'contextmenu') {
            if (hoveredShape && this.contextMenu) {
                event.preventDefault();
                (this.contextMenu as any).toggleMenu(event);
            }
        }
    }

    protected shapeMove(shape: AnyShape): void {
        this.dispatchEvent(new CustomEvent('shapemove', {
            detail: {
                mmX: this._mmX,
                mmY: this._mmY,
                shape: shape
            }
        }));
    }

    protected shapeRelease(shape: AnyShape): void {
        this.dispatchEvent(new CustomEvent('shaperelease', {
            detail: {
                mmX: this._mmX,
                mmY: this._mmY,
                shape: shape
            }
        }));
    }

    protected shapeGrab(shape: AnyShape): void {
        this.dispatchEvent(new CustomEvent('shapegrab', {
            detail: {
                mmX: this._mmX,
                mmY: this._mmY,
                shape: shape
            }
        }));
    }

    public get mmX(): number {
        return this._mmX;
    }

    public get mmY(): number {
        return this._mmY;
    }

    protected updateView(): void {
        super.updateView();
        this.drawShapes();
    }
}

customElements.define('app-surface', Surface);

