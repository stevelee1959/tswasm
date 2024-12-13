import { Item } from '../layout/item.js';

export interface Renderer {
    draw(ctx: CanvasRenderingContext2D, item: Item): void;
    pointInItem(ctx: CanvasRenderingContext2D, item: Item, x: number, y: number): boolean;
}