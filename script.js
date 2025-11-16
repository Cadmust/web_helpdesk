// State Management
let tickets = JSON.parse(localStorage.getItem('helpdesk_tickets')) || [];
let currentFilter = 'all';

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initTicketForm();
    initFilterButtons();
    renderTickets();

    // Check if there's a hash in the URL
    const hash = window.location.hash.slice(1);
    if (hash) {
        navigateTo(hash);
    }
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href').slice(1);
            navigateTo(target);
        });
    });
}

function navigateTo(sectionId) {
    // Update sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });

    // Update URL hash
    window.location.hash = sectionId;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Ticket Form
function initTicketForm() {
    const form = document.getElementById('ticketForm');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            id: generateTicketId(),
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            priority: document.getElementById('priority').value,
            subject: document.getElementById('subject').value,
            description: document.getElementById('description').value,
            status: 'open',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        tickets.unshift(formData);
        saveTickets();

        // Reset form
        form.reset();

        // Show success message
        showSuccessMessage('Ticket submitted successfully!');

        // Navigate to tickets view
        setTimeout(() => {
            navigateTo('tickets');
            renderTickets();
        }, 1000);
    });
}

// Generate Ticket ID
function generateTicketId() {
    const prefix = 'TKT';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
}

// Save Tickets to LocalStorage
function saveTickets() {
    localStorage.setItem('helpdesk_tickets', JSON.stringify(tickets));
}

// Filter Buttons
function initFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Update filter
            currentFilter = this.getAttribute('data-filter');
            renderTickets();
        });
    });
}

// Render Tickets
function renderTickets() {
    const ticketList = document.getElementById('ticketList');

    // Filter tickets
    let filteredTickets = tickets;
    if (currentFilter !== 'all') {
        filteredTickets = tickets.filter(ticket => ticket.status === currentFilter);
    }

    // Check if empty
    if (filteredTickets.length === 0) {
        ticketList.innerHTML = `
            <div class="empty-state">
                <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 11H3v2h6v-2zm4-4H3v2h10V7zm4 8H3v2h14v-2zM3 3h18v2H3V3z"></path>
                </svg>
                <h3>No tickets found</h3>
                <p>${currentFilter === 'all' ? 'Submit your first support ticket to get started' : `No ${currentFilter} tickets`}</p>
                <button class="btn btn-primary" onclick="navigateTo('submit')">Submit Ticket</button>
            </div>
        `;
        return;
    }

    // Render tickets
    ticketList.innerHTML = filteredTickets.map(ticket => createTicketCard(ticket)).join('');

    // Add click handlers to ticket cards
    document.querySelectorAll('.ticket-card').forEach((card, index) => {
        card.addEventListener('click', function() {
            toggleTicketStatus(filteredTickets[index].id);
        });
    });
}

// Create Ticket Card HTML
function createTicketCard(ticket) {
    const date = new Date(ticket.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
    const formattedTime = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });

    return `
        <div class="ticket-card" data-ticket-id="${ticket.id}">
            <div class="ticket-header">
                <div>
                    <div class="ticket-title">${escapeHtml(ticket.subject)}</div>
                    <div class="ticket-id">${ticket.id}</div>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <span class="badge badge-${ticket.status}">${ticket.status.replace('-', ' ')}</span>
                    <span class="badge badge-${ticket.priority}">${ticket.priority}</span>
                </div>
            </div>
            <div class="ticket-description">${escapeHtml(truncateText(ticket.description, 150))}</div>
            <div class="ticket-meta">
                <div class="ticket-meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    ${escapeHtml(ticket.name)}
                </div>
                <div class="ticket-meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    ${formattedDate} at ${formattedTime}
                </div>
            </div>
        </div>
    `;
}

// Toggle Ticket Status (Click to cycle through statuses)
function toggleTicketStatus(ticketId) {
    const ticket = tickets.find(t => t.id === ticketId);
    if (!ticket) return;

    const statuses = ['open', 'in-progress', 'resolved'];
    const currentIndex = statuses.indexOf(ticket.status);
    const nextIndex = (currentIndex + 1) % statuses.length;

    ticket.status = statuses[nextIndex];
    ticket.updatedAt = new Date().toISOString();

    saveTickets();
    renderTickets();

    showSuccessMessage(`Ticket status updated to ${ticket.status.replace('-', ' ')}`);
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

function showSuccessMessage(message) {
    // Remove existing message if any
    const existing = document.querySelector('.success-message');
    if (existing) {
        existing.remove();
    }

    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = 'success-message';
    messageEl.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${message}</span>
    `;

    document.body.appendChild(messageEl);

    // Remove after 3 seconds
    setTimeout(() => {
        messageEl.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => messageEl.remove(), 300);
    }, 3000);
}

// Add some demo tickets for demonstration (only if no tickets exist)
if (tickets.length === 0) {
    const demoTickets = [
        {
            id: 'TKT-DEMO-001',
            name: 'John Doe',
            email: 'john.doe@example.com',
            priority: 'high',
            subject: 'Login issues with the dashboard',
            description: 'I am unable to log into the dashboard. Getting an error message saying "Invalid credentials" even though I am using the correct password.',
            status: 'in-progress',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            updatedAt: new Date(Date.now() - 43200000).toISOString()
        },
        {
            id: 'TKT-DEMO-002',
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
            priority: 'medium',
            subject: 'Feature request: Dark mode',
            description: 'It would be great to have a dark mode option for the application. This would help reduce eye strain during nighttime usage.',
            status: 'open',
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            updatedAt: new Date(Date.now() - 172800000).toISOString()
        },
        {
            id: 'TKT-DEMO-003',
            name: 'Mike Johnson',
            email: 'mike.j@example.com',
            priority: 'low',
            subject: 'Question about billing',
            description: 'I have a question regarding my recent invoice. The amount seems different from what I expected. Could you please clarify?',
            status: 'resolved',
            createdAt: new Date(Date.now() - 259200000).toISOString(),
            updatedAt: new Date(Date.now() - 86400000).toISOString()
        }
    ];

    tickets = demoTickets;
    saveTickets();
}
