/**
 * Text Roll Animation - Vanilla JS
 * Staggered letter animation on hover
 */

class TextRoll {
    constructor(element) {
        this.element = element;
        this.text = element.textContent;
        this.center = element.hasAttribute('data-center');
        this.init();
    }

    init() {
        this.element.innerHTML = '';
        this.element.classList.add('text-roll');

        const wrapper = document.createElement('div');
        wrapper.className = 'text-roll-wrapper';

        // Create top layer (visible)
        const topLayer = document.createElement('div');
        topLayer.className = 'text-roll-top';
        this.createLetters(topLayer, this.text);

        // Create bottom layer (hidden, slides up on hover)
        const bottomLayer = document.createElement('div');
        bottomLayer.className = 'text-roll-bottom';
        this.createLetters(bottomLayer, this.text);

        wrapper.appendChild(topLayer);
        wrapper.appendChild(bottomLayer);
        this.element.appendChild(wrapper);
    }

    createLetters(container, text) {
        const letters = text.split('');
        const stagger = 35; // 35ms delay per letter

        letters.forEach((letter, index) => {
            const span = document.createElement('span');

            // Handle spaces differently to prevent extra width
            if (letter === ' ') {
                span.textContent = ' '; // Use regular space, not \u00A0
                span.className = 'text-roll-letter text-roll-space';
            } else {
                span.textContent = letter;
                span.className = 'text-roll-letter';
            }

            // Calculate stagger delay
            const delay = this.center
                ? stagger * Math.abs(index - (letters.length - 1) / 2)
                : stagger * index;

            span.style.setProperty('--delay', `${delay}ms`);
            container.appendChild(span);
        });
    }
}

// Auto-initialize all text-roll elements
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-text-roll]').forEach(el => {
        new TextRoll(el);
    });
});

// Export for manual initialization
window.TextRoll = TextRoll;
