// Import all component modules to ensure they are loaded and defined
import './default/default.js';
import './viewport/viewport.js';
import './trackbar/trackbar.js';
import './surface/surface.js';
import './dropdown/dropdown.js';
import './contextmenu/contextmenu.js';

import { TrackBar } from './trackbar/trackbar.js';
import { Viewport } from './viewport/viewport.js';

export function start() {
    // Add listener for trackbar value change
    const trackbar = document.querySelector('app-trackbar') as TrackBar;
    const topCenterSection = document.querySelector('.top-center-section');
    let viewport: Viewport | null = null;

    if (topCenterSection) {
        const elements = topCenterSection.querySelectorAll('*');
        elements.forEach(element => {
            if (element instanceof Viewport) {
                viewport = element;
            }
        });
    }

    const scalingFactors: { [key: number]: number } = {
        0: 0.25,
        1: 0.33,
        2: 0.5,
        3: 0.66,
        4: 0.75,
        5: 1,
        6: 1.25,
        7: 1.5,
        8: 2,
        9: 2.5,
        10: 3,
        11: 4,
        12: 5
    };

    if (trackbar && viewport) {
        // Set the initial value of the trackbar to the viewport's scale property
        const scale = viewport.getAttribute('scale');
        if (scale) {
            trackbar.setIndicatorPosition(getKeyByValue(scalingFactors, parseFloat(scale)));
        }

        trackbar.addEventListener('value-changed', (event: CustomEvent) => {
            const value = Math.round(event.detail);
            const scale = scalingFactors[value];

            viewport.scale = scale;
        });
    }

    const leftSplitter = document.getElementById('left-splitter');
    const rightSplitter = document.getElementById('right-splitter');
    const leftSection = document.querySelector('.left-section') as HTMLElement;
    const centerSection = document.querySelector('.center-section') as HTMLElement;
    const rightSection = document.querySelector('.right-section') as HTMLElement;

    let isDraggingLeft = false;
    let isDraggingRight = false;
    let leftSectionWidth = leftSection.getBoundingClientRect().width;
    let rightSectionWidth = rightSection.getBoundingClientRect().width;

    leftSplitter?.addEventListener('mousedown', () => {
        isDraggingLeft = true;
    });

    rightSplitter?.addEventListener('mousedown', () => {
        isDraggingRight = true;
    });

    document.addEventListener('mousemove', (e) => {
        if (isDraggingLeft) {
            const newWidth = e.clientX;
            leftSection.style.width = `${newWidth}px`;
            centerSection.style.width = `calc(100% - ${newWidth}px - ${rightSection.offsetWidth}px - 10px)`;
            leftSectionWidth = newWidth;
        } else if (isDraggingRight) {
            const newWidth = document.body.clientWidth - e.clientX;
            rightSection.style.width = `${newWidth}px`;
            centerSection.style.width = `calc(100% - ${leftSection.offsetWidth}px - ${newWidth}px - 10px)`;
            rightSectionWidth = newWidth;
        }
    });

    document.addEventListener('mouseup', () => {
        isDraggingLeft = false;
        isDraggingRight = false;
    });

    setupSplitterCollapse(leftSplitter, leftSection, centerSection, rightSection, 'left', leftSectionWidth);
    setupSplitterCollapse(rightSplitter, rightSection, centerSection, leftSection, 'right', rightSectionWidth);

    function setupSplitterCollapse(splitter: HTMLElement | null, section: HTMLElement, centerSection: HTMLElement, oppositeSection: HTMLElement, direction: string, sectionWidth: number) {
        splitter?.addEventListener('click', (e) => {
            const target = e.target as HTMLElement;
            if (target.classList.contains('triangle')) {
                section.classList.add('transition');
                centerSection.classList.add('transition');
                if (section.style.width === '0px') {
                    section.style.display = '';
                    requestAnimationFrame(() => {
                        section.style.width = `${sectionWidth}px`;
                        centerSection.style.width = `calc(100% - ${sectionWidth}px - ${oppositeSection.offsetWidth}px - 10px)`;
                        target.classList.remove('collapsed');
                    });
                } else {
                    sectionWidth = section.getBoundingClientRect().width;
                    section.style.width = '0px';
                    centerSection.style.width = `calc(100% - ${oppositeSection.offsetWidth}px - 10px)`;
                    target.classList.add('collapsed');
                    setTimeout(() => {
                        section.style.display = 'none';
                    }, 300); // Match the duration of the transition
                }
                setTimeout(() => {
                    section.classList.remove('transition');
                    centerSection.classList.remove('transition');
                }, 300); // Match the duration of the transition
            }
        });
    }
}

function getKeyByValue(scalingFactors: { [key: number]: number }, value: number): number | undefined {
    for (const key in scalingFactors) {
        if (scalingFactors[key] === value) {
            return parseInt(key, 10);
        }
    }
    return undefined;
}
