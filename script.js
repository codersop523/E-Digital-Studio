        //  mobile menu toggle
        function toggleMobileMenu() {
            const mobileNav = document.getElementById('mobileNav');
            const mobileMenu = document.querySelector('.mobile-menu');
            
            mobileNav.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const mobileMenu = document.querySelector('.mobile-menu');
            const mobileNav = document.getElementById('mobileNav');
            
            if (!mobileMenu.contains(event.target) && !mobileNav.contains(event.target)) {
                mobileNav.classList.remove('active');
                mobileMenu.classList.remove('open');
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                // Close mobile menu after clicking
                const mobileNav = document.getElementById('mobileNav');
                const mobileMenu = document.querySelector('.mobile-menu');
                mobileNav.classList.remove('active');
                mobileMenu.classList.remove('open');
            });
        });

        // Add parallax effect to hero elements
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-content, .hero-image');
            const speed = 0.5;
            
            parallaxElements.forEach(element => {
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });

        



document.addEventListener('DOMContentLoaded', function() {
            // // --- Animated Background Logic ---
            // const servicesSection = document.getElementById('services');
            // const canvas = document.getElementById('animated-bg');
            // if (canvas && typeof THREE !== 'undefined') {
            //     const scene = new THREE.Scene();
            //     const camera = new THREE.PerspectiveCamera(75, servicesSection.offsetWidth / servicesSection.offsetHeight, 0.1, 1000);
            //     const renderer = new THREE.WebGLRenderer({
            //         canvas: canvas,
            //         alpha: true // Make canvas transparent
            //     });

            //     renderer.setSize(servicesSection.offsetWidth, servicesSection.offsetHeight);
            //     renderer.setClearColor(0x000000, 0); // Transparent background

            //     const particlesCount = 5000;
            //     const positions = new Float32Array(particlesCount * 3);
            //     for (let i = 0; i < particlesCount * 3; i++) {
            //         positions[i] = (Math.random() - 0.5) * 1000;
            //     }

            //     const particlesGeometry = new THREE.BufferGeometry();
            //     particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

            //     const particlesMaterial = new THREE.PointsMaterial({
            //         color: 0x00bfff, // Cyan color for particles
            //         size: 0.5,
            //         transparent: true,
            //         blending: THREE.AdditiveBlending
            //     });

            //     const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
            //     scene.add(particleSystem);

            //     camera.position.z = 5;

            //     const animate = function () {
            //         requestAnimationFrame(animate);
                    
            //         // Animation logic
            //         particleSystem.rotation.x += 0.0001;
            //         particleSystem.rotation.y += 0.0002;

            //         renderer.render(scene, camera);
            //     };

            //     const onResize = () => {
            //         camera.aspect = servicesSection.offsetWidth / servicesSection.offsetHeight;
            //         camera.updateProjectionMatrix();
            //         renderer.setSize(servicesSection.offsetWidth, servicesSection.offsetHeight);
            //     };
                
            //     window.addEventListener('resize', onResize);

            //     animate();
            // }


            // --- Carousel Scrolling Logic ---
            const carousel = document.getElementById('services-carousel');
            const scrollLeftBtn = document.getElementById('scroll-left');
            const scrollRightBtn = document.getElementById('scroll-right');

            if (carousel && scrollLeftBtn && scrollRightBtn) {
                const scrollAmount = () => {
                    const firstCard = carousel.querySelector('.flex-shrink-0');
                    return firstCard ? firstCard.offsetWidth : 320;
                };

                scrollLeftBtn.addEventListener('click', () => {
                    carousel.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
                });

                scrollRightBtn.addEventListener('click', () => {
                    carousel.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
                });
            }

            // --- Intersection Observer for Animations ---
            const animatedElements = document.querySelectorAll('.fade-in-up');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            }, {
                threshold: 0.1
            });

            animatedElements.forEach(el => {
                observer.observe(el);
            });
        });

        // backgrond
        // THREE.JS Background Animation
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg') });

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 5;

// Create stars (particles)
const geometry = new THREE.BufferGeometry();
const vertices = [];
for (let i = 0; i < 5000; i++) {
  vertices.push((Math.random() - 0.5) * 2000);
  vertices.push((Math.random() - 0.5) * 2000);
  vertices.push((Math.random() - 0.5) * 2000);
}
geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));

const material = new THREE.PointsMaterial({ 
  color: 0x00ffff,
  size: 0.01, // Uniform size for all stars
  sizeAttenuation: false // This makes all stars the same size regardless of distance
});
const stars = new THREE.Points(geometry, material);
scene.add(stars);

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  stars.rotation.x += 0.0005;
  stars.rotation.y += 0.0005;
  renderer.render(scene, camera);
}
animate();

// GSAP Animations
gsap.from(".hero h1", { opacity: 0, y: -50, duration: 1.5 });
gsap.from(".btn", { opacity: 0, y: 50, duration: 1.5, delay: 0.5, stagger: 0.3 });

    
// contact us
 document.addEventListener('DOMContentLoaded', () => {
            // JavaScript to trigger the transition effect when the user scrolls to the section.
            // An IntersectionObserver is used for this purpose.
            const observerOptions = {
                root: null, // use the viewport as the root
                rootMargin: '0px',
                threshold: 0.1 // trigger when 10% of the section is visible
            };

            const contactSection = document.getElementById('contact-us-section');
            const imageContainer = document.getElementById('image-container');
            const formContainer = document.getElementById('form-container');
            
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    // Check if the section is intersecting with the viewport
                    if (entry.isIntersecting) {
                        imageContainer.classList.add('is-visible');
                        formContainer.classList.add('is-visible');
                    } else {
                        // Reset the animation when the section is not visible
                        imageContainer.classList.remove('is-visible');
                        formContainer.classList.remove('is-visible');
                    }
                });
            }, observerOptions);

            // Start observing the contact section
            observer.observe(contactSection);

            // JavaScript to handle form submission with Formspree and provide user feedback.
            // const form = document.getElementById('contact-form');
            // const messageBox = document.getElementById('message-box');
            // const messageText = document.getElementById('message-text');

            // form.addEventListener('submit', async (e) => {
            //     e.preventDefault();
            //     const formData = new FormData(form);
            //     const response = await fetch(form.action, {
            //         method: 'POST',
            //         body: formData,
            //         headers: {
            //             'Accept': 'application/json'
            //         }
            //     });

            //     if (response.ok) {
            //         messageText.textContent = 'Thank you! Your message has been sent successfully.';
            //         form.reset(); // Clear the form fields on success
            //     } else {
            //         const data = await response.json();
            //         if (Object.hasOwn(data, 'errors')) {
            //             messageText.textContent = data.errors.map(error => error.message).join(', ');
            //         } else {
            //             messageText.textContent = 'Oops! There was an error submitting your form.';
            //         }
            //     }
                
            //     // // Show the message box
            //     // messageBox.classList.add('show');
            //     // // Hide the message box after 5 seconds
            //     // setTimeout(() => {
            //     //     messageBox.classList.remove('show');
            //     // }, 5000);
            // });
        });


        // Footer
         // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all fade-in elements
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Back to top button functionality
        const backToTopBtn = document.querySelector('.back-to-top');

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Newsletter form handling - Removed since newsletter section is removed

        // Enhanced hover effects for social media icons
        const socialLinks = document.querySelectorAll('.footer-social a');
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.1)';
            });
            
            link.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(-2px) scale(1)';
            });
        });