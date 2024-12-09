import { BaseComponent } from '../BaseComponent/BaseComponent.js';

export class TrackBar extends BaseComponent {
    private track: HTMLElement | null = null;
    private indicator: HTMLElement | null = null;
    private marksContainer: HTMLElement | null = null;
    private lowValue: number = 0;
    private highValue: number = 100;
    private numMarks: number = 10;
    private minGap: number = 10; // Minimum gap in pixels
    private isLoaded: boolean = false; // Flag to check if the component is loaded
    private debounceTimeout: number | null = null;

    constructor() {
        super();
    }

    static get observedAttributes(): string[] {
        return ['low-value', 'high-value', 'num-marks', 'min-gap'];
    }

    protected handleAttributeChange(name: string, oldValue: string, newValue: string) {
        if (name === 'low-value') {
            this.lowValue = parseFloat(newValue);
        } else if (name === 'high-value') {
            this.highValue = parseFloat(newValue);
        } else if (name === 'num-marks') {
            this.numMarks = parseInt(newValue, 10);
        } else if (name === 'min-gap') {
            this.minGap = parseInt(newValue, 10);
        }
        this.updateMarks();
    }

    protected onComponentLoaded(): void {
        this.track = this.shadowRoot?.querySelector('.track') as HTMLElement;
        this.indicator = this.shadowRoot?.querySelector('.indicator') as HTMLElement;
        this.marksContainer = this.shadowRoot?.querySelector('.marks') as HTMLElement;

        this.updateMarks();
        this.setupMarkClick();
        this.isLoaded = true; // Set the flag to true when the component is loaded
    }

    private updateMarks(): void {
        if (this.marksContainer) {
            this.marksContainer.innerHTML = '';
            const trackWidth = this.track?.clientWidth || 0;
            const maxMarks = Math.floor(trackWidth / this.minGap);
            const actualMarks = Math.min(this.numMarks, maxMarks);

            for (let i = 0; i < actualMarks; i++) {
                const mark = document.createElement('div');
                mark.classList.add('mark');
                mark.style.left = `${(i / (actualMarks - 1)) * 100}%`;
                mark.addEventListener('click', (e) => {
                    this.moveIndicator(e.clientX);
                });
                this.marksContainer.appendChild(mark);
            }
        }
    }

    private setupMarkClick(): void {
        if (this.marksContainer && this.track) {
            this.track.addEventListener('click', (e) => {
                const trackRect = this.track!.getBoundingClientRect();
                const clickX = e.clientX - trackRect.left;
                const marks = Array.from(this.marksContainer!.children) as HTMLElement[];
                let closestMark = marks[0];
                let closestDistance = Math.abs(clickX - closestMark.offsetLeft);

                marks.forEach((mark) => {
                    const distance = Math.abs(clickX - mark.offsetLeft);
                    if (distance < closestDistance) {
                        closestMark = mark;
                        closestDistance = distance;
                    }
                });

                this.moveIndicator(trackRect.left + closestMark.offsetLeft);
            });
        }
    }

    private moveIndicator(clientX: number): void {
        if (this.track && this.indicator) {
            const trackRect = this.track.getBoundingClientRect();
            let newLeft = clientX - trackRect.left;
            newLeft = Math.max(0, Math.min(newLeft, trackRect.width));
            this.indicator.style.left = `${newLeft}px`;

            const percentage = (newLeft / trackRect.width) * 100;
            const value = this.lowValue + (percentage / 100) * (this.highValue - this.lowValue);
            this.debounce(() => {
                this.dispatchEvent(new CustomEvent('value-changed', { detail: value, bubbles: true, composed: true }));
            }, 200);
        }
    }

    private debounce(func: () => void, wait: number): void {
        if (this.debounceTimeout) {
            clearTimeout(this.debounceTimeout);
        }
        this.debounceTimeout = window.setTimeout(func, wait);
    }

    public setIndicatorPosition(value: number): void {
        if (this.isLoaded && this.track && this.indicator) {
            const trackRect = this.track.getBoundingClientRect();
            const percentage = ((value - this.lowValue) / (this.highValue - this.lowValue)) * 100;
            const newLeft = (percentage / 100) * trackRect.width;
            this.indicator.style.left = `${newLeft}px`;
        } else {
            // Defer the call until the component is loaded
            requestAnimationFrame(() => this.setIndicatorPosition(value));
        }
    }
}

customElements.define('app-trackbar', TrackBar);

