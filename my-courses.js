document.addEventListener('DOMContentLoaded', function() {
    // Sample course data
    const courses = [
        {
            id: 1,
            title: "Basic Phone Repair",
            description: "Learn essential skills like screen replacement, battery replacement, and basic troubleshooting.",
            duration: "4 Weeks",
            price: 299,
            startDate: "2023-06-15",
            endDate: "2023-07-13",
            status: "Active"
        },
        {
            id: 2,
            title: "Advanced Troubleshooting",
            description: "Master advanced diagnostic techniques for complex hardware and software issues.",
            duration: "6 Weeks",
            price: 499,
            startDate: "2023-07-01",
            endDate: "2023-08-12",
            status: "Active"
        },
        {
            id: 3,
            title: "Micro-Soldering Techniques",
            description: "Professional micro-soldering skills for board-level repairs, including chip replacement.",
            duration: "8 Weeks",
            price: 799,
            startDate: "2023-08-01",
            endDate: "2023-09-26",
            status: "Draft"
        },
        {
            id: 4,
            title: "Business for Repair Technicians",
            description: "Learn how to start and grow your phone repair business.",
            duration: "4 Weeks",
            price: 199,
            startDate: "2023-09-01",
            endDate: "2023-09-29",
            status: "Archived"
        },
        {
            id: 5,
            title: "Data Recovery Specialist",
            description: "Advanced techniques for recovering data from damaged devices.",
            duration: "6 Weeks",
            price: 599,
            startDate: "2023-10-01",
            endDate: "2023-11-12",
            status: "Active"
        }
    ];

    // DOM Elements
    const coursesTableBody = document.getElementById('courses-table-body');
    const addCourseBtn = document.getElementById('add-course-btn');
    const courseModal = document.getElementById('course-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const cancelCourseBtn = document.getElementById('cancel-course');
    const courseForm = document.getElementById('course-form');
    const modalTitle = document.getElementById('modal-title');
    
    // Form fields
    const courseIdField = document.getElementById('course-id');
    const courseTitleField = document.getElementById('course-title');
    const courseDescriptionField = document.getElementById('course-description');
    const courseDurationField = document.getElementById('course-duration');
    const coursePriceField = document.getElementById('course-price');
    const courseStatusField = document.getElementById('course-status');
    const startDateField = document.getElementById('start-date');
    const endDateField = document.getElementById('end-date');

    // Render courses table
    function renderCoursesTable() {
        coursesTableBody.innerHTML = '';
        
        courses.forEach(course => {
            const row = document.createElement('tr');
            row.className = 'table-row hover:bg-gray-50 transition duration-150';
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="font-medium text-gray-900">${course.title}</div>
                </td>
                <td class="px-6 py-4 max-w-xs">
                    <div class="text-gray-600 truncate" title="${course.description}">${course.description}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-gray-600">${course.duration}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-gray-600">$${course.price}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-gray-600 text-sm">${formatDate(course.startDate)} - ${formatDate(course.endDate)}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 py-1 text-xs rounded-full ${
                        course.status === 'Active' ? 'bg-green-100 text-green-800' :
                        course.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                    }">${course.status}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button class="edit-course text-blue-500 hover:text-blue-700 mr-3" data-id="${course.id}">Edit</button>
                    <button class="delete-course text-red-500 hover:text-red-700" data-id="${course.id}">Delete</button>
                </td>
            `;
            coursesTableBody.appendChild(row);
        });
        
        // Add event listeners to edit buttons
        document.querySelectorAll('.edit-course').forEach(btn => {
            btn.addEventListener('click', () => editCourse(parseInt(btn.dataset.id)));
        });
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-course').forEach(btn => {
            btn.addEventListener('click', () => deleteCourse(parseInt(btn.dataset.id)));
        });
    }

    // Format date as MM/DD/YYYY
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US');
    }

    // Open modal for adding new course
    function openAddCourseModal() {
        modalTitle.textContent = 'Add New Course';
        courseForm.reset();
        courseIdField.value = '';
        courseModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Open modal for editing course
    function editCourse(id) {
        const course = courses.find(c => c.id === id);
        if (!course) return;
        
        modalTitle.textContent = 'Edit Course';
        courseIdField.value = course.id;
        courseTitleField.value = course.title;
        courseDescriptionField.value = course.description;
        courseDurationField.value = course.duration;
        coursePriceField.value = course.price;
        courseStatusField.value = course.status;
        startDateField.value = course.startDate;
        endDateField.value = course.endDate;
        
        courseModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Delete course
    function deleteCourse(id) {
        if (confirm('Are you sure you want to delete this course?')) {
            // In a real app, you would make an API call here
            const index = courses.findIndex(c => c.id === id);
            if (index !== -1) {
                courses.splice(index, 1);
                renderCoursesTable();
                alert('Course deleted successfully!');
            }
        }
    }

    // Save course (add or update)
    function saveCourse(e) {
        e.preventDefault();
        
        const courseData = {
            id: courseIdField.value ? parseInt(courseIdField.value) : courses.length + 1,
            title: courseTitleField.value,
            description: courseDescriptionField.value,
            duration: courseDurationField.value,
            price: parseFloat(coursePriceField.value),
            status: courseStatusField.value,
            startDate: startDateField.value,
            endDate: endDateField.value
        };
        
        // Validate dates
        if (new Date(courseData.startDate) > new Date(courseData.endDate)) {
            alert('End date must be after start date');
            return;
        }
        
        // In a real app, you would make an API call here
        if (courseIdField.value) {
            // Update existing course
            const index = courses.findIndex(c => c.id === courseData.id);
            if (index !== -1) {
                courses[index] = courseData;
            }
        } else {
            // Add new course
            courses.push(courseData);
        }
        
        renderCoursesTable();
        closeCourseModal();
        alert(`Course ${courseIdField.value ? 'updated' : 'added'} successfully!`);
    }

    // Close modal
    function closeCourseModal() {
        courseModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    // Event listeners
    addCourseBtn.addEventListener('click', openAddCourseModal);
    closeModalBtn.addEventListener('click', closeCourseModal);
    cancelCourseBtn.addEventListener('click', closeCourseModal);
    courseForm.addEventListener('submit', saveCourse);
    
    // Close modal when clicking outside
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

    // Initialize the table
    renderCoursesTable();
    
    // Mobile sidebar toggle (same as before)
    const mobileMenuButton = document.createElement('button');
    mobileMenuButton.innerHTML = '<i class="fas fa-bars text-xl"></i>';
    mobileMenuButton.className = 'md:hidden fixed bottom-6 right-6 bg-blue-500 text-white p-4 rounded-full shadow-lg z-50';
    document.body.appendChild(mobileMenuButton);
    
    const sidebar = document.querySelector('.sidebar');
    
    mobileMenuButton.addEventListener('click', function() {
        sidebar.classList.toggle('-translate-x-full');
    });
    
    // Responsive sidebar behavior
    function handleSidebar() {
        if (window.innerWidth < 768) {
            sidebar.classList.add('-translate-x-full');
        } else {
            sidebar.classList.remove('-translate-x-full');
        }
    }
    
    // Initial check
    handleSidebar();
    
    // Listen for window resize
    window.addEventListener('resize', handleSidebar);
});