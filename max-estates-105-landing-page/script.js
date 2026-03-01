document.addEventListener('DOMContentLoaded', () => {
    // Set Current Year in Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });

    // WhatsApp Form Submission Logic
    const enquiryForm = document.getElementById('enquiryForm');

    if (enquiryForm) {
        enquiryForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get Form Values
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const interest = document.getElementById('interest').value;
            const message = document.getElementById('message').value.trim();

            // Validate India Phone Number (Basic validation)
            if (!/^\d{10}$/.test(phone)) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }

            // Target WhatsApp Number (Using a placeholder, client should replace)
            const targetWhatsAppNumber = '917303975006'; // Replace with actual number e.g. 919876543210

            // Construct Message
            let whatsappMessage = `*New Enquiry: Max Estates Sector 105*%0A%0A`;
            whatsappMessage += `*Name:* ${name}%0A`;
            whatsappMessage += `*Phone:* +91 ${phone}%0A`;
            whatsappMessage += `*Interested In:* ${interest}%0A`;

            if (message) {
                whatsappMessage += `*Message:* ${message}%0A`;
            }

            whatsappMessage += `%0A_Sent via Landing Page Form_`;

            // Open WhatsApp URL
            const whatsappUrl = `https://wa.me/${targetWhatsAppNumber}?text=${whatsappMessage}`;
            window.open(whatsappUrl, '_blank');

            // Optional: reset form
            // this.reset();
        });
    }

    // Privacy Policy Modal Logic
    const modal = document.getElementById("privacyModal");
    const openBtn = document.getElementById("openPrivacyPolicy");
    const closeBtn = document.querySelector(".close-modal");

    if (modal && openBtn && closeBtn) {
        // Open modal
        openBtn.addEventListener("click", function (e) {
            e.preventDefault();
            modal.classList.add("show");
            document.body.style.overflow = "hidden"; // Prevent scrolling behind modal
        });

        // Close modal
        closeBtn.addEventListener("click", function () {
            modal.classList.remove("show");
            document.body.style.overflow = "auto";
        });

        // Close modal when clicking outside
        window.addEventListener("click", function (event) {
            if (event.target == modal) {
                modal.classList.remove("show");
                document.body.style.overflow = "auto";
            }
        });
    }
});

// Helper function to pre-select dropdown from pricing buttons
function setInterest(interestType) {
    const select = document.getElementById('interest');
    if (select) {
        Array.from(select.options).forEach(option => {
            if (option.value === interestType) {
                option.selected = true;
            }
        });
    }
}
