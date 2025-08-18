document.addEventListener('DOMContentLoaded', function() {
    // Mobile sidebar toggle (for smaller screens)
    const mobileMenuButton = document.createElement('button');
    mobileMenuButton.innerHTML = '<i class="fas fa-bars text-xl"></i>';
    mobileMenuButton.className = 'md:hidden fixed bottom-6 right-6 bg-blue-500 text-white p-4 rounded-full shadow-lg z-50';
    document.body.appendChild(mobileMenuButton);
    
    const sidebar = document.querySelector('.sidebar');
    
    mobileMenuButton.addEventListener('click', function() {
        sidebar.classList.toggle('-translate-x-full');
    });
    
    // Active navigation link handling
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active-link'));
            this.classList.add('active-link');
            
            // On mobile, close sidebar after clicking a link
            if (window.innerWidth < 768) {
                sidebar.classList.add('-translate-x-full');
            }
        });
    });
    
    // Responsive sidebar behavior
    function handleSidebar() {
        if (window.innerWidth < 768) {
            sidebar.classList.add('-translate-x-full');
            sidebar.classList.remove('md:w-72');
        } else {
            sidebar.classList.remove('-translate-x-full');
            sidebar.classList.add('md:w-72');
        }
    }
    
    // Initial check
    handleSidebar();
    
    // Listen for window resize
    window.addEventListener('resize', handleSidebar);
    
    // Simulate loading data (in a real app, this would be API calls)
    setTimeout(() => {
        // This is where you would fetch real data
        console.log('Dashboard data loaded');
    }, 1000);
    
    // Notification bell animation
    const bellIcon = document.querySelector('.fa-bell');
    bellIcon.addEventListener('click', function() {
        this.classList.add('animate-ring');
        setTimeout(() => {
            this.classList.remove('animate-ring');
        }, 1000);
    });
});