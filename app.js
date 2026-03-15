import { Application } from 'https://unpkg.com/@splinetool/runtime@1.9.15/build/runtime.js';

document.addEventListener("DOMContentLoaded", () => {
    // --- Spline 3D Initialization ---
    const canvas = document.getElementById('canvas3d');
    if (canvas) {
        const app = new Application(canvas);
        app.load('https://prod.spline.design/TLpln8pm0CJrqNXW/scene.splinecode');
    }

    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // --- Navigation UX: Sticky on scroll ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Hero Section Motion Design ---
    // Smooth fade in & reveal for hero elements (Duration: 200ms - 600ms equivalent, scaling nicely)
    const tl = gsap.timeline();
    tl.fromTo(".headline", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
    .fromTo(".subheadline", 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.5"
    )
    .fromTo(".hero-actions", 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.4"
    )
    .fromTo(".hero-visual", 
        { scale: 0.95, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.6"
    );

    // --- Horizontal Scroll UX ---
    // Make the cards scroll horizontally when the user scrolls vertically inside the designated section
    
    // Select the necessary DOM elements
    const scrollPinContainer = document.querySelector(".features-scroll");
    const horizontalContainer = document.getElementById("horizontal-container");
    
    // Calculate the precise total scrollable distance along X
    function getScrollAmount() {
        let containerWidth = horizontalContainer.scrollWidth;
        // Scroll exactly enough to bring the end of the container into the viewport
        return -(containerWidth - window.innerWidth);
    }

    // Set up the GSAP tween to move container horizontally
    const tween = gsap.to(horizontalContainer, {
        x: () => getScrollAmount(),
        ease: "none" // Linear ease matches vertical scroll speed evenly
    });

    // Create the ScrollTrigger
    ScrollTrigger.create({
        trigger: scrollPinContainer,
        start: "top top", // Pin starts when top of features section hits top of viewport
        end: () => `+=${getScrollAmount() * -1}`, // Total pin duration equivalent to the x scroll distance
        pin: true, // Pin the section
        animation: tween,
        scrub: 1, // Smooth scrolling connection (1 second delay for smoothness)
        invalidateOnRefresh: true, // Recalculate on window resize
        markers: false // Set to true to debug trigger positions
    });

    // --- Performance Section Animations ---
    const bentoCards = gsap.utils.toArray('.bento-card');
    
    // Animate heading
    gsap.fromTo(".metrics .section-headline, .metrics .section-explanation",
        { y: 30, opacity: 0 },
        { 
            y: 0, opacity: 1, 
            duration: 0.8, 
            stagger: 0.2, 
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".metrics",
                start: "top 80%"
            }
        }
    );

    // Stagger reveal bento cards
    gsap.fromTo(bentoCards,
        { y: 60, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".metrics-grid",
                start: "top 85%"
            }
        }
    );

    // --- Optional: Additional Microinteractions ---
    // CSS hover states handle most microinteractions for performance.

    // --- Modal & API Intercept Logic ---
    const modal = document.getElementById('leadModal');
    const closeBtn = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalTitle');
    const formType = document.getElementById('formType');
    const leadForm = document.getElementById('leadForm');
    const formMessage = document.getElementById('formMessage');

    // Handle all CTA buttons
    const triggerButtons = document.querySelectorAll('.btn');
    triggerButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href');
            if (href === '#start' || href === '#demo') {
                e.preventDefault(); // Stop normal hopping targeting the IDs
                
                // Configure modal text based on button
                if (href === '#start') {
                    modalTitle.innerText = "Start Free Trial";
                    formType.value = "trial";
                } else {
                    modalTitle.innerText = "Request Demo";
                    formType.value = "demo";
                }

                // Show modal
                modal.classList.add('active');
                formMessage.innerText = "";
                formMessage.className = "form-message";
            }
        });
    });

    // Close modal
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Handle Form Submission
    if(leadForm) {
        leadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = "Submitting...";
            submitBtn.disabled = true;

            const formData = {
                name: document.getElementById('userName').value,
                email: document.getElementById('userEmail').value,
                type: formType.value
            };

            const endpoint = formType.value === 'trial' ? '/api/waitlist' : '/api/demo';

            try {
                const response = await fetch(`http://localhost:5000${endpoint}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const data = await response.json();

                if (response.ok) {
                    formMessage.innerText = data.message || "Success!";
                    formMessage.className = "form-message success";
                    leadForm.reset();
                    setTimeout(() => {
                        modal.classList.remove('active');
                    }, 2000);
                } else {
                    formMessage.innerText = data.error || "An error occurred.";
                    formMessage.className = "form-message error";
                }
            } catch (error) {
                console.error(error);
                formMessage.innerText = "Network error. Make sure backend is running.";
                formMessage.className = "form-message error";
            } finally {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});

