import { BaseComponent } from '../basecomponent/basecomponent.js';
export class TrackBar extends BaseComponent {
    constructor() {
        super();
        this.track = null;
        this.indicator = null;
        this.marksContainer = null;
        this.lowValue = 0;
        this.highValue = 100;
        this.numMarks = 10;
        this.minGap = 10; // Minimum gap in pixels
        this.isLoaded = false; // Flag to check if the component is loaded
        this.debounceTimeout = null;
    }
    static get observedAttributes() {
        return ['low-value', 'high-value', 'num-marks', 'min-gap'];
    }
    handleAttributeChange(name, oldValue, newValue) {
        if (name === 'low-value') {
            this.lowValue = parseFloat(newValue);
        }
        else if (name === 'high-value') {
            this.highValue = parseFloat(newValue);
        }
        else if (name === 'num-marks') {
            this.numMarks = parseInt(newValue, 10);
        }
        else if (name === 'min-gap') {
            this.minGap = parseInt(newValue, 10);
        }
        this.updateMarks();
    }
    onComponentLoaded() {
        this.track = this.shadowRoot?.querySelector('.track');
        this.indicator = this.shadowRoot?.querySelector('.indicator');
        this.marksContainer = this.shadowRoot?.querySelector('.marks');
        this.updateMarks();
        this.setupMarkClick();
        this.isLoaded = true; // Set the flag to true when the component is loaded
    }
    updateMarks() {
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
    setupMarkClick() {
        if (this.marksContainer && this.track) {
            this.track.addEventListener('click', (e) => {
                const trackRect = this.track.getBoundingClientRect();
                const clickX = e.clientX - trackRect.left;
                const marks = Array.from(this.marksContainer.children);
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
    moveIndicator(clientX) {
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
    debounce(func, wait) {
        if (this.debounceTimeout) {
            clearTimeout(this.debounceTimeout);
        }
        this.debounceTimeout = window.setTimeout(func, wait);
    }
    setIndicatorPosition(value) {
        if (this.isLoaded && this.track && this.indicator) {
            const trackRect = this.track.getBoundingClientRect();
            const percentage = ((value - this.lowValue) / (this.highValue - this.lowValue)) * 100;
            const newLeft = (percentage / 100) * trackRect.width;
            this.indicator.style.left = `${newLeft}px`;
        }
        else {
            // Defer the call until the component is loaded
            requestAnimationFrame(() => this.setIndicatorPosition(value));
        }
    }
}
customElements.define('app-trackbar', TrackBar);
//# sourceMappingURL=trackbar.js.map