/**
 * Theme Toggle with Animated View Transitions
 * Vanilla JS adaptation for Flask app
 */

class ThemeToggle {
  constructor() {
    this.isDark = localStorage.getItem('theme') === 'dark';
    this.variant = 'circle';
    this.start = 'bottom-left';
    this.blur = false;

    this.init();
  }

  init() {
    // Apply saved theme on load
    if (this.isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Setup event listeners
    this.setupEventListeners();
  }

  setupEventListeners() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => this.toggle());
    }
  }

  updateStyles(css) {
    const styleId = 'theme-transition-styles';
    let styleElement = document.getElementById(styleId);

    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }

    styleElement.textContent = css;
  }

  getAnimationCSS() {
    if (this.variant === 'circle' && this.start === 'bottom-left') {
      return `
        ::view-transition-group(root) {
          animation-duration: 0.7s;
          animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        ::view-transition-new(root) {
          animation-name: reveal-light-bottom-left;
        }

        ::view-transition-old(root) {
          animation: none;
          z-index: -1;
        }

        html.dark::view-transition-new(root) {
          animation-name: reveal-dark-bottom-left;
        }

        @keyframes reveal-dark-bottom-left {
          from {
            clip-path: circle(0% at 0% 100%);
          }
          to {
            clip-path: circle(150% at 0% 100%);
          }
        }

        @keyframes reveal-light-bottom-left {
          from {
            clip-path: circle(0% at 0% 100%);
          }
          to {
            clip-path: circle(150% at 0% 100%);
          }
        }
      `;
    }

    // Fallback for center
    return `
      ::view-transition-group(root) {
        animation-duration: 0.7s;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      }
      
      ::view-transition-new(root) {
        animation-name: reveal-light;
      }

      html.dark::view-transition-new(root) {
        animation-name: reveal-dark;
      }

      @keyframes reveal-dark {
        from { clip-path: circle(0% at 50% 50%); }
        to { clip-path: circle(100% at 50% 50%); }
      }

      @keyframes reveal-light {
        from { clip-path: circle(0% at 50% 50%); }
        to { clip-path: circle(100% at 50% 50%); }
      }
    `;
  }

  toggle() {
    this.isDark = !this.isDark;
    const animationCSS = this.getAnimationCSS();
    this.updateStyles(animationCSS);

    const switchTheme = () => {
      if (this.isDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }

      // Update button icon rotation
      this.updateButtonIcon();
    };

    if (!document.startViewTransition) {
      switchTheme();
      return;
    }

    document.startViewTransition(switchTheme);
  }

  updateButtonIcon() {
    const iconGroup = document.getElementById('theme-icon-group');
    const iconPath = document.getElementById('theme-icon-path');

    if (iconGroup && iconPath) {
      const rotation = this.isDark ? -180 : 0;
      const rotation2 = this.isDark ? 180 : 0;

      iconGroup.style.transform = `rotate(${rotation}deg)`;
      iconGroup.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';

      iconPath.style.transform = `rotate(${rotation2}deg)`;
      iconPath.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.themeToggle = new ThemeToggle();
  });
} else {
  window.themeToggle = new ThemeToggle();
}
