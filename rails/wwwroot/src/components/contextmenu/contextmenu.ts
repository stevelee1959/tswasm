import { BaseComponent } from '../basecomponent/basecomponent.js';

export class ContextMenu extends BaseComponent {
    private menu: HTMLElement | null = null;

    constructor() {
        super();
    }

    protected onComponentLoaded(): void {
        this.menu = this.shadowRoot?.querySelector('.menu') as HTMLElement;
        document.addEventListener('click', this.handleDocumentClick.bind(this));
    }

    toggleMenu(event: MouseEvent): void {
        if (this.menu) {
            this.menu.style.display = this.menu.style.display === 'block' ? 'none' : 'block';
            this.menu.style.left = `${event.clientX}px`;
            this.menu.style.top = `${event.clientY}px`;
        }
    }

    private handleDocumentClick(event: MouseEvent): void {
        if (this.menu && this.menu.style.display === 'block' && !this.menu.contains(event.target as Node)) {
            this.menu.style.display = 'none';
        }
    }
}

customElements.define('app-contextmenu', ContextMenu);