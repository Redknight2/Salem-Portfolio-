// Optional: Add smooth scroll if needed (Bootstrap 5 doesn't auto-handle offset)
// But we already used CSS scroll-padding-top, so this is optional

document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Thank you for your message! I’ll respond soon.');
      this.reset();
    });
  }
});


document.addEventListener('DOMContentLoaded', () => {
    
    // Get the element using its ID 'theme-switch'.
    const switchTheme = document.getElementById('theme-switch');

    // 1. Get the current theme status from localStorage
    // 'darkmode' will be 'active' if the user previously enabled it, or null otherwise.
    let darkmode = localStorage.getItem('darkmode');

    /*
      Applies the dark mode theme.
     */
    const enableDarkMode = () => {
        // Add the 'darkmode' class to the body element (this triggers the CSS variables).
        document.body.classList.add('darkmode');
        // Save the active state to browser's local storage for persistence.
        localStorage.setItem('darkmode', 'active');
    };

    /**
     * Removes the dark mode theme.
     */
    const disableDarkMode = () => {
        // Remove the 'darkmode' class.
        document.body.classList.remove('darkmode');
        // Remove the item from localStorage (setting it to null or removing it completely).
        localStorage.setItem('darkmode', null);
    };

    // 2. Initial check: If darkmode was previously active, apply it immediately on page load.
    if (darkmode === "active") {
        enableDarkMode();
    }

    // 3. Set up the click listener for the button
    if (switchTheme) {
        switchTheme.addEventListener('click', () => {
            // Read the current state again right before toggling.
            darkmode = localStorage.getItem('darkmode');

            // Toggle logic: If darkmode is 'active', disable it; otherwise, enable it.
            if (darkmode === 'active') {
                disableDarkMode();
            } else {
                enableDarkMode();
            }
        });
    } else {
        // This should not happen now due to DOMContentLoaded, but good for debugging.
        console.error("Initialization Error: Could not find element with ID 'theme-switch'.");
    }
});

//Hamburger Menu

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger-icon');
    const sideBar = document.querySelector('.sidebar');
    // Get all the links inside the navigation menu
    const navLinks = document.querySelectorAll('.sidebar ul li a'); 

    // 1. Toggle the menu open/closed when the hamburger icon is clicked
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        sideBar.classList.toggle('active');
    });

    // 2. Add an event listener to close the menu when any link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Remove the 'active' class from both elements
            hamburger.classList.remove('active'); 
            sideBar.classList.remove('active');
        });
    });
});
