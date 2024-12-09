import { BaseComponent } from '../basecomponent/basecomponent.js';

export class Default extends BaseComponent {
    constructor() {
        super();
    }

    connectedCallback(): void {
        super.connectedCallback();
    }
}

customElements.define('app-default', Default);