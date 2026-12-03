/**
 * Saffron & Stone Bistro - Interactive Client-Side Script
 * Handles mobile navigation, interactive menu filtering/search, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const mainNav = document.getElementById('mainNav');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    }

    // 2. Interactive Menu Filtering & Live Search (menu.php)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuSearch = document.getElementById('menuSearch');
    const menuCards = document.querySelectorAll('#menuGrid .menu-card');
    const menuCount = document.getElementById('menuCount');
    const noMenuResults = document.getElementById('noMenuResults');

    if (menuCards.length > 0) {
        let activeCategory = 'all';
        let searchQuery = '';

        const filterMenu = () => {
            let visibleCount = 0;

            menuCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category') || '';
                const cardName = card.getAttribute('data-name') || '';
                const cardDesc = card.getAttribute('data-desc') || '';

                const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
                const matchesSearch = searchQuery === '' ||
                    cardName.includes(searchQuery) ||
                    cardDesc.includes(searchQuery);

                if (matchesCategory && matchesSearch) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            if (menuCount) {
                menuCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'dish' : 'dishes'}`;
            }

            if (noMenuResults) {
                noMenuResults.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        };

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeCategory = btn.getAttribute('data-category') || 'all';
                filterMenu();
            });
        });

        if (menuSearch) {
            menuSearch.addEventListener('input', (e) => {
                searchQuery = e.target.value.trim().toLowerCase();
                filterMenu();
            });
        }
    }

    // Helper for showing field validation errors
    const setError = (id, message) => {
        const el = document.getElementById(id);
        if (el) el.textContent = message;
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    // 3. Client-Side Validation: Table Reservation Form (reservation.php)
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            let isValid = true;

            const name = document.getElementById('customer_name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const date = document.getElementById('reservation_date').value.trim();
            const time = document.getElementById('reservation_time').value.trim();
            const guests = parseInt(document.getElementById('guests').value, 10);

            setError('err_customer_name', '');
            setError('err_email', '');
            setError('err_phone', '');
            setError('err_reservation_date', '');
            setError('err_reservation_time', '');
            setError('err_guests', '');

            if (name.length < 2) {
                setError('err_customer_name', 'Please enter your full name.');
                isValid = false;
            }

            if (!isValidEmail(email)) {
                setError('err_email', 'Please enter a valid email address.');
                isValid = false;
            }

            if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
                setError('err_phone', 'Please enter a valid phone number.');
                isValid = false;
            }

            if (!date) {
                setError('err_reservation_date', 'Please choose a reservation date.');
                isValid = false;
            }

            if (!time) {
                setError('err_reservation_time', 'Please choose a reservation time.');
                isValid = false;
            }

            if (isNaN(guests) || guests < 1 || guests > 20) {
                setError('err_guests', 'Guests must be between 1 and 20.');
                isValid = false;
            }

            if (!isValid) {
                e.preventDefault();
            }
        });
    }

    // 4. Client-Side Validation: Contact Form (contact.php)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            let isValid = true;

            const name = document.getElementById('contact_name').value.trim();
            const email = document.getElementById('contact_email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            setError('err_contact_name', '');
            setError('err_contact_email', '');
            setError('err_subject', '');
            setError('err_message', '');

            if (name.length < 2) {
                setError('err_contact_name', 'Please enter your name.');
                isValid = false;
            }

            if (!isValidEmail(email)) {
                setError('err_contact_email', 'Please enter a valid email address.');
                isValid = false;
            }

            if (subject.length < 3) {
                setError('err_subject', 'Please enter a subject.');
                isValid = false;
            }

            if (message.length < 10) {
                setError('err_message', 'Please enter at least 10 characters.');
                isValid = false;
            }

            if (!isValid) {
                e.preventDefault();
            }
        });
    }
});
