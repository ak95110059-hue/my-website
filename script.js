// Data Storage
let services = [
    {name:"आधार कार्ड", desc:"नया आधार कार्ड या अपडेट", price:150, image:"https://images.unsplash.com/photo-1580582932707-520aed937b7f?w=400&h=300&fit=crop"},
    {name:"PAN कार्ड", desc:"PAN कार्ड बनवाएं", price:200, image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop"},
    {name:"Passport", desc:"नया पासपोर्ट/रिन्यूअल", price:2500, image:"https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=300&fit=crop"}
];

// Load everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadServices();
    loadSettings();
    setupEventListeners();
});

function setupEventListeners() {
    // Navbar
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if(hamburger && navMenu) {
        hamburger.onclick = () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        };
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            target?.scrollIntoView({behavior: 'smooth'});
        };
    });

    // Image preview
    document.getElementById('serviceImage').onchange = previewImage;
}

// Settings Functions
function openSettings() {
    document.getElementById('settingsModal').style.display = 'block';
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

// Load Settings from localStorage
function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('shopSettings')) || {};
    
    const shopName = settings.shopName || 'मेरा डॉक्यूमेंट शॉप';
    const phone = settings.phone || '+91 98765 43210';
    const address = settings.address || 'आपका शहर, राज्य - 123456';
    
    // Update page
    document.getElementById('shopName').textContent = shopName;
    document.getElementById('logoName').innerHTML = `<i class="fas fa-file-alt"></i> ${shopName}`;
    document.title = shopName;
    document.getElementById('phoneNumber').textContent = phone;
    document.getElementById('shopAddress').textContent = address;
    
    // Fill settings form
    document.getElementById('shopNameInput').value = shopName;
    document.getElementById('phoneInput').value = phone;
    document.getElementById('addressInput').value = address;
}

// Save Settings
document.getElementById('settingsForm').onsubmit = function(e) {
    e.preventDefault();
    
    const settings = {
        shopName: document.getElementById('shopNameInput').value,
        phone: document.getElementById('phoneInput').value,
        address: document.getElementById('addressInput').value
    };
    
    localStorage.setItem('shopSettings', JSON.stringify(settings));
    loadSettings();
    closeSettings();
    alert('✅ सेटिंग्स सेव हो गई!');
};

// Service Functions
function loadServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = '';
    
    services.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <img src="${service.image}" class="service-image" 
                 onerror="this.src='https://via.placeholder.com/350x200/667eea/fff?text=${service.name}'">
            <h3>${service.name}</h3>
            <p>${service.desc}</p>
            <div class="service-price">₹${service.price}</div>
            <div>
                <button class="btn btn-primary" onclick="editService(${index})">
                    <i class="fas fa-edit"></i> एडिट
                </button>
                <button class="btn" onclick="deleteService(${index})" style="background:#dc3545">
                    <i class="fas fa-trash"></i> डिलीट
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openAddServiceModal() {
    document.getElementById('addServiceModal').style.display = 'block';
    document.getElementById('serviceForm').reset();
    document.getElementById('imagePreview').innerHTML = '';
}

function closeAddServiceModal() {
    document.getElementById('addServiceModal').style.display = 'none';
}

function previewImage(e) {
    const file = e.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('imagePreview').innerHTML = 
                `<img src="${e.target.result}" style="width:100px;height:100px;object-fit:cover;border-radius:10px;">`;
        };
        reader.readAsDataURL(file);
    }
}

// Add New Service
document.getElementById('serviceForm').onsubmit = function(e) {
    e.preventDefault();
    
    const newService = {
        name: document.getElementById('serviceName').value,
        desc: document.getElementById('serviceDesc').value,
        price: parseInt(document.getElementById('servicePrice').value),
        image: document.getElementById('serviceImage').files[0] ? 
               URL.createObjectURL(document.getElementById('serviceImage').files[0]) : 
               'https://via.placeholder.com/350x200/667eea/fff?text=Service'
    };
    
    services.unshift(newService);
    loadServices();
    closeAddServiceModal();
    alert('✅ सर्विस जोड़ दी गई!');
};

function editService(index) {
    const service = services[index];
    document.getElementById('serviceName').value = service.name;
    document.getElementById('serviceDesc').value = service.desc;
    document.getElementById('servicePrice').value = service.price;
    openAddServiceModal();
    
    // Override submit for edit
    const form = document.getElementById('serviceForm');
    const originalSubmit = form.onsubmit;
    form.onsubmit = function(e) {
        e.preventDefault();
        services[index] = {
            name: document.getElementById('serviceName').value,
            desc: document.getElementById('serviceDesc').value,
            price: parseInt(document.getElementById('servicePrice').value),
            image: document.getElementById('serviceImage').files[0] ? 
                   URL.createObjectURL(document.getElementById('serviceImage').files[0]) : service.image
        };
        loadServices();
        closeAddServiceModal();
        form.onsubmit = originalSubmit;
        alert('✅ सर्विस अपडेट हो गई!');
    };
}

function deleteService(index) {
    if(confirm('क्या आप सर्विस डिलीट करना चाहते हैं?')) {
        services.splice(index, 1);
        loadServices();
        alert('🗑️ सर्विस डिलीट हो गई!');
    }
}

// Close modals on outside click
window.onclick = function(e) {
    if(e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
};