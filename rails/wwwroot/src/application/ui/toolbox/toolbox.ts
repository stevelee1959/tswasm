import { BaseComponent } from '../../../components/basecomponent/basecomponent.js';
import { Application } from '../../application.js';
import { TrackPart } from '../../part/track/trackpart.js';
import { PartKey, PartType } from '../../part/partkey.js'; // Import the PartKey class

// Define an interface that extends HTMLElement with the trackPiece property
interface ToolboxCellElement extends HTMLElement {
    trackPiece?: TrackPart;
}

export class Toolbox extends BaseComponent {
    private _manufacturer: string = '';
    private _range: string = '';
    private trackPieces: TrackPart[] = [];
    private isApplicationReady: boolean = false;

    constructor() {
        super();
    }

    static getBasePath(): string {
        return 'src/application/ui';
    }

    static get observedAttributes(): string[] {
        return ['manufacturer', 'range'];
    }

    get manufacturer(): string {
        return this._manufacturer;
    }

    set manufacturer(value: string) {
        this._manufacturer = value;
        this.setAttribute('manufacturer', value);
        this.updateToolbox();
    }

    get range(): string {
        return this._range;
    }

    set range(value: string) {
        this._range = value;
        this.setAttribute('range', value);
        this.updateToolbox();
    }

    protected attributeChangedCallback(name: string, oldValue: string, newValue: string) {
        if (name === 'manufacturer') {
            this._manufacturer = newValue;
        } else if (name === 'range') {
            this._range = newValue;
        }
    }

    private updateToolbox() {
        const manufacturer = Application.manufacturers.getManufacturer(this._manufacturer);
        if (manufacturer) {
            const range = manufacturer.getRange(this._range);
            if (range) {
                this.trackPieces = Object.values(range.trackLibrary.tracks);
                if (this.isApplicationReady) {
                    this.renderToolbox();
                }
            }
        }
    }

    private renderToolbox() {
        const container = this.shadowRoot?.querySelector('.toolbox-container');
        if (container) {
            container.innerHTML = '';
            this.trackPieces.forEach(track => {
                const row = document.createElement('div');
                row.className = 'toolbox-row';

                const cell = document.createElement('div') as ToolboxCellElement;
                cell.className = 'toolbox-cell';
                cell.trackPiece = track;

                cell.draggable = true; // Make the cell draggable
                cell.addEventListener('dragstart', this.handleDragStart.bind(this));

                const icon = document.createElement('img');
                icon.src = track.icon;
                icon.width = 75
                icon.height = 30

                const text = document.createElement('div');
                text.className = 'toolbox-text';
                text.textContent = track.code;

                cell.appendChild(icon);
                cell.appendChild(text);
                row.appendChild(cell);
                container.appendChild(row);
            });
        }
    }

    private handleDragStart(event: DragEvent) {
        const target = (event.target as HTMLElement).parentElement as ToolboxCellElement;
        if (target.trackPiece) {
            const partKey = new PartKey(PartType.Track, target.trackPiece.manufacturer.name, target.trackPiece.range.name, target.trackPiece.code); // Create a PartKey object from the TrackPiece
            event.dataTransfer?.setData('application/json', JSON.stringify(partKey));
        }
    }

    protected applicationReady(): void {
        super.applicationReady();
        this.isApplicationReady = true;
        this.updateToolbox();
    }
}

customElements.define('rails-toolbox', Toolbox);
