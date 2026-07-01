document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & ACTIVE NAV LINKS
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Header class toggling
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active section link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       2. MOBILE MENU DRAWER
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle hamburger icon between menu and close
            const isOpen = navMenu.classList.contains('active');
            mobileToggle.innerHTML = isOpen 
                ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                   </svg>`
                : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                   </svg>`;
        });

        // Close menu when clicking nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                   </svg>`;
            });
        });
    }

    /* ==========================================================================
       3. INTERACTIVE ACCORDION (TABLE OF CONTENTS)
       ========================================================================== */
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');

        // Set initial state for pre-active item
        if (item.classList.contains('active')) {
            content.style.maxHeight = content.scrollHeight + 'px';
        }

        header.addEventListener('click', () => {
            const isCurrentlyActive = item.classList.contains('active');

            // Close all items
            accordionItems.forEach(innerItem => {
                innerItem.classList.remove('active');
                innerItem.querySelector('.accordion-content').style.maxHeight = null;
                innerItem.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
            });

            // Toggle clicked item
            if (!isCurrentlyActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Re-adjust active accordion height on window resize
    window.addEventListener('resize', () => {
        const activeAccordion = document.querySelector('.accordion-item.active');
        if (activeAccordion) {
            const activeContent = activeAccordion.querySelector('.accordion-content');
            activeContent.style.maxHeight = activeContent.scrollHeight + 'px';
        }
    });

    /* ==========================================================================
       4. DYNAMIC ORDER CALCULATOR
       ========================================================================== */
    const checkoutForm = document.getElementById('checkout-form');
    const comboRadios = document.querySelectorAll('input[name="book_combo"]');
    const comboLabels = document.querySelectorAll('.package-option');
    const paymentRadios = document.querySelectorAll('input[name="payment_method"]');
    const paymentLabels = document.querySelectorAll('.payment-option');
    
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryTotal = document.getElementById('summary-total');

    // New pricing:
    // Combo 1: 159,000 + 30,000 shipping (no discount)
    // Combo 2: 290,000 + Free shipping
    // Combo 3: 419,000 + Free shipping
    // Combo 5: 675,000 + Free shipping
    // Combo 10: 1,290,000 + Free shipping
    const pricingMatrix = {
        '1':  { price: 159000, shipping: 30000 },
        '2':  { price: 290000, shipping: 0 },
        '3':  { price: 419000, shipping: 0 },
        '5':  { price: 675000, shipping: 0 },
        '10': { price: 1290000, shipping: 0 }
    };

    function formatCurrency(amount) {
        return amount.toLocaleString('vi-VN') + 'đ';
    }

    function calculateOrder() {
        let selectedCombo = '1';
        comboRadios.forEach(radio => {
            if (radio.checked) {
                selectedCombo = radio.value;
            }
        });

        // Update visual design classes for combo boxes
        comboLabels.forEach(label => {
            label.classList.remove('active');
        });
        // Support IDs: label-combo-1, label-combo-2, label-combo-3, label-combo-5, label-combo-10
        const activeLabel = document.getElementById(`label-combo-${selectedCombo}`);
        if (activeLabel) activeLabel.classList.add('active');

        // Update pricing details in summary
        const selectedData = pricingMatrix[selectedCombo];
        const subtotal = selectedData.price;
        const shipping = selectedData.shipping;
        const total = subtotal + shipping;

        if (summarySubtotal) summarySubtotal.textContent = formatCurrency(subtotal);
        if (summaryShipping) summaryShipping.textContent = shipping === 0 ? 'Miễn phí' : formatCurrency(shipping);
        if (summaryTotal) summaryTotal.textContent = formatCurrency(total);
    }

    // Bind event listeners for combo changes
    comboRadios.forEach(radio => {
        radio.addEventListener('change', calculateOrder);
    });

    // Handle payment method styling change
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            paymentLabels.forEach(label => {
                label.classList.remove('active');
            });
            radio.parentElement.classList.add('active');
        });
    });

    // Run initial calculation
    calculateOrder();

    /* ==========================================================================
       5. ORDER SUBMISSION & POPUP MODAL
       ========================================================================== */
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('btn-close-modal');
    const modalOrderDetails = document.getElementById('modal-order-details');

    if (checkoutForm && successModal) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract form inputs
            const fullname = document.getElementById('fullname').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const address = document.getElementById('address').value.trim();
            
            let selectedComboValue = '1';
            let selectedComboText = '';
            comboRadios.forEach(radio => {
                if (radio.checked) {
                    selectedComboValue = radio.value;
                    selectedComboText = radio.closest('.package-option').querySelector('.option-name').textContent;
                }
            });

            let selectedPaymentText = '';
            paymentRadios.forEach(radio => {
                if (radio.checked) {
                    selectedPaymentText = radio.parentElement.querySelector('span').textContent;
                }
            });

            // Calculate totals for confirmation popup
            const selectedData = pricingMatrix[selectedComboValue];
            const finalTotal = selectedData.price + selectedData.shipping;

            // Fill modal receipt info dynamically
            if (modalOrderDetails) {
                modalOrderDetails.innerHTML = `
                    <div>
                        <span>Khách hàng:</span>
                        <span>${fullname}</span>
                    </div>
                    <div>
                        <span>Số điện thoại:</span>
                        <span>${phone}</span>
                    </div>
                    <div>
                        <span>Địa chỉ nhận:</span>
                        <span>${address}</span>
                    </div>
                    <div>
                        <span>Sản phẩm:</span>
                        <span>${selectedComboText}</span>
                    </div>
                    <div>
                        <span>Thanh toán:</span>
                        <span>${selectedPaymentText}</span>
                    </div>
                    <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 8px; margin-top: 4px; font-weight: bold; color: var(--accent-gold);">
                        <span>Tổng tiền:</span>
                        <span>${formatCurrency(finalTotal)}</span>
                    </div>
                `;
            }

            // Populate bank transfer amount and note
            const modalAmount = document.getElementById('modal-amount');
            const modalNote = document.getElementById('modal-transfer-note');
            if (modalAmount) {
                modalAmount.innerHTML = `<strong style="color:var(--accent-gold);font-size:1.1rem;">${formatCurrency(finalTotal)}</strong>`;
            }
            if (modalNote) {
                modalNote.innerHTML = `THE ROAD + <strong>${fullname}</strong> + <strong>${phone}</strong>`;
            }

            // Send order data to Vercel Serverless Function (Telegram notification)
            fetch('/api/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    fullname: fullname,
                    phone: phone,
                    address: address,
                    comboText: selectedComboText,
                    paymentText: selectedPaymentText,
                    finalTotal: formatCurrency(finalTotal)
                })
            }).catch(err => {
                console.warn('API call failed (normal for local PowerShell server):', err);
            });

            // Open modal
            successModal.classList.add('active');

            // Reset form inputs after ordering
            checkoutForm.reset();
            calculateOrder(); // Re-apply defaults
        });
    }

    // Close modal listener
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });

        // Close on clicking overlay outside the content card
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    /* ==========================================================================
       6. INTERSECTION OBSERVER FOR FADE-IN ON SCROLL
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Reveal once
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => {
            el.classList.add('active');
        });
    }

    /* ==========================================================================
       7. FAQ ACCORDION LOGIC
       ========================================================================== */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const content = item.querySelector('.faq-content');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all FAQ items
            faqItems.forEach(innerItem => {
                innerItem.classList.remove('active');
                innerItem.querySelector('.faq-content').style.maxHeight = null;
                innerItem.querySelector('.faq-header').setAttribute('aria-expanded', 'false');
            });

            // Toggle clicked FAQ item
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* ==========================================================================
       8. READ SAMPLE MODAL LOGIC
       ========================================================================== */
    const readSampleBtn = document.getElementById('btn-hero-read');
    const readSampleModal = document.getElementById('read-sample-modal');
    const closeReadModalBtn = document.getElementById('btn-close-read-modal');
    const prevPageBtn = document.getElementById('btn-prev-page');
    const nextPageBtn = document.getElementById('btn-next-page');
    const bookPages = document.querySelectorAll('.book-page');
    
    let currentPageIndex = 0; // 0-indexed corresponding to pages

    function updateModalPage() {
        bookPages.forEach((page, index) => {
            if (index === currentPageIndex) {
                page.classList.add('active');
                const content = page.querySelector('.book-page-content');
                if (content) content.scrollTop = 0;
            } else {
                page.classList.remove('active');
            }
        });

        // Update button states
        if (prevPageBtn) prevPageBtn.disabled = (currentPageIndex === 0);
        if (nextPageBtn) nextPageBtn.disabled = (currentPageIndex === bookPages.length - 1);
    }

    if (readSampleBtn && readSampleModal) {
        readSampleBtn.addEventListener('click', () => {
            readSampleModal.classList.add('active');
            currentPageIndex = 0;
            updateModalPage();
        });
    }

    if (closeReadModalBtn && readSampleModal) {
        closeReadModalBtn.addEventListener('click', () => {
            readSampleModal.classList.remove('active');
        });

        readSampleModal.addEventListener('click', (e) => {
            if (e.target === readSampleModal) {
                readSampleModal.classList.remove('active');
            }
        });
    }

    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => {
            if (currentPageIndex > 0) {
                currentPageIndex--;
                updateModalPage();
            }
        });
    }

    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => {
            if (currentPageIndex < bookPages.length - 1) {
                currentPageIndex++;
                updateModalPage();
            }
        });
    }
});

