// wwwroot/application/ui/dropdown/ManufacturerDropdown.ts

import { Dropdown } from '../../../components/dropdown/dropdown.js';
import { Manufacturers } from '../../manufacturer/manufacturers.js';


export class ManufacturerDropdown extends Dropdown {
    private manufacturers: Manufacturers | null = null;

    constructor() {
        super();
    }

    connectedCallback(): void {
        super.connectedCallback();
    }

    protected onComponentLoaded(): void {
        super.onComponentLoaded();
        this.initializeManufacturers();
    }

    private initializeManufacturers(): void {
        const manufacturers = new Manufacturers();
        this.setManufacturers(manufacturers);
        this.setMaxRows(10);
    }

    setManufacturers(manufacturers: Manufacturers): void {
        this.manufacturers = manufacturers;
        if (this.shadowRoot) {
            const items = new Map<string, any>();
            manufacturers.forEach((manufacturer, name) => {
                items.set(name, manufacturer);
            });
            this.setItems(items);

            // Automatically select the first item if it exists
            if (items.size > 0) {
                const firstItem = items.keys().next().value;
                const selectedItem = this.shadowRoot.querySelector('.selected-item') as HTMLElement;
                selectedItem.textContent = firstItem;
            }
        }
    }
}

customElements.define('rails-manufacturerdropdown', ManufacturerDropdown);