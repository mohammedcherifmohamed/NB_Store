document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Testimonial Slider
    const testimonialSlider = document.querySelector('#testimonial-slider > div');
    const testimonials = document.querySelectorAll('#testimonial-slider > div > div');
    const prevButton = document.getElementById('prev-testimonial');
    const nextButton = document.getElementById('next-testimonial');
    const indicators = document.querySelectorAll('.testimonial-indicator');
    
    let currentIndex = 0;
    const testimonialWidth = testimonials[0].clientWidth;
    
    function updateSlider() {
        testimonialSlider.style.transform = `translateX(-${currentIndex * testimonialWidth}px)`;
        
        // Update indicators
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.remove('bg-blue-300');
                indicator.classList.add('bg-blue-500');
            } else {
                indicator.classList.remove('bg-blue-500');
                indicator.classList.add('bg-blue-300');
            }
        });
    }
    
    prevButton.addEventListener('click', function() {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : testimonials.length - 1;
        updateSlider();
    });
    
    nextButton.addEventListener('click', function() {
        currentIndex = (currentIndex < testimonials.length - 1) ? currentIndex + 1 : 0;
        updateSlider();
    });
    
    // Click on indicator to go to specific testimonial
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            currentIndex = index;
            updateSlider();
        });
    });
    
    // Auto-advance testimonials every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex < testimonials.length - 1) ? currentIndex + 1 : 0;
        updateSlider();
    }, 5000);
    
    // Form Validation
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate Name
        const nameInput = document.getElementById('name');
        const nameError = document.getElementById('name-error');
        if (nameInput.value.trim() === '') {
            nameError.classList.remove('hidden');
            isValid = false;
        } else {
            nameError.classList.add('hidden');
        }
        
        // Validate Email
        const emailInput = document.getElementById('email');
        const emailError = document.getElementById('email-error');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(emailInput.value.trim())) {
            emailError.classList.remove('hidden');
            isValid = false;
        } else {
            emailError.classList.add('hidden');
        }
        
        // Validate Message
        const messageInput = document.getElementById('message');
        const messageError = document.getElementById('message-error');
        if (messageInput.value.trim() === '') {
            messageError.classList.remove('hidden');
            isValid = false;
        } else {
            messageError.classList.add('hidden');
        }
        
        // If form is valid, show success message (in a real app, you would submit the form)
        if (isValid) {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        }
    });
    
    // Add shadow to header on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 10) {
            header.classList.add('shadow-lg');
        } else {
            header.classList.remove('shadow-lg');
        }
    });
});

// Course Data
const courses = [
    {
        id: 1,
        title: "Basic Phone Repair",
        image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        duration: "4 Weeks",
        price: "$299",
        level: "Beginner",
        description: "This comprehensive course covers all the fundamentals of smartphone repair, perfect for those just starting in the industry. You'll learn through hands-on practice with real devices in our state-of-the-art lab.",
        learn: [
            "Screen replacement techniques for popular models",
            "Battery replacement procedures",
            "Basic diagnostic tools and software",
            "Disassembly and reassembly best practices",
            "Common issues and troubleshooting",
            "Tool selection and proper usage",
            "Customer service basics for repair shops"
        ]
    },
    {
        id: 2,
        title: "Advanced Troubleshooting",
        image: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        duration: "6 Weeks",
        price: "$499",
        level: "Intermediate",
        description: "Take your repair skills to the next level with our advanced troubleshooting course. Learn to diagnose and fix complex hardware and software issues across multiple brands and models.",
        learn: [
            "Advanced diagnostic techniques",
            "Logic board troubleshooting",
            "Water damage restoration",
            "Software repair and flashing",
            "Component-level troubleshooting",
            "Advanced tools and equipment",
            "Data recovery techniques"
        ]
    },
    {
        id: 3,
        title: "Micro-Soldering Techniques",
        image: "https://images.unsplash.com/photo-1581093450021-4a7360e9a9e5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        duration: "8 Weeks",
        price: "$799",
        level: "Advanced",
        description: "Master the art of micro-soldering for board-level repairs. This intensive course teaches you professional techniques used in high-end repair shops for chip replacement and trace repairs.",
        learn: [
            "Micro-soldering fundamentals",
            "Chip replacement (CPU, GPU, etc.)",
            "Trace repair techniques",
            "BGA reballing",
            "Schematics reading",
            "Microscope usage",
            "Advanced board repair"
        ]
    }
];

// Course Modal Functionality
const courseModal = document.getElementById('course-modal');
const closeModalBtn = document.getElementById('close-modal');
const learnMoreBtns = document.querySelectorAll('.course-card button');

// Open modal with course details
function openCourseModal(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    // Set modal content
    document.getElementById('modal-course-title').textContent = course.title;
    document.getElementById('modal-course-image').src = course.image;
    document.getElementById('modal-course-image').alt = course.title;
    document.getElementById('modal-course-duration').textContent = course.duration;
    document.getElementById('modal-course-price').textContent = course.price;
    document.getElementById('modal-course-level').textContent = course.level;
    document.getElementById('modal-course-description').textContent = course.description;
    
    // Clear previous learn items
    const learnList = document.getElementById('modal-course-learn');
    learnList.innerHTML = '';
    
    // Add new learn items
    course.learn.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        learnList.appendChild(li);
    });
    
    // Show modal
    courseModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeCourseModal() {
    courseModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Add click event to all "Learn More" buttons
document.querySelectorAll('.course-card button').forEach((btn, index) => {
    btn.addEventListener('click', () => {
        openCourseModal(index + 1); // IDs start at 1
    });
});

// Close modal when clicking X button
closeModalBtn.addEventListener('click', closeCourseModal);

// Close modal when clicking outside content
courseModal.addEventListener('click', (e) => {
    if (e.target === courseModal) {
        closeCourseModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !courseModal.classList.contains('hidden')) {
        closeCourseModal();
    }
});