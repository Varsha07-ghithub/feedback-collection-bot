document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show target section
            sections.forEach(section => {
                section.classList.remove('active-section');
                if (section.id === targetId) {
                    section.classList.add('active-section');
                }
            });
            
            // Load data for the section
            loadSectionData(targetId);
        });
    });

    // Rating Stars
    const stars = document.querySelectorAll('.rating-input .stars i');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const value = parseInt(this.getAttribute('data-value'));
            stars.forEach((s, index) => {
                if (index < value) {
                    s.classList.add('active');
                    s.classList.remove('far');
                    s.classList.add('fas');
                } else {
                    s.classList.remove('active');
                    s.classList.remove('fas');
                    s.classList.add('far');
                }
            });
        });
        
        star.addEventListener('mouseover', function() {
            const value = parseInt(this.getAttribute('data-value'));
            stars.forEach((s, index) => {
                if (index < value) {
                    s.classList.remove('far');
                    s.classList.add('fas');
                }
            });
        });
        
        star.addEventListener('mouseout', function() {
            const activeStar = document.querySelector('.stars i.active');
            const activeValue = activeStar ? parseInt(activeStar.getAttribute('data-value')) : 0;
            stars.forEach((s, index) => {
                if (index >= activeValue) {
                    s.classList.remove('fas');
                    s.classList.add('far');
                }
            });
        });
    });

    // Copy Link Functionality
    const copyLinkBtn = document.getElementById('copy-link-btn');
    const formLink = document.getElementById('form-link');
    
    copyLinkBtn.addEventListener('click', function() {
        formLink.select();
        formLink.setSelectionRange(0, 99999); // For mobile devices
        navigator.clipboard.writeText(formLink.value)
            .then(() => showToast('Link copied to clipboard!'))
            .catch(err => console.error('Failed to copy: ', err));
    });

    // Toast Notification
    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = toast.querySelector('.toast-message');
        
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Load Recent Feedback
    function loadRecentFeedback() {
        const feedbackList = document.getElementById('recent-feedback-list');
        const recentFeedback = [
            {
                id: 1,
                user: 'Sarah Johnson',
                time: '2 hours ago',
                text: 'Love the new dashboard design! The analytics are much easier to understand now.',
                rating: 5,
                category: 'ui',
                sentiment: 'positive'
            },
            {
                id: 2,
                user: 'Mike Chen',
                time: '5 hours ago',
                text: 'Found a bug in the export functionality. The CSV file is missing some columns.',
                rating: 2,
                category: 'bug',
                sentiment: 'negative'
            },
            {
                id: 3,
                user: 'Alex Rivera',
                time: '1 day ago',
                text: 'Could we add more customization options for the feedback forms?',
                rating: 4,
                category: 'feature',
                sentiment: 'positive'
            },
            {
                id: 4,
                user: 'Priya Sharma',
                time: '2 days ago',
                text: 'The response time has improved significantly. Great work!',
                rating: 5,
                category: 'performance',
                sentiment: 'positive'
            }
        ];
        
        feedbackList.innerHTML = '';
        recentFeedback.forEach(feedback => {
            const feedbackItem = createFeedbackItem(feedback);
            feedbackList.appendChild(feedbackItem);
        });
    }

    // Load Responses
    function loadResponses() {
        const responsesList = document.getElementById('responses-list');
        const responses = [
            {
                id: 1,
                user: 'Emma Wilson',
                email: 'emma@example.com',
                time: '2024-01-15 14:30',
                rating: 5,
                category: 'feature',
                text: 'I really appreciate the new dark mode feature. It\'s much easier on the eyes during late-night work sessions.',
                tags: ['UI/UX', 'Feature Request'],
                status: 'replied',
                read: true
            },
            {
                id: 2,
                user: 'David Kim',
                email: 'david@example.com',
                time: '2024-01-15 11:15',
                rating: 1,
                category: 'bug',
                text: 'The mobile app crashes every time I try to upload an image. This is very frustrating.',
                tags: ['Bug', 'Mobile'],
                status: 'unread',
                read: false
            },
            {
                id: 3,
                user: 'Lisa Rodriguez',
                email: 'lisa@example.com',
                time: '2024-01-14 16:45',
                rating: 4,
                category: 'performance',
                text: 'The search function is much faster now. Good improvement!',
                tags: ['Performance'],
                status: 'archived',
                read: true
            },
            {
                id: 4,
                user: 'Tom Anderson',
                email: 'tom@example.com',
                time: '2024-01-14 09:20',
                rating: 3,
                category: 'ui',
                text: 'The new button colors are a bit too bright for my taste. Can we have more color options?',
                tags: ['Design', 'Customization'],
                status: 'replied',
                read: true
            }
        ];
        
        responsesList.innerHTML = '';
        responses.forEach(response => {
            const responseItem = createResponseItem(response);
            responsesList.appendChild(responseItem);
        });
    }

    // Create Feedback Item
    function createFeedbackItem(feedback) {
        const div = document.createElement('div');
        div.className = 'feedback-item';
        
        const sentimentClass = feedback.sentiment === 'positive' ? 'positive' : 
                              feedback.sentiment === 'negative' ? 'negative' : 'neutral';
        
        const initials = feedback.user.split(' ').map(n => n[0]).join('');
        
        div.innerHTML = `
            <div class="feedback-avatar">${initials}</div>
            <div class="feedback-content">
                <div class="feedback-header">
                    <span class="feedback-user">${feedback.user}</span>
                    <span class="feedback-time">${feedback.time}</span>
                </div>
                <div class="feedback-text">${feedback.text}</div>
                <div class="feedback-tags">
                    <span class="tag ${sentimentClass}">
                        ${feedback.rating} <i class="fas fa-star"></i>
                    </span>
                    <span class="tag category">
                        ${getCategoryName(feedback.category)}
                    </span>
                </div>
            </div>
        `;
        
        return div;
    }

    // Create Response Item
    function createResponseItem(response) {
        const div = document.createElement('div');
        div.className = `response-item ${response.read ? '' : 'unread'}`;
        div.dataset.id = response.id;
        
        const stars = '★'.repeat(response.rating) + '☆'.repeat(5 - response.rating);
        
        div.innerHTML = `
            <div class="response-meta">
                <span class="response-user">${response.user}</span>
                <span class="response-time">${formatDate(response.time)}</span>
            </div>
            <div class="response-preview">${response.text}</div>
            <div class="feedback-tags">
                <span class="tag ${response.rating >= 4 ? 'positive' : response.rating <= 2 ? 'negative' : 'neutral'}">
                    ${stars}
                </span>
                ${response.tags.map(tag => `<span class="tag category">${tag}</span>`).join('')}
                <span class="tag ${response.status}">${response.status}</span>
            </div>
            <div class="response-actions-mini">
                <button class="btn-reply" onclick="replyToFeedback(${response.id})">
                    <i class="fas fa-reply"></i> Reply
                </button>
                <button class="btn-archive" onclick="archiveFeedback(${response.id})">
                    <i class="fas fa-archive"></i> Archive
                </button>
            </div>
        `;
        
        div.addEventListener('click', function() {
            document.querySelectorAll('.response-item').forEach(item => {
                item.classList.remove('active');
            });
            this.classList.add('active');
            showResponseDetail(response);
        });
        
        return div;
    }

    // Show Response Detail
    function showResponseDetail(response) {
        const detailSection = document.getElementById('response-detail');
        const stars = '★'.repeat(response.rating) + '☆'.repeat(5 - response.rating);
        
        detailSection.innerHTML = `
            <div class="response-detail-header">
                <div class="user-info">
                    <div class="user-avatar">${response.user.split(' ').map(n => n[0]).join('')}</div>
                    <div>
                        <h3>${response.user}</h3>
                        <p>${response.email}</p>
                        <p class="response-time">${formatDate(response.time)}</p>
                    </div>
                </div>
                <div class="rating-display">
                    <span class="stars-large">${stars}</span>
                    <span class="rating-text">${response.rating}/5</span>
                </div>
            </div>
            
            <div class="response-content">
                <h4>Feedback:</h4>
                <p>${response.text}</p>
                
                <div class="response-tags">
                    ${response.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            
            <div class="response-actions-full">
                <div class="action-buttons">
                    <button class="btn-primary" onclick="replyToFeedback(${response.id})">
                        <i class="fas fa-reply"></i> Reply
                    </button>
                    <button class="btn-secondary" onclick="archiveFeedback(${response.id})">
                        <i class="fas fa-archive"></i> Archive
                    </button>
                    <button class="btn-secondary" onclick="markAsRead(${response.id})">
                        <i class="fas fa-envelope-open"></i> Mark as Read
                    </button>
                </div>
                
                <div class="reply-section">
                    <h4>Reply to ${response.user}</h4>
                    <textarea id="reply-text" placeholder="Type your reply here..." rows="4"></textarea>
                    <div class="reply-actions">
                        <button class="btn-secondary" onclick="insertTemplate('thank_you')">
                            <i class="fas fa-file-alt"></i> Insert Thank You Template
                        </button>
                        <button class="btn-primary" onclick="sendReply(${response.id})">
                            <i class="fas fa-paper-plane"></i> Send Reply
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Helper Functions
    function getCategoryName(category) {
        const categories = {
            'bug': 'Bug Report',
            'feature': 'Feature Request',
            'ui': 'User Interface',
            'performance': 'Performance'
        };
        return categories[category] || category;
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);
        
        if (diffMins < 60) {
            return `${diffMins} minutes ago`;
        } else if (diffHours < 24) {
            return `${diffHours} hours ago`;
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return date.toLocaleDateString();
        }
    }

    // Load section data
    function loadSectionData(sectionId) {
        switch(sectionId) {
            case 'dashboard':
                loadRecentFeedback();
                updateDashboardStats();
                break;
            case 'responses':
                loadResponses();
                break;
            case 'analytics':
                updateAnalyticsCharts();
                break;
        }
    }

    // Update Dashboard Stats
    function updateDashboardStats() {
        // In a real app, you would fetch this data from an API
        const stats = {
            total: 1247,
            satisfaction: 84,
            responseRate: 92,
            avgRating: 4.2
        };
        
        document.getElementById('total-feedback').textContent = 
            stats.total.toLocaleString();
        document.getElementById('satisfaction-rate').textContent = 
            `${stats.satisfaction}%`;
        document.getElementById('response-rate').textContent = 
            `${stats.responseRate}%`;
        document.getElementById('avg-rating').textContent = 
            stats.avgRating.toFixed(1);
    }

    // Global functions for button actions
    window.replyToFeedback = function(id) {
        showToast(`Opening reply editor for feedback #${id}`);
        // In a real app, this would open a reply modal or focus the reply section
    };

    window.archiveFeedback = function(id) {
        showToast(`Feedback #${id} archived`);
        // In a real app, this would send a request to the backend
    };

    window.markAsRead = function(id) {
        showToast(`Feedback #${id} marked as read`);
        // In a real app, this would send a request to the backend
    };

    window.insertTemplate = function(template) {
        const templates = {
            'thank_you': 'Thank you for your valuable feedback! We appreciate you taking the time to share your thoughts with us.'
        };
        const textarea = document.getElementById('reply-text');
        if (textarea) {
            textarea.value = templates[template] || '';
            showToast('Template inserted');
        }
    };

    window.sendReply = function(id) {
        const textarea = document.getElementById('reply-text');
        if (textarea && textarea.value.trim()) {
            showToast(`Reply sent for feedback #${id}`);
            textarea.value = '';
        } else {
            showToast('Please enter a reply message', 'error');
        }
    };

    // Initialize the dashboard
    loadSectionData('dashboard');
    
    // Initialize form validation
    const form = document.querySelector('.preview-content');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const rating = document.querySelectorAll('.stars i.active').length;
        const feedback = document.getElementById('preview-feedback').value;
        
        if (rating === 0) {
            showToast('Please provide a rating', 'error');
            return;
        }
        
        if (!feedback.trim()) {
            showToast('Please enter your feedback', 'error');
            return;
        }
        
        showToast('Feedback submitted successfully!');
        form.reset();
        stars.forEach(star => {
            star.classList.remove('active');
            star.classList.remove('fas');
            star.classList.add('far');
        });
    });

    // Search functionality
    const searchInput = document.getElementById('feedback-search');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const responseItems = document.querySelectorAll('.response-item');
        
        responseItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(searchTerm) ? 'flex' : 'none';
        });
    });

    // Export functionality
    const exportBtn = document.getElementById('export-btn');
    exportBtn.addEventListener('click', function() {
        showToast('Exporting feedback data...');
        // In a real app, this would trigger a CSV/Excel download
        setTimeout(() => {
            showToast('Export completed successfully!');
        }, 1500);
    });

    // Reset form
    const resetFormBtn = document.getElementById('reset-form');
    resetFormBtn.addEventListener('click', function() {
        form.reset();
        stars.forEach(star => {
            star.classList.remove('active');
            star.classList.remove('fas');
            star.classList.add('far');
        });
        showToast('Form reset to defaults');
    });
});