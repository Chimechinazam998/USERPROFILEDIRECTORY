/* 
 * User Profile Directory Script
 * (Project Submission - [Chime Chinazamekpere Juliet])
 */

// Debugging start - shows script is running
console.log("[Debug] Initializing user directory application...");

// 1. Get all DOM elements we need
const userContainer = document.getElementById('userGrid');
const searchInput = document.getElementById('userSearch');
const darkModeBtn = document.getElementById('darkToggle');

console.log("[Debug] Found DOM elements:", {
    container: userContainer,
    search: searchInput,
    darkBtn: darkModeBtn
});

// 2. Dark mode functionality
darkModeBtn.addEventListener('click', function() {
    console.log("[Event] Dark mode toggle clicked");
    
    document.body.classList.toggle('dark-theme');
    
    // Update button text
    if (document.body.classList.contains('dark-theme')) {
        this.textContent = 'Light Mode';
        console.log("[Status] Dark mode enabled");
    } else {
        this.textContent = 'Dark Mode';
        console.log("[Status] Dark mode disabled");
    }
});

// 3. Main function to load users
function loadUserProfiles() {
    console.log("[Debug] Starting to fetch user data...");
    
    // Show loading state
    userContainer.innerHTML = '<p class="loading-text">Loading user profiles...</p>';
    
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            console.log("[Debug] API response received, status:", response.status);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(users => {
            console.log("[Success] Received", users.length, "user profiles");
            
            // Clear container
            userContainer.innerHTML = '';
            
            // Create profile cards
            users.forEach(user => {
                console.log(`[Processing] Creating card for ${user.name}`);
                
                const cardHTML = `
                    <div class="user-card">
                        <h3>${user.name}</h3>
                        <p><strong>Email:</strong> ${user.email}</p>
                        <p><strong>Company:</strong> ${user.company.name}</p>
                        <button class="view-btn">View Details</button>
                        <div class="more-info" style="display:none">
                            <p><strong>Phone:</strong> ${user.phone}</p>
                            <p><strong>City:</strong> ${user.address.city}</p>
                        </div>
                    </div>
                `;
                
                userContainer.insertAdjacentHTML('beforeend', cardHTML);
            });
            
            // Add event listeners to all buttons
            const detailButtons = document.querySelectorAll('.view-btn');
            console.log(`[Debug] Attaching events to ${detailButtons.length} buttons`);
            
            detailButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const infoDiv = this.nextElementSibling;
                    const isHidden = infoDiv.style.display === 'none';
                    
                    infoDiv.style.display = isHidden ? 'block' : 'none';
                    this.textContent = isHidden ? 'Hide Details' : 'View Details';
                    
                    console.log(`[Event] Toggled details for ${this.parentElement.querySelector('h3').textContent}`);
                });
            });
        })
        .catch(error => {
            console.error("[Error] Failed to load users:", error);
            userContainer.innerHTML = `<p class="error">Error loading data: ${error.message}</p>`;
        });
}

// 4. Search functionality
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    console.log(`[Search] Filtering for: "${searchTerm}"`);
    
    const allCards = document.querySelectorAll('.user-card');
    let visibleCount = 0;
    
    allCards.forEach(card => {
        const userName = card.querySelector('h3').textContent.toLowerCase();
        const isMatch = userName.includes(searchTerm);
        
        card.style.display = isMatch ? 'block' : 'none';
        if (isMatch) visibleCount++;
    });
    
    console.log(`[Search] Showing ${visibleCount} matching profiles`);
});

// 5. Initialize the application
console.log("[Debug] Starting application...");
loadUserProfiles();
