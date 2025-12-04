/**
 * Theme Initialization - Auto-loads saved theme on page load
 * Include this at the TOP of every page (in <head>) to prevent flash
 */
(function () {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
})();
