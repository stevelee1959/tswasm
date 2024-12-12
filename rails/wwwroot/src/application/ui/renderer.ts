import { Item } from '../layout/item.js';

export interface Renderer {
    render(ctx: CanvasRenderingContext2D, item:Item): void
}