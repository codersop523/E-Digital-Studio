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

document.addEventListener('DOMContentLoaded', () => {

            // --- INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ---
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
            animatedElements.forEach(el => observer.observe(el));

            // --- INDEPENDENT CAROUSEL LOGIC ---
            const projectSections = document.querySelectorAll('.project-section');
            
            projectSections.forEach(section => {
                const carousel = section.querySelector('.carousel-track');
                const scrollLeftBtn = section.querySelector('.nav-button.left');
                const scrollRightBtn = section.querySelector('.nav-button.right');

                if (!carousel || !scrollLeftBtn || !scrollRightBtn) return;

                const scrollAmount = () => {
                    const firstCard = carousel.querySelector('.card-wrapper');
                    return firstCard ? firstCard.offsetWidth : 320;
                };

                scrollLeftBtn.addEventListener('click', () => {
                    carousel.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
                });

                scrollRightBtn.addEventListener('click', () => {
                    carousel.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
                });
            });


            // --- VIDEO CARD HOVER & CLICK LOGIC ---
            const projectCards = document.querySelectorAll('.glow-card');
            const modal = document.getElementById('video-modal');
            const modalVideoPlayer = document.getElementById('modal-video-player');
            const closeModalBtn = document.querySelector('.close-modal');

            projectCards.forEach(card => {
                const video = card.querySelector('.project-video');
                const videoContainer = card.querySelector('.video-container');

                if (video && videoContainer) {
                    // Hover to play/pause
                    card.addEventListener('mouseenter', () => {
                        video.play().catch(e => {}); // Catch errors if autoplay is blocked
                    });
                    card.addEventListener('mouseleave', () => {
                        video.pause();
                    });

                    // Click to open modal
                    videoContainer.addEventListener('click', () => {
                        const videoSource = video.querySelector('source').getAttribute('src');
                        modalVideoPlayer.querySelector('source').setAttribute('src', videoSource);
                        modalVideoPlayer.load();
                        modal.classList.add('show');
                        document.body.style.overflow = 'hidden'; // Prevent background scrolling
                        modalVideoPlayer.play();
                    });
                }
            });

            // --- MODAL CLOSE LOGIC ---
            const closeModal = () => {
                modal.classList.remove('show');
                modalVideoPlayer.pause();
                modalVideoPlayer.querySelector('source').setAttribute('src', ''); // Clear source
                document.body.style.overflow = 'auto';
            };

            closeModalBtn.addEventListener('click', closeModal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) { // Close if clicking on the background
                    closeModal();
                }
            });
            
            // --- NEW: THREE.JS BACKGROUND ANIMATION ---
            // Ensure THREE is loaded (since script is deferred)
            if (typeof THREE !== 'undefined') {
                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
                const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg'), alpha: true });

                renderer.setSize(window.innerWidth, window.innerHeight);
                camera.position.z = 5;

                // Create stars (particles)
                const geometry = new THREE.BufferGeometry();
                const vertices = [];
                for (let i = 0; i < 5000; i++) {
                    vertices.push((Math.random() - 0.5) * 2000); // Reduced spread for a denser feel
                    vertices.push((Math.random() - 0.5) * 2000);
                    vertices.push((Math.random() - 0.5) * 2000);
                }
                geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));

                const material = new THREE.PointsMaterial({ 
                    color: 0x00ffff, // Cyan color for stars
                    size: 0.01, // Adjust size of stars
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

                // Handle window resizing
                window.addEventListener('resize', () => {
                    camera.aspect = window.innerWidth / window.innerHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(window.innerWidth, window.innerHeight);
                });
            }
        });


//         // backgrond
//         // THREE.JS Background Animation
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
// const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg') });

// renderer.setSize(window.innerWidth, window.innerHeight);
// camera.position.z = 5;

// // Create stars (particles)
// const geometry = new THREE.BufferGeometry();
// const vertices = [];
// for (let i = 0; i < 5000; i++) {
//   vertices.push((Math.random() - 0.5) * 2000);
//   vertices.push((Math.random() - 0.5) * 2000);
//   vertices.push((Math.random() - 0.5) * 2000);
// }
// geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));

// const material = new THREE.PointsMaterial({ color: 0x00ffff });
// const stars = new THREE.Points(geometry, material);
// scene.add(stars);

// // Animation loop
// function animate() {
//   requestAnimationFrame(animate);
//   stars.rotation.x += 0.0005;
//   stars.rotation.y += 0.0005;
//   renderer.render(scene, camera);
// }
// animate();

// // GSAP Animations
// gsap.from(".hero h1", { opacity: 0, y: -50, duration: 1.5 });
// gsap.from(".btn", { opacity: 0, y: 50, duration: 1.5, delay: 0.5, stagger: 0.3 });