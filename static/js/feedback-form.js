/**
 * Feedback Form - Vanilla JS
 */

class FeedbackForm {
    constructor() {
        this.state = 'idle'; // idle, loading, success
        this.feedback = '';
        this.init();
    }

    init() {
        this.createElements();
        this.attachEvents();
    }

    createElements() {
        // Create overlay
        this.overlay = document.createElement('div');
        this.overlay.className = 'feedback-overlay';

        // Create popover
        this.popover = document.createElement('div');
        this.popover.className = 'feedback-popover';
        this.popover.innerHTML = `
      <div class="feedback-header">
        <h3 class="feedback-title">Feedback</h3>
        <button class="feedback-close" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6L6 18M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      <form class="feedback-form">
        <textarea 
          class="feedback-textarea" 
          placeholder="Share your feedback..."
          required
        ></textarea>
        <div class="feedback-footer">
          <div class="feedback-separator"></div>
          <svg class="feedback-cutout feedback-cutout-left" viewBox="0 0 12 12" fill="none">
            <path d="M0 0C0 6.62742 5.37258 12 12 12V0H0Z" fill="white" class="dark:fill-gray-900"/>
          </svg>
          <svg class="feedback-cutout feedback-cutout-right" viewBox="0 0 12 12" fill="none">
            <path d="M0 0C0 6.62742 5.37258 12 12 12V0H0Z" fill="white" class="dark:fill-gray-900"/>
          </svg>
          <button type="submit" class="feedback-submit">
            Submit
          </button>
        </div>
      </form>
      <div class="feedback-success" style="display: none;">
        <div class="feedback-success-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 class="feedback-success-title">Feedback Received</h3>
        <p class="feedback-success-description">Thank you for supporting our project!</p>
      </div>
    `;

        // Create trigger button
        this.trigger = document.createElement('button');
        this.trigger.className = 'feedback-trigger';
        this.trigger.textContent = 'Feedback';

        // Append to body
        document.body.appendChild(this.overlay);
        document.body.appendChild(this.popover);
        document.body.appendChild(this.trigger);

        // Get references
        this.textarea = this.popover.querySelector('.feedback-textarea');
        this.form = this.popover.querySelector('.feedback-form');
        this.submitBtn = this.popover.querySelector('.feedback-submit');
        this.closeBtn = this.popover.querySelector('.feedback-close');
        this.successView = this.popover.querySelector('.feedback-success');
    }

    attachEvents() {
        // Open popover
        this.trigger.addEventListener('click', () => this.open());

        // Close popover
        this.overlay.addEventListener('click', () => this.close());
        this.closeBtn.addEventListener('click', () => this.close());

        // Handle form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.textarea.value.trim()) {
                this.submit();
            }
        });

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen()) {
                this.close();
            }
        });
    }

    open() {
        this.overlay.classList.add('active');
        this.popover.classList.add('active');
        this.textarea.focus();
    }

    close() {
        this.overlay.classList.remove('active');
        this.popover.classList.remove('active');
        if (this.state === 'success') {
            setTimeout(() => {
                this.reset();
            }, 300);
        }
    }

    isOpen() {
        return this.popover.classList.contains('active');
    }

    submit() {
        this.state = 'loading';
        this.submitBtn.disabled = true;
        this.submitBtn.innerHTML = `
      <div class="feedback-spinner"></div>
      Submitting...
    `;

        // Simulate API call
        setTimeout(() => {
            this.showSuccess();
        }, 1500);
    }

    showSuccess() {
        this.state = 'success';
        this.form.style.display = 'none';
        this.successView.style.display = 'block';
        this.closeBtn.style.display = 'none';

        // Close after 2 seconds
        setTimeout(() => {
            this.close();
        }, 2000);
    }

    reset() {
        this.state = 'idle';
        this.textarea.value = '';
        this.submitBtn.disabled = false;
        this.submitBtn.textContent = 'Submit';
        this.form.style.display = 'block';
        this.successView.style.display = 'none';
        this.closeBtn.style.display = 'flex';
    }
}

// Auto-initialize
document.addEventListener('DOMContentLoaded', () => {
    new FeedbackForm();
});
