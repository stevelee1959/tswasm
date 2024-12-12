import { BaseComponent } from '../basecomponent/basecomponent.js';

export class Dropdown extends BaseComponent {
    private selectedItem: HTMLElement | null = null;
    private dropdownList: HTMLElement | null = null;
    private items: Map<string, any> = new Map();
    private maxRows: number = 10;

    constructor() {
        super();
    }

    protected onComponentLoaded(): void {
        this.selectedItem = this.shadowRoot?.querySelector('.selected-item') as HTMLElement;
        this.dropdownList = this.shadowRoot?.querySelector('.dropdown-list') as HTMLElement;

        this.selectedItem?.addEventListener('click', () => this.toggleDropdown());
        this.dropdownList?.addEventListener('click', (event) => this.selectItem(event));

        this.renderItems();
    }

    setItems(items: Map<string, any>): void {
        this.items = items;
        this.renderItems();
    }

    setMaxRows(maxRows: number): void {
        this.maxRows = maxRows;
        if (this.dropdownList) {
            this.dropdownList.style.maxHeight = `${this.maxRows * 2.5}em`; // Assuming each row is approximately 2.5em high
        }
    }

    private toggleDropdown(): void {
        if (this.dropdownList) {
            this.dropdownList.classList.toggle('show');
        }
    }

    private selectItem(event: Event): void {
        const target = event.target as HTMLElement;
        if (target && target.classList.contains('dropdown-item')) {
            if (this.selectedItem) {
                this.selectedItem.textContent = target.textContent;
            }
            this.toggleDropdown();
            this.dispatchEvent(new CustomEvent('change', { detail: { value: target.textContent } }));
        }
    }

    private renderItems(): void {
        if (this.dropdownList) {
            this.dropdownList.innerHTML = '';
            this.items.forEach((value, key) => {
                const item = document.createElement('div');
                item.className = 'dropdown-item';
                item.textContent = key;
                this.dropdownList?.appendChild(item);
            });
        }
    }
}

customElements.define('app-dropdown', Dropdown);