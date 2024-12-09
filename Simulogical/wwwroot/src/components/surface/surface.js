import { Viewport } from '../Viewport/Viewport.js';
import { Shape } from '../Shape/Shape.js';
import { Rect } from '../Rect/Rect.js';
import { Circle } from '../Circle/Circle.js';
import { Bezier } from '../Bezier/Bezier.js';
import { Arc } from '../Arc/Arc.js';
import { Line } from '../Line/Line.js';
import { Ellipse } from '../Ellipse/Ellipse.js';
import { Polygon } from '../Polygon/Polygon.js';
export class Surface extends Viewport {
    constructor() {
        super();
        this.canvas = null;
        this.ctx = null;
        this.offscreenCanvas = null;
        this.offscreenCtx = null;
        this.shapes = null;
        this.isMouseDown = false;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        this.draggingShape = null;
        this._mmX = 0;
        this._mmY = 0;
    }
    static get observedAttributes() {
        return [...Viewport.observedAttributes, 'contextmenu'];
    }
    onComponentLoaded() {
        super.onComponentLoaded();
        this.canvas = this.shadowRoot?.querySelector('.surface-canvas');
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
    notifyAllChildrenReady() {
        this.shapes = Array.from(this.querySelectorAll('*')).filter(el => this.isShapeInstance(el));
        this.drawShapes();
    }
    get contextMenu() {
        const contextMenuId = this.getAttribute('contextmenu');
        return contextMenuId ? document.getElementById(contextMenuId) : null;
    }
    set contextMenu(value) {
        if (value) {
            this.setAttribute('contextmenu', value.id);
        }
        else {
            this.removeAttribute('contextmenu');
        }
    }
    addShape(shape) {
        if (!this.shapes) {
            this.shapes = [];
        }
        this.shapes.push(shape);
        this.drawShapes();
    }
    dropShape(shape) {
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
    drawShapes() {
        if (!this.shapes || !this.ctx || !this.offscreenCanvas || !this.offscreenCtx)
            return;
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
                shape.updateShapes(this.offscreenCtx);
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
    beginDrawShape(ctx, shape) {
        // Stub function for beginning to draw a shape
    }
    endDrawShape(ctx, shape) {
        // Stub function for ending drawing a shape 
    }
    isShapeInstance(el) {
        return [Shape, Rect, Circle, Bezier, Arc, Line, Ellipse, Polygon].some(cls => el instanceof cls);
    }
    addEventListeners() {
        this.addEventListener('mousemove', this.handleEvent.bind(this));
        this.addEventListener('mousedown', this.handleEvent.bind(this));
        this.addEventListener('mouseup', this.handleEvent.bind(this));
        this.addEventListener('contextmenu', this.handleEvent.bind(this));
        this.addEventListener('dragover', this.handleDragOver.bind(this));
        this.addEventListener('drop', this.handleDrop.bind(this));
    }
    handleDragOver(event) {
        // Stub function for handling dragover
        event.preventDefault();
    }
    handleDrop(event) {
        // Stub function for handling drop
        const mouseX = event.offsetX - this.viewOffsetX;
        const mouseY = event.offsetY - this.viewOffsetY;
        // Update mmX and mmY
        this._mmX = mouseX / this.pixelsPerMM;
        this._mmY = mouseY / this.pixelsPerMM;
        event.preventDefault();
    }
    handleEvent(event) {
        if (!this.shapes || !this.offscreenCtx)
            return;
        this.offscreenCtx.save();
        this.offscreenCtx.scale(this.pixelsPerMM, this.pixelsPerMM);
        const mouseX = event.offsetX - this.viewOffsetX;
        const mouseY = event.offsetY - this.viewOffsetY;
        let hoveredShape = null;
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
            }
            else {
                if (hoveredShape) {
                    this.style.cursor = 'pointer';
                }
                else {
                    this.style.cursor = 'default';
                }
            }
        }
        else if (event.type === 'mousedown') {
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
            }
            else {
                this.shapes.forEach(s => {
                    s.selected = false;
                });
            }
            this.drawShapes();
        }
        else if (event.type === 'mouseup') {
            this.isMouseDown = false;
            if (this.draggingShape) {
                this.shapeRelease(this.draggingShape);
            }
            this.draggingShape = null;
            this.style.cursor = 'default';
        }
        else if (event.type === 'contextmenu') {
            if (hoveredShape && this.contextMenu) {
                event.preventDefault();
                this.contextMenu.toggleMenu(event);
            }
        }
    }
    shapeMove(shape) {
        this.dispatchEvent(new CustomEvent('shapemove', {
            detail: {
                mmX: this._mmX,
                mmY: this._mmY,
                shape: shape
            }
        }));
    }
    shapeRelease(shape) {
        this.dispatchEvent(new CustomEvent('shaperelease', {
            detail: {
                mmX: this._mmX,
                mmY: this._mmY,
                shape: shape
            }
        }));
    }
    shapeGrab(shape) {
        this.dispatchEvent(new CustomEvent('shapegrab', {
            detail: {
                mmX: this._mmX,
                mmY: this._mmY,
                shape: shape
            }
        }));
    }
    get mmX() {
        return this._mmX;
    }
    get mmY() {
        return this._mmY;
    }
    updateView() {
        super.updateView();
        this.drawShapes();
    }
}
customElements.define('app-surface', Surface);
//# sourceMappingURL=Surface.js.map