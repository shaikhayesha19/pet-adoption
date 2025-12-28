// ===== PET DATA =====
const pets = [
    {
        id: 1,
        name: "Buddy",
        icon: "🐕",
        breed: "Golden Retriever",
        age: "3 years",
        description: "Friendly and energetic! Loves playing fetch and giving hugs. Great with kids!",
        status: "Available"
    },
    {
        id: 2,
        name: "Luna",
        icon: "🐱",
        breed: "Tabby Cat",
        age: "2 years",
        description: "Sweet and cuddly. Purrs constantly and loves sunny windowsills. Perfect lap cat!",
        status: "Available"
    },
    {
        id: 3,
        name: "Max",
        icon: "🐕",
        breed: "German Shepherd",
        age: "5 years",
        description: "Loyal and protective. Well-trained and excellent with families. Needs space to run!",
        status: "Adopted"
    },
    {
        id: 4,
        name: "Whiskers",
        icon: "🐱",
        breed: "Persian Cat",
        age: "4 years",
        description: "Elegant and calm. Loves being brushed and enjoys quiet environments.",
        status: "Available"
    },
    {
        id: 5,
        name: "Rocky",
        icon: "🐕",
        breed: "Bulldog",
        age: "6 years",
        description: "Gentle giant with a goofy personality. Loves naps and short walks.",
        status: "Available"
    },
    {
        id: 6,
        name: "Mittens",
        icon: "🐱",
        breed: "Siamese Cat",
        age: "1 year",
        description: "Playful kitten full of energy! Loves toys and climbing cat trees.",
        status: "Available"
    },
    {
        id: 7,
        name: "Charlie",
        icon: "🐕",
        breed: "Beagle",
        age: "4 years",
        description: "Curious and friendly. Great nose for adventures! Loves treats and belly rubs.",
        status: "Available"
    },
    {
        id: 8,
        name: "Bella",
        icon: "🐕",
        breed: "Labrador",
        age: "2 years",
        description: "Energetic and loving. Perfect running partner and loves swimming!",
        status: "Available"
    }
];

const successStories = [
    {
        pet: "Max",
        icon: "🐕",
        family: "The Johnson Family",
        date: "December 25, 2025",
        story: "Max found his forever home just in time for Christmas! The Johnson family fell in love with his gentle nature and loyalty. He now has a big backyard to play in and two kids who adore him. Thank you to everyone who supported his rescue journey!"
    },
    {
        pet: "Daisy",
        icon: "🐱",
        family: "Sarah Mitchell",
        date: "December 15, 2025",
        story: "Daisy was rescued from a difficult situation and needed lots of love and medical care. Thanks to our amazing donors, she received treatment and found a wonderful home with Sarah, who works from home and gives Daisy all the attention she deserves!"
    },
    {
        pet: "Duke",
        icon: "🐕",
        family: "The Martinez Family",
        date: "November 30, 2025",
        story: "Duke was a senior dog who everyone thought would never find a home. But the Martinez family saw his beautiful soul and adopted him! He's now living his best life with daily walks and lots of cozy naps. Age is just a number when it comes to love!"
    }
];

let raisedAmount = 12450;
let donorCount = 156;
let selectedDonationAmount = 0;

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    updateFundraiserProgress();
    displayPets();
    displaySuccessStories();
    displayRecentDonors();
    displayTopDonors();
    
    // Show home page by default
    showPage('home');
});

// ===== NAVIGATION SYSTEM =====
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-list a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function navigateTo(page) {
    showPage(page);
}

function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const selectedPage = document.getElementById(`${pageName}-page`);
    if (selectedPage) {
        selectedPage.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ===== FUNDRAISER FUNCTIONALITY =====
function updateFundraiserProgress() {
    const raisedElement = document.getElementById('raised-amount');
    const donorCountElement = document.getElementById('donor-count');
    const progressFill = document.getElementById('progress-fill');
    
    if (raisedElement) raisedElement.textContent = raisedAmount.toLocaleString();
    if (donorCountElement) donorCountElement.textContent = donorCount;
    
    if (progressFill) {
        const percentage = (raisedAmount / 25000) * 100;
        progressFill.style.width = `${Math.min(percentage, 100)}%`;
    }
}

// ===== DONATION FUNCTIONALITY =====
function selectAmount(amount) {
    selectedDonationAmount = amount;
    
    // Update button styles
    const buttons = document.querySelectorAll('.amount-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    
    // Clear custom amount
    const customInput = document.getElementById('custom-amount');
    if (customInput) customInput.value = '';
    
    showNotification(`Selected $${amount} donation! 💖`);
}

function submitDonation() {
    const donorName = document.getElementById('donor-name')?.value.trim();
    const donorEmail = document.getElementById('donor-email')?.value.trim();
    const donorMessage = document.getElementById('donor-message')?.value.trim();
    const customAmount = document.getElementById('custom-amount')?.value;
    
    let amount = selectedDonationAmount;
    if (customAmount && parseFloat(customAmount) > 0) {
        amount = parseFloat(customAmount);
    }
    
    if (!donorName) {
        alert('Please enter your name! 😊');
        return;
    }
    
    if (!donorEmail) {
        alert('Please enter your email! 📧');
        return;
    }
    
    if (amount <= 0) {
        alert('Please select or enter a donation amount! 💝');
        return;
    }
    
    // Add donation
    raisedAmount += amount;
    donorCount++;
    
    // Save donor
    const donors = JSON.parse(localStorage.getItem('donors') || '[]');
    donors.unshift({
        name: donorName,
        email: donorEmail,
        amount: amount,
        message: donorMessage,
        date: new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        })
    });
    localStorage.setItem('donors', JSON.stringify(donors));
    
    // Update display
    updateFundraiserProgress();
    displayRecentDonors();
    displayTopDonors();
    
    // Clear form
    document.getElementById('donor-name').value = '';
    document.getElementById('donor-email').value = '';
    document.getElementById('donor-message').value = '';
    document.getElementById('custom-amount').value = '';
    selectedDonationAmount = 0;
    
    // Show success
    showNotification(`🎉 Thank you ${donorName} for your $${amount} donation! You're a hero! 💖`);
    
    // Confetti effect
    createConfetti();
}

function quickDonate(amount) {
    raisedAmount += amount;
    donorCount++;
    
    updateFundraiserProgress();
    showNotification(`Thank you for your quick $${amount} donation! 🌟`);
    createConfetti();
}

// ===== PETS DISPLAY =====
function displayPets() {
    const petsGrid = document.getElementById('pets-grid');
    if (!petsGrid) return;
    
    petsGrid.innerHTML = '';
    petsGrid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;';
    
    pets.forEach(pet => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        petCard.innerHTML = `
            <div class="pet-card-icon">${pet.icon}</div>
            <div class="pet-card-name">${pet.name}</div>
            <div class="pet-card-breed">${pet.breed}, ${pet.age}</div>
            <div class="pet-card-description">${pet.description}</div>
            <div style="margin-top: 1rem;">
                <span style="display: inline-block; padding: 0.4rem 1rem; background: ${pet.status === 'Available' ? 'linear-gradient(135deg, #90EE90, #98FB98)' : 'linear-gradient(135deg, #FFB6C1, #FFC0CB)'}; color: ${pet.status === 'Available' ? '#2d5016' : '#8b4565'}; border-radius: 15px; font-weight: bold; font-size: 0.85rem;">
                    ${pet.status === 'Available' ? '✅ Available for Adoption' : '❤️ Adopted'}
                </span>
            </div>
        `;
        petsGrid.appendChild(petCard);
    });
}

// ===== SUCCESS STORIES =====
function displaySuccessStories() {
    const container = document.getElementById('success-stories');
    if (!container) return;
    
    container.innerHTML = '';
    
    successStories.forEach(story => {
        const storyCard = document.createElement('div');
        storyCard.className = 'success-story';
        storyCard.innerHTML = `
            <div class="success-story-header">
                <div class="success-story-icon">${story.icon}</div>
                <div class="success-story-title">
                    <h3>${story.pet} ❤️ ${story.family}</h3>
                    <div class="success-story-date">${story.date}</div>
                </div>
            </div>
            <p>${story.story}</p>
        `;
        container.appendChild(storyCard);
    });
}

// ===== DONOR DISPLAYS =====
function displayRecentDonors() {
    const container = document.getElementById('recent-donors');
    if (!container) return;
    
    const donors = JSON.parse(localStorage.getItem('donors') || '[]');
    container.innerHTML = '';
    
    if (donors.length === 0) {
        // Show sample donors
        const sampleDonors = [
            { name: "Sarah M.", amount: 100, message: "For the puppies! 🐶", date: "Dec 28, 2025" },
            { name: "John D.", amount: 50, message: "Keep up the great work!", date: "Dec 27, 2025" },
            { name: "Emily R.", amount: 200, message: "In memory of my beloved cat Fluffy ❤️", date: "Dec 26, 2025" }
        ];
        
        sampleDonors.forEach(donor => {
            const donorItem = createDonorElement(donor);
            container.appendChild(donorItem);
        });
    } else {
        donors.slice(0, 5).forEach(donor => {
            const donorItem = createDonorElement(donor);
            container.appendChild(donorItem);
        });
    }
}

function displayTopDonors() {
    const container = document.getElementById('top-donors');
    if (!container) return;
    
    const donors = JSON.parse(localStorage.getItem('donors') || '[]');
    const sortedDonors = [...donors].sort((a, b) => b.amount - a.amount).slice(0, 5);
    
    container.innerHTML = '';
    
    if (sortedDonors.length === 0) {
        // Show sample top donors
        const sampleTopDonors = [
            { name: "Anonymous", amount: 500 },
            { name: "Pet Lovers Inc.", amount: 250 },
            { name: "Jane Smith", amount: 200 }
        ];
        
        sampleTopDonors.forEach((donor, index) => {
            const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉';
            const item = document.createElement('div');
            item.className = 'top-donor-item';
            item.innerHTML = `${medal} ${donor.name} - $${donor.amount}`;
            container.appendChild(item);
        });
    } else {
        sortedDonors.forEach((donor, index) => {
            const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '⭐';
            const item = document.createElement('div');
            item.className = 'top-donor-item';
            item.innerHTML = `${medal} ${donor.name} - $${donor.amount}`;
            container.appendChild(item);
        });
    }
}

function createDonorElement(donor) {
    const donorItem = document.createElement('div');
    donorItem.className = 'donor-item';
    donorItem.innerHTML = `
        <div>
            <span class="donor-name">${escapeHtml(donor.name)}</span> donated 
            <span class="donor-amount">$${donor.amount}</span>
        </div>
        ${donor.message ? `<div class="donor-message">"${escapeHtml(donor.message)}"</div>` : ''}
    `;
    return donorItem;
}

// ===== VOLUNTEER SUBMISSION =====
function submitVolunteer() {
    showNotification('Thank you for your interest in volunteering! We\'ll be in touch soon! 🌟');
    createConfetti();
}

// ===== CONTACT SUBMISSION =====
function submitContact() {
    showNotification('Message sent! We\'ll get back to you within 24 hours! 💌');
}

// ===== NEWSLETTER =====
function subscribeNewsletter() {
    showNotification('Thanks for subscribing! Check your email for updates! 📧');
}

// ===== UTILITY FUNCTIONS =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff6b9d, #ffa502);
        color: white;
        padding: 1rem 2rem;
        border-radius: 15px;
        box-shadow: 0 4px 15px rgba(255, 107, 157, 0.4);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        font-weight: bold;
        border: 3px solid white;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function createConfetti() {
    const emojis = ['🎉', '❤️', '🐾', '⭐', '💝', '🌟'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: -50px;
                font-size: 2rem;
                pointer-events: none;
                z-index: 9999;
                animation: confettiFall 3s ease-out forwards;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                document.body.removeChild(confetti);
            }, 3000);
        }, i * 100);
    }
}

// ===== THEME SWITCHER =====
function changeTheme(theme) {
    const body = document.body;
    body.classList.remove('theme-pink', 'theme-blue', 'theme-purple');
    
    if (theme !== 'pink') {
        body.classList.add(`theme-${theme}`);
    }
    
    localStorage.setItem('theme', theme);
    showNotification(`Theme changed to ${theme}! ✨`);
}

// Load saved theme
window.addEventListener('load', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && savedTheme !== 'pink') {
        document.body.classList.add(`theme-${savedTheme}`);
    }
});

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== CONSOLE MESSAGE =====
console.log('%c🐾 Welcome to Paws & Hearts Pet Rescue! 🐾', 'color: #ff6b9d; font-size: 20px; font-weight: bold;');
console.log('%cEvery donation saves a life! ❤️', 'color: #ffa502; font-size: 14px;');

// ===== FINAL INITIALIZATION =====
console.log('✅ Site fully loaded and ready!');
showNotification('Welcome to Paws & Hearts! 🐾💖');