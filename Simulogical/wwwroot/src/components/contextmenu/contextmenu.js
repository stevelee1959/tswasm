import { BaseComponent } from '../basecomponent/basecomponent.js';
export class ContextMenu extends BaseComponent {
    constructor() {
        super();
        this.menu = null;
    }
    onComponentLoaded() {
        this.menu = this.shadowRoot?.querySelector('.menu');
        document.addEventListener('click', this.handleDocumentClick.bind(this));
    }
    toggleMenu(event) {
        if (this.menu) {
            this.menu.style.display = this.menu.style.display === 'block' ? 'none' : 'block';
            this.menu.style.left = `${event.clientX}px`;
            this.menu.style.top = `${event.clientY}px`;
        }
    }
    handleDocumentClick(event) {
        if (this.menu && this.menu.style.display === 'block' && !this.menu.contains(event.target)) {
            this.menu.style.display = 'none';
        }
    }
}
customElements.define('app-contextmenu', ContextMenu);
//# sourceMappingURL=contextmenu.js.map