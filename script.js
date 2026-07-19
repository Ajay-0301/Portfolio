/* 
  ============================================================
  PORTFOLIO WEBSITE - JAVASCRIPT
  
  PURPOSE: Makes the website interactive
  - Tab-based navigation (switching between sections)
  - Contact form modal (pop-up form)
  - Form submission and email integration
  
  HOW IT WORKS:
  1. Gets all navigation buttons and sections from HTML
  2. Adds click listeners to each button
  3. When button clicked: Shows matching section, hides others
  4. Contact form can be opened/closed and submitted
  ============================================================
*/

/* ===========================================================
   PART 1: NAVIGATION - TAB SWITCHING
   
   PURPOSE: Switch between portfolio sections when user
   clicks navigation buttons
   =========================================================== */

/* SELECT ALL NAVIGATION BUTTONS FROM HTML */
/* querySelectorAll('.nav-btn') finds all elements with class="nav-btn" */
const navButtons = document.querySelectorAll('.nav-btn');

/* SELECT ALL SECTION ELEMENTS FROM HTML */
/* querySelectorAll('.section') finds all elements with class="section" */
const sections = document.querySelectorAll('.section');

/* FUNCTION: Hide all sections */
/* PURPOSE: Remove the "active" class from all sections */
/* This hides all sections so we can show only one at a time */
const hideAllSections = () => {
  /* forEach = loop through each section */
  sections.forEach((section) => {
    /* Remove the "active" class (CSS shows sections with .active class) */
    section.classList.remove('active');
  });
};

/* FUNCTION: Deactivate all navigation buttons */
/* PURPOSE: Remove the "active" class from all buttons */
/* This unhighlights all buttons so we can highlight only one at a time */
const deactivateAllButtons = () => {
  /* Loop through each nav button */
  navButtons.forEach((button) => {
    /* Remove the "active" class (CSS highlights buttons with .active class) */
    button.classList.remove('active');
  });
};

/* ADD CLICK LISTENERS TO ALL NAVIGATION BUTTONS */
/* PURPOSE: When user clicks a button, switch to that section */
navButtons.forEach((btn) => {
  /* addEventListener('click', ...) = do something when button is clicked */
  btn.addEventListener('click', () => {
    /* Step 1: Deactivate all buttons (unhighlight them) */
    deactivateAllButtons();
    
    /* Step 2: Hide all sections */
    hideAllSections();

    /* Step 3: Activate the clicked button (add "active" class to it) */
    /* This highlights/colors the button */
    btn.classList.add('active');

    /* Step 4: Get the target section ID from the button's data-target attribute */
    /* Example: <button data-target="profile"> means target is "profile" */
    const targetId = btn.getAttribute('data-target');
    
    /* Step 5: Find the section element with matching ID */
    /* getElementById('profile') finds <section id="profile"> */
    const targetSection = document.getElementById(targetId);

    /* Step 6: Show the target section */
    /* IF the section exists (sometimes it might not) */
    if (targetSection) {
      /* Add "active" class to show this section */
      targetSection.classList.add('active');
      
      /* Scroll to the section smoothly */
      /* behavior: 'smooth' = animated scroll instead of instant jump */
      /* block: 'start' = align section to top of visible area */
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* SHOW DEFAULT SECTION ON PAGE LOAD */
/* PURPOSE: When page first loads, make sure the default section is visible */

/* Find the section with class="section active" */
/* This is the first section that should be shown (Profile) */
const defaultSection = document.querySelector('.section.active');

/* IF a default section exists */
if (defaultSection) {
  /* Make sure it has the active class (might already have it from HTML) */
  defaultSection.classList.add('active');
}

/* ===========================================================
   PART 2: CONTACT FORM MODAL
   
   PURPOSE: Handle the contact form pop-up
   - Open modal when Contact Me button clicked
   - Close modal when X button clicked or clicking outside
   - Handle form submission
   =========================================================== */

/* SELECT ELEMENTS FROM HTML */

/* SELECT: Contact Me button from header */
/* getElementById('contactMeBtn') finds <button id="contactMeBtn"> */
const contactMeBtn = document.getElementById('contactMeBtn');

/* SELECT: Modal overlay/dialog box */
/* getElementById('contactModal') finds <div id="contactModal"> */
const contactModal = document.getElementById('contactModal');

/* SELECT: Close button (X) inside modal */
/* querySelector('.close-modal') finds <span class="close-modal"> */
const closeModalBtn = document.querySelector('.close-modal');

/* SELECT: Contact form element */
/* getElementById('contactForm') finds <form id="contactForm"> */
const contactForm = document.getElementById('contactForm');

/* ===========================================================
   OPEN MODAL: When "Contact Me" button is clicked
   =========================================================== */

/* addEventListener('click', ...) = run code when button is clicked */
contactMeBtn.addEventListener('click', () => {
  /* Add "show" class to modal to make it visible */
  /* CSS has: .modal.show { display: flex; } which shows the modal */
  contactModal.classList.add('show');
});

/* ===========================================================
   CLOSE MODAL: When X button is clicked
   =========================================================== */

closeModalBtn.addEventListener('click', () => {
  /* Remove "show" class from modal to hide it */
  /* CSS has: .modal { display: none; } which hides it */
  contactModal.classList.remove('show');
});

/* ===========================================================
   CLOSE MODAL: When clicking outside the form box
   
   PURPOSE: Allow users to close modal by clicking the dark
   background area around the form
   =========================================================== */

/* addEventListener('click', ...) = run code when anywhere in modal is clicked */
contactModal.addEventListener('click', (e) => {
  /* e.target = the element that was actually clicked */
  
  /* IF user clicked directly on the modal background (not the form) */
  if (e.target === contactModal) {
    /* Hide the modal */
    contactModal.classList.remove('show');
  }
});

/* ===========================================================
   HANDLE FORM SUBMISSION
   
   PURPOSE: When user submits the contact form
   - Get the form data (name, phone, reason)
   - Create an email with this data
   - Open user's email client to send the email
   - Reset form and close modal
   =========================================================== */

/* addEventListener('submit', ...) = run code when form is submitted */
contactForm.addEventListener('submit', (e) => {
  /* e.preventDefault() = prevent page reload (default form behavior) */
  /* Without this, the page would refresh when form is submitted */
  e.preventDefault();
  
  /* GET FORM DATA: Read user's input from form fields */
  
  /* Get the name input value */
  /* document.getElementById('contactName').value = what user typed in name field */
  const name = document.getElementById('contactName').value;
  
  /* Get the phone input value */
  const phone = document.getElementById('contactPhone').value;
  
  /* Get the reason/message input value */
  const reason = document.getElementById('contactReason').value;
  
  /* ===========================================================
     CREATE EMAIL CONTENT
     =========================================================== */
  
  /* EMAIL SUBJECT LINE */
  /* Uses template literal: `text ${variable}` inserts variable into text */
  /* So if name is "John", subject will be "Contact Request from John" */
  const subject = `Contact Request from ${name}`;
  
  /* EMAIL BODY (message content) */
  /* Builds the email body with all form data */
  /* %0D = line break in URLs */
  /* %0D%0D = double line break (paragraph break) */
  const body = `Name: ${name}%0DPhone: ${phone}%0D%0DReason: ${reason}`;
  
  /* ===========================================================
     OPEN EMAIL CLIENT
     =========================================================== */
  
  /* window.location.href = navigate to a URL */
  /* mailto: = special URL for sending emails */
  /* yourmail@gmail.com = recipient email address */
  /* ?subject=... = email subject line */
  /* &body=... = email body/message */
  
  /* This opens the user's default email client (Gmail, Outlook, etc.) */
  /* with pre-filled subject and body from the form data */
  window.location.href = `mailto:ajaysabarish0301@gmail.com?subject=${subject}&body=${body}`;
  
  /* ===========================================================
     CLEANUP AFTER SUBMISSION
     =========================================================== */
  
  /* RESET FORM: Clear all input fields */
  /* contactForm.reset() = clears all text inputs, textareas, etc. */
  contactForm.reset();
  
  /* CLOSE MODAL: Hide the form modal */
  contactModal.classList.remove('show');
});
