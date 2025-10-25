// --- Mobile Menu Toggle ---
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const navbar = document.querySelector('.navbar'); // <-- ADDED
const allNavLinks = document.querySelectorAll('.nav-links a[href^="#"]');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navbar.classList.toggle('menu-open'); // <-- ADDED
});


// --- NEW: Close mobile menu when a link is clicked ---
allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            navbar.classList.remove('menu-open'); // <-- ADDED
        }
    });
});


// --- NEW: Active Nav Link Highlighting on Scroll ---
const sections = document.querySelectorAll('header[id], section[id], footer[id]');

// Configure the observer
const options = {
    root: null, // observes intersections relative to the viewport
    rootMargin: '0px',
    threshold: 0.4 // Trigger when 40% of the section is visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // When a section is 40% visible
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            // Remove 'active' class from all links
            allNavLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Add 'active' class to the corresponding link
            // We use querySelector to find the link whose href matches the section's id
            const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, options);

// Tell the observer to watch each section
sections.forEach(section => {
    observer.observe(section);
});
