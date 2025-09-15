
        // Application State
        let currentUser = null;
        let userType = 'student';
        let currentAction = 'login';

        // DOM Elements
        const loginPage = document.getElementById('loginPage');
        const studentDashboard = document.getElementById('studentDashboard');
        const adminDashboard = document.getElementById('adminDashboard');
        const studentTabs = document.getElementById('studentTabs');
        const studentLoginForm = document.getElementById('studentLoginForm');
        const studentRegisterForm = document.getElementById('studentRegisterForm');
        const adminLoginForm = document.getElementById('adminLoginForm');

        // Initialize the application
        function init() {
            setupEventListeners();
            showLoginPage();
        }

        // Setup all event listeners
        function setupEventListeners() {
            // User type tabs (Student/Admin)
            document.querySelectorAll('[data-type]').forEach(tab => {
                tab.addEventListener('click', handleUserTypeChange);
            });

            // Login/Register action tabs
            document.querySelectorAll('[data-action]').forEach(tab => {
                tab.addEventListener('click', handleActionChange);
            });

            // Form submissions
            studentLoginForm.addEventListener('submit', handleStudentLogin);
            studentRegisterForm.addEventListener('submit', handleStudentRegister);
            adminLoginForm.addEventListener('submit', handleAdminLogin);

            // Password toggle functionality
            document.querySelectorAll('.password-toggle').forEach(toggle => {
                toggle.addEventListener('click', togglePassword);
            });

            // Navigation menu items
            document.querySelectorAll('.nav-item').forEach(item => {
                item.addEventListener('click', handleNavigation);
            });

            // Theme toggle
            document.querySelectorAll('.toggle-theme').forEach(btn => {
                btn.addEventListener('click', toggleTheme);
            });
        }

        // Handle user type change (Student/Admin)
        function handleUserTypeChange(e) {
            e.preventDefault();
            const newType = e.target.dataset.type;
            
            // Update active tab
            document.querySelectorAll('[data-type]').forEach(tab => {
                tab.classList.remove('active');
            });
            e.target.classList.add('active');

            userType = newType;

            if (userType === 'admin') {
                studentTabs.classList.add('hidden');
                studentLoginForm.classList.add('hidden');
                studentRegisterForm.classList.add('hidden');
                adminLoginForm.classList.remove('hidden');
            } else {
                studentTabs.classList.remove('hidden');
                adminLoginForm.classList.add('hidden');
                showStudentForm();
            }
        }

        // Handle login/register action change
        function handleActionChange(e) {
            e.preventDefault();
            const newAction = e.target.dataset.action;

            // Update active tab
            document.querySelectorAll('[data-action]').forEach(tab => {
                tab.classList.remove('active');
            });
            e.target.classList.add('active');

            currentAction = newAction;
            showStudentForm();
        }

        // Show appropriate student form based on current action
        function showStudentForm() {
            if (currentAction === 'login') {
                studentLoginForm.classList.remove('hidden');
                studentRegisterForm.classList.add('hidden');
            } else {
                studentLoginForm.classList.add('hidden');
                studentRegisterForm.classList.remove('hidden');
            }
        }

        // Handle student login
        function handleStudentLogin(e) {
            e.preventDefault();
            const formData = new FormData(e.target);
            
            // Simulate login validation
            currentUser = {
                name: 'Sarah Johnson',
                class: '9',
                type: 'student',
                email: e.target.querySelector('input[type="email"]').value
            };

            showStudentDashboard();
        }

        // Handle student registration
        function handleStudentRegister(e) {
            e.preventDefault();
            
            // Get form data
            const name = e.target.querySelector('input[type="text"]').value;
            const email = e.target.querySelector('input[type="email"]').value;
            const selectedClass = e.target.querySelector('select').value;

            // Simulate registration
            currentUser = {
                name: name,
                class: selectedClass,
                type: 'student',
                email: email
            };

            showStudentDashboard();
        }

        // Handle admin login
        function handleAdminLogin(e) {
            e.preventDefault();
            
            // Simulate admin login validation
            currentUser = {
                name: 'Dr. Smith',
                type: 'admin',
                email: e.target.querySelector('input[type="email"]').value
            };

            showAdminDashboard();
        }

        // Show login page
        function showLoginPage() {
            loginPage.classList.remove('hidden');
            studentDashboard.classList.add('hidden');
            adminDashboard.classList.add('hidden');
        }

        // Show student dashboard
        function showStudentDashboard() {
            loginPage.classList.add('hidden');
            studentDashboard.classList.remove('hidden');
            adminDashboard.classList.add('hidden');

            // Update user info in header if available
            if (currentUser) {
                updateStudentHeader();
            }
        }

        // Show admin dashboard
        function showAdminDashboard() {
            loginPage.classList.add('hidden');
            studentDashboard.classList.add('hidden');
            adminDashboard.classList.remove('hidden');
        }

        // Update student header with user info
        function updateStudentHeader() {
            const userDetails = studentDashboard.querySelector('.user-details');
            const userAvatar = studentDashboard.querySelector('.user-avatar');
            const dashboardTitle = studentDashboard.querySelector('.dashboard-title');
            const dashboardSubtitle = studentDashboard.querySelector('.dashboard-subtitle');

            if (userDetails && currentUser) {
                userDetails.querySelector('h3').textContent = currentUser.name;
                userDetails.querySelector('p').textContent = `Class ${currentUser.class}`;
                
                // Update avatar initials
                const initials = currentUser.name.split(' ').map(n => n[0]).join('');
                userAvatar.textContent = initials;

                // Update dashboard greeting
                dashboardTitle.textContent = `Welcome back, ${currentUser.name}!`;
                dashboardSubtitle.textContent = `Continue your learning journey for Class ${currentUser.class}`;
            }
        }

        // Toggle password visibility
        function togglePassword(e) {
            const passwordInput = e.target.parentElement.querySelector('input');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            e.target.textContent = type === 'password' ? '👁️' : '🙈';
        }

        // Handle navigation menu clicks
        function handleNavigation(e) {
            e.preventDefault();
            
            // Update active nav item
            const currentActive = e.target.closest('.sidebar').querySelector('.nav-item.active');
            if (currentActive) {
                currentActive.classList.remove('active');
            }
            e.target.classList.add('active');

            // Here you could implement different page views
            console.log('Navigating to:', e.target.textContent.trim());
        }

        // Toggle theme (placeholder functionality)
        function toggleTheme(e) {
            e.preventDefault();
            const currentTheme = e.target.textContent;
            e.target.textContent = currentTheme === '🌙' ? '☀️' : '🌙';
            
            // Here you could implement actual theme switching
            console.log('Theme toggled');
        }

        // Video card click handler
        function handleVideoClick(videoElement) {
            console.log('Playing video:', videoElement.querySelector('.video-title').textContent);
            // Here you could implement video player functionality
        }

        // Add click handlers to video cards
        function setupVideoHandlers() {
            document.querySelectorAll('.video-card').forEach(card => {
                card.addEventListener('click', () => handleVideoClick(card));
            });
        }

        // Search functionality
        function setupSearchHandlers() {
            const searchInputs = document.querySelectorAll('.search-input');
            searchInputs.forEach(input => {
                input.addEventListener('input', handleSearch);
            });

            const filterSelects = document.querySelectorAll('.filter-select');
            filterSelects.forEach(select => {
                select.addEventListener('change', handleFilter);
            });
        }

        function handleSearch(e) {
            const query = e.target.value.toLowerCase();
            const videoCards = document.querySelectorAll('.video-card');
            
            videoCards.forEach(card => {
                const title = card.querySelector('.video-title').textContent.toLowerCase();
                const subject = card.querySelector('.video-subject').textContent.toLowerCase();
                
                if (title.includes(query) || subject.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        function handleFilter(e) {
            const selectedSubject = e.target.value;
            const videoCards = document.querySelectorAll('.video-card');
            
            videoCards.forEach(card => {
                const subject = card.querySelector('.video-subject').textContent;
                
                if (selectedSubject === 'All Subjects' || subject === selectedSubject) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        // Admin table handlers
        function setupAdminHandlers() {
            // Edit buttons
            document.querySelectorAll('.btn-edit').forEach(btn => {
                btn.addEventListener('click', handleEditVideo);
            });

            // Delete buttons
            document.querySelectorAll('.btn-delete').forEach(btn => {
                btn.addEventListener('click', handleDeleteVideo);
            });

            // Upload video button
            document.querySelectorAll('.btn-upload').forEach(btn => {
                btn.addEventListener('click', handleUploadVideo);
            });
        }

        function handleEditVideo(e) {
            e.preventDefault();
            const row = e.target.closest('tr');
            const title = row.cells[0].textContent;
            console.log('Editing video:', title);
            // Here you could open an edit modal or navigate to edit page
        }

        function handleDeleteVideo(e) {
            e.preventDefault();
            const row = e.target.closest('tr');
            const title = row.cells[0].textContent;
            
            if (confirm(`Are you sure you want to delete "${title}"?`)) {
                row.remove();
                console.log('Deleted video:', title);
                // Here you could make an API call to delete the video
            }
        }

        function handleUploadVideo(e) {
            e.preventDefault();
            console.log('Opening upload dialog...');
            // Here you could open an upload modal or navigate to upload page
        }

        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            init();
            setupVideoHandlers();
            setupSearchHandlers();
            setupAdminHandlers();
        });

        // Add some demo data and interactions
        const demoVideos = [
            {
                title: "Introduction to Algebra - Linear Equations",
                subject: "Mathematics",
                class: "Class 9",
                duration: "24:15",
                views: 145,
                completed: true
            },
            {
                title: "Photosynthesis and Plant Biology",
                subject: "Science", 
                class: "Class 8",
                duration: "31:42",
                views: 203,
                completed: false
            },
            {
                title: "The French Revolution - Causes and Effects",
                subject: "History",
                class: "Class 9", 
                duration: "28:30",
                views: 89,
                completed: false
            }
        ];

        // Simulate real-time updates
        function simulateRealTimeUpdates() {
            setInterval(() => {
                // Update view counts randomly
                const viewElements = document.querySelectorAll('td:nth-child(5)');
                viewElements.forEach(element => {
                    if (Math.random() > 0.95) { // 5% chance to update
                        const currentViews = parseInt(element.textContent);
                        element.textContent = currentViews + 1;
                    }
                });
            }, 5000);
        }

        // Start real-time updates
        setTimeout(simulateRealTimeUpdates, 2000);
    