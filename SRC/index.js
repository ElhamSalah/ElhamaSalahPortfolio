// Dark/Light Mode Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    const body = document.body;
    
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    // Hamburger menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Check for saved theme preference or default to dark mode
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    // Apply the saved theme on page load
    applyTheme(currentTheme);
    
    // Theme toggle button click event
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Apply the new theme
        applyTheme(newTheme);
        
        // Save the theme preference
        localStorage.setItem('theme', newTheme);
    });
    
    function applyTheme(theme) {
        // Set the data-theme attribute on body
        body.setAttribute('data-theme', theme);
        
        // Update button icon and text
        if (theme === 'light') {
            themeIcon.className = 'bx bx-moon';
            themeText.textContent = 'Dark Mode';
        } else {
            themeIcon.className = 'bx bx-sun';
            themeText.textContent = 'Light Mode';
        }
        
        // Change social link colors based on theme
        updateSocialLinkColors(theme);
        
        // Add smooth transition effect
        body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        // Remove transition after animation completes
        setTimeout(() => {
            body.style.transition = '';
        }, 300);
    }
    
    function updateSocialLinkColors(theme) {
        // Get all social link elements
        const socialLinks = document.querySelectorAll('.social-links a');
        
        socialLinks.forEach(link => {
            if (theme === 'light') {
                // Set purple color for light mode with !important to override CSS variables
                link.style.setProperty('color', '#8B008B', 'important');
                link.style.setProperty('border-color', '#8B008B', 'important');
            } else {
                // Reset to original color for dark mode
                link.style.removeProperty('color');
                link.style.removeProperty('border-color');
            }
        });
    }
});

