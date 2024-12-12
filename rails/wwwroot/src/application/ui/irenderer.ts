import { Item } from '../layout/item.js';

export interface IRenderer {
    render(ctx: CanvasRenderingContext2D, item:Item): void
}