// ===== DATOS Y ESTADO DE LA APLICACIÓN =====
let wonders = [];
let isAdmin = false;
let map;
let markers = [];
let currentMapType = 'street';

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    loadWonders();
    initMap();
});

function initApp() {
    // Cargar tema guardado
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.classList.add(savedTheme);
        updateThemeToggle();
    }
    
    // Event listeners para temas
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Event listeners para modales
    setupModalEvents();
    
    // Event listeners para autenticación
    setupAuthEvents();
    
    // Event listeners para administración
    setupAdminEvents();
    
    // Event listeners para formularios
    setupFormEvents();
    
    // Event listeners para redes sociales
    setupSocialEvents();
}

// ===== GESTIÓN DE TEMAS =====
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const theme = document.body.classList.contains('dark-theme') ? 'dark-theme' : '';
    localStorage.setItem('theme', theme);
    updateThemeToggle();
}

function updateThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (document.body.classList.contains('dark-theme')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i> Modo Claro';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i> Modo Oscuro';
    }
}

// ===== GESTIÓN DE MODALES =====
function setupModalEvents() {
    // Modal de bienvenida
    const welcomeModal = document.getElementById('welcomeModal');
    const hasClosedWelcome = localStorage.getItem('welcomeClosed');
    if (!hasClosedWelcome) welcomeModal.style.display = 'flex';
    
    document.getElementById('closeWelcome').addEventListener('click', () => {
        welcomeModal.style.display = 'none';
        localStorage.setItem('welcomeClosed', 'true');
    });
    
    // Navegación desde modal de bienvenida
    document.getElementById('welcomeLoginBtn').addEventListener('click', () => {
        welcomeModal.style.display = 'none';
        document.getElementById('loginModal').style.display = 'flex';
    });
    
    document.getElementById('welcomeRegisterBtn').addEventListener('click', () => {
        welcomeModal.style.display = 'none';
        document.getElementById('registerModal').style.display = 'flex';
    });
    
    document.getElementById('welcomeAdminBtn').addEventListener('click', () => {
        welcomeModal.style.display = 'none';
        document.getElementById('adminLoginModal').style.display = 'flex';
    });
    
    document.getElementById('welcomeSkipBtn').addEventListener('click', () => {
        welcomeModal.style.display = 'none';
        localStorage.setItem('welcomeClosed', 'true');
    });
    
    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Cerrar modales con botones
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
}

// ===== GESTIÓN DE AUTENTICACIÓN =====
function setupAuthEvents() {
    // Botones de autenticación
    document.getElementById('loginBtn').addEventListener('click', () => {
        document.getElementById('loginModal').style.display = 'flex';
    });
    
    document.getElementById('registerBtn').addEventListener('click', () => {
        document.getElementById('registerModal').style.display = 'flex';
    });
    
    document.getElementById('adminAccessBtn').addEventListener('click', () => {
        if (isAdmin) {
            document.getElementById('adminPanel').style.display = 'block';
        } else {
            document.getElementById('adminLoginModal').style.display = 'flex';
        }
    });
}

// ===== GESTIÓN DE ADMINISTRACIÓN =====
function setupAdminEvents() {
    // Login de administrador
    document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        
        if (username === 'admin' && password === 'admin123') {
            isAdmin = true;
            document.getElementById('adminLoginModal').style.display = 'none';
            document.getElementById('adminPanel').style.display = 'block';
            updateAdminTable();
            this.reset();
        } else {
            alert('Usuario o contraseña de administrador incorrectos');
        }
    });
    
    // Cerrar sesión de admin
    document.getElementById('logoutAdminBtn').addEventListener('click', function() {
        isAdmin = false;
        document.getElementById('adminPanel').style.display = 'none';
        alert('Sesión de administrador cerrada');
    });
    
    // Agregar maravilla
    document.getElementById('addWonderBtn').addEventListener('click', function() {
        document.getElementById('wonderFormTitle').textContent = 'Agregar Nueva Maravilla';
        document.getElementById('wonderForm').reset();
        document.getElementById('wonderId').value = '';
        document.getElementById('wonderFormModal').style.display = 'flex';
    });
    
    // Actualizar datos
    document.getElementById('refreshDataBtn').addEventListener('click', function() {
        loadWonders();
        alert('Datos actualizados correctamente');
    });
}

// ===== GESTIÓN DE FORMULARIOS =====
function setupFormEvents() {
    // Login de usuario
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        if (email && password) {
            alert(`Inicio de sesión exitoso para: ${email}`);
            this.reset();
            document.getElementById('loginModal').style.display = 'none';
            updateUserInterface(email);
        } else {
            alert('Por favor, complete todos los campos');
        }
    });
    
    // Registro de usuario
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('newEmail').value;
        const password = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Las contraseñas no coinciden');
            return;
        }
        
        if (password.length < 6) {
            alert('La contraseña debe tener al menos 6 caracteres');
            return;
        }
        
        alert(`Usuario registrado exitosamente: ${name} (${email})`);
        this.reset();
        document.getElementById('registerModal').style.display = 'none';
    });
    
    // Formulario de maravilla
    document.getElementById('wonderForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const wonderData = {
            name: document.getElementById('wonderName').value,
            country: document.getElementById('wonderCountry').value,
            description: document.getElementById('wonderDescription').value,
            image: document.getElementById('wonderImage').value,
            features: document.getElementById('wonderFeatures').value,
            lat: document.getElementById('wonderLat').value,
            lng: document.getElementById('wonderLng').value
        };
        
        const wonderId = document.getElementById('wonderId').value;
        
        if (wonderId) {
            editWonder(wonderId, wonderData);
        } else {
            addWonder(wonderData);
        }
        
        document.getElementById('wonderFormModal').style.display = 'none';
    });
}

// ===== GESTIÓN DE REDES SOCIALES =====
function setupSocialEvents() {
    // Botón de redes sociales
    document.getElementById('creatorSocialBtn').addEventListener('click', function() {
        document.getElementById('socialModal').style.display = 'flex';
    });
}

// ===== GESTIÓN DE MARAVILLAS =====
function loadWonders() {
    const savedWonders = localStorage.getItem('wonders');
    if (savedWonders) {
        wonders = JSON.parse(savedWonders);
    } else {
        // Datos por defecto
        wonders = [
            {
                id: 'chichen-itza',
                name: 'Chichén Itzá',
                country: 'México',
                description: 'Antigua ciudad maya famosa por su pirámide escalonada El Castillo, que sirve como calendario astronómico con 365 escalones, uno por cada día del año.',
                image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                features: ['Civilización Maya', 'Siglo IX d.C.', 'Yucatán'],
                coords: [20.6843, -88.5678]
            },
            {
                id: 'coliseum',
                name: 'El Coliseo',
                country: 'Italia',
                description: 'Anfiteatro flavio de la época del Imperio Romano, con capacidad para 50,000 espectadores. Escenario de luchas de gladiadores y espectáculos públicos.',
                image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                features: ['Imperio Romano', 'Siglo I d.C.', 'Roma'],
                coords: [41.8902, 12.4922]
            },
            {
                id: 'christ-redeemer',
                name: 'Cristo Redentor',
                country: 'Brasil',
                description: 'Estatua de Jesús de Nazaret de 30 metros de altura con los brazos abiertos mostrando a la ciudad de Río de Janeiro. Construida entre 1926 y 1931.',
                image: 'https://images.unsplash.com/photo-1580502304784-8985b7eb7260?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                features: ['Estatua Art Decó', '1931', 'Río de Janeiro'],
                coords: [-22.9519, -43.2105]
            },
            {
                id: 'great-wall',
                name: 'La Gran Muralla',
                country: 'China',
                description: 'Fortificación construida y reconstruida entre el siglo V a.C. y el siglo XVI para proteger la frontera norte del Imperio Chino. Con una longitud de 21,196 km.',
                image: 'https://images.unsplash.com/photo-1587132137056-6e7739c4dccc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                features: ['Varias dinastías', 'Siglo V a.C.', '21,196 km'],
                coords: [40.4319, 116.5704]
            },
            {
                id: 'machu-picchu',
                name: 'Machu Picchu',
                country: 'Perú',
                description: 'Antigua ciudad inca situada en las alturas de las montañas de los Andes a 2,430 metros sobre el nivel del mar. Conocida como "La Ciudad Perdida de los Incas".',
                image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                features: ['Imperio Inca', 'Siglo XV', '2,430 msnm'],
                coords: [-13.1631, -72.5450]
            },
            {
                id: 'petra',
                name: 'Petra',
                country: 'Jordania',
                description: 'Ciudad arqueológica famosa por sus edificios tallados en roca y su sistema de conductos de agua. Conocida como la "Ciudad Rosa" por el color de la piedra.',
                image: 'https://images.unsplash.com/photo-1598970605070-1d4e94b4e5df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                features: ['Nabateos', 'Siglo VII a.C.', 'Desierto'],
                coords: [30.3285, 35.4444]
            },
            {
                id: 'taj-mahal',
                name: 'Taj Mahal',
                country: 'India',
                description: 'Mausoleo construido por el emperador Shah Jahan entre 1632 y 1654 en memoria de su esposa favorita, Mumtaz Mahal. Considerado la joya del arte musulmán en India.',
                image: 'https://images.unsplash.com/photo-1596422846543-75e6b59a2d63?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                features: ['Arquitectura mogol', '1632-1654', 'Mármol blanco'],
                coords: [27.1750, 78.0419]
            }
        ];
        saveWonders();
    }
    
    renderWonders();
    updateAdminTable();
}

function saveWonders() {
    localStorage.setItem('wonders', JSON.stringify(wonders));
}

function renderWonders() {
    const container = document.getElementById('wondersContainer');
    container.innerHTML = '';
    
    wonders.forEach(wonder => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-location', wonder.id);
        
        card.innerHTML = `
            <div class="card-badge">${wonder.country}</div>
            <div class="card-img" style="background-image: url('${wonder.image}');"></div>
            <div class="card-content">
                <h3>${wonder.name}</h3>
                <p>${wonder.description}</p>
                <div class="card-features">
                    ${wonder.features.map(feature => `<span class="feature">${feature}</span>`).join('')}
                </div>
                <a href="#" class="btn">Ver detalles</a>
            </div>
        `;
        
        container.appendChild(card);
        
        // Event listener para centrar en el mapa
        card.addEventListener('click', function() {
            centerOnWonder(wonder.id);
            document.querySelector('.map-section').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    });
}

function addWonder(wonderData) {
    const newWonder = {
        id: 'wonder-' + Date.now(),
        name: wonderData.name,
        country: wonderData.country,
        description: wonderData.description,
        image: wonderData.image,
        features: wonderData.features.split(',').map(f => f.trim()),
        coords: [parseFloat(wonderData.lat), parseFloat(wonderData.lng)]
    };
    
    wonders.push(newWonder);
    saveWonders();
    renderWonders();
    updateAdminTable();
    addMarkerToMap(newWonder);
    
    alert('Maravilla agregada correctamente');
}

function editWonder(id, wonderData) {
    const index = wonders.findIndex(w => w.id === id);
    if (index !== -1) {
        wonders[index] = {
            id: id,
            name: wonderData.name,
            country: wonderData.country,
            description: wonderData.description,
            image: wonderData.image,
            features: wonderData.features.split(',').map(f => f.trim()),
            coords: [parseFloat(wonderData.lat), parseFloat(wonderData.lng)]
        };
        
        saveWonders();
        renderWonders();
        updateAdminTable();
        updateMarkerOnMap(wonders[index]);
        
        alert('Maravilla actualizada correctamente');
    }
}

function deleteWonder(id) {
    if (confirm('¿Estás seguro de que quieres eliminar esta maravilla?')) {
        wonders = wonders.filter(w => w.id !== id);
        saveWonders();
        renderWonders();
        updateAdminTable();
        removeMarkerFromMap(id);
        
        alert('Maravilla eliminada correctamente');
    }
}

function updateAdminTable() {
    if (!isAdmin) return;
    
    const tableBody = document.getElementById('adminWondersTable');
    tableBody.innerHTML = '';
    
    wonders.forEach(wonder => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${wonder.name}</td>
            <td>${wonder.country}</td>
            <td>${wonder.features.map(f => `<span class="admin-badge">${f}</span>`).join(' ')}</td>
            <td class="action-buttons">
                <button class="btn btn-warning edit-wonder" data-id="${wonder.id}">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn btn-danger delete-wonder" data-id="${wonder.id}">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // Event listeners para botones de editar y eliminar
    document.querySelectorAll('.edit-wonder').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            openEditWonderModal(id);
        });
    });
    
    document.querySelectorAll('.delete-wonder').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            deleteWonder(id);
        });
    });
}

function openEditWonderModal(id) {
    const wonder = wonders.find(w => w.id === id);
    if (!wonder) return;
    
    document.getElementById('wonderFormTitle').textContent = 'Editar Maravilla';
    document.getElementById('wonderId').value = wonder.id;
    document.getElementById('wonderName').value = wonder.name;
    document.getElementById('wonderCountry').value = wonder.country;
    document.getElementById('wonderDescription').value = wonder.description;
    document.getElementById('wonderImage').value = wonder.image;
    document.getElementById('wonderFeatures').value = wonder.features.join(', ');
    document.getElementById('wonderLat').value = wonder.coords[0];
    document.getElementById('wonderLng').value = wonder.coords[1];
    
    document.getElementById('wonderFormModal').style.display = 'flex';
}

function updateUserInterface(email) {
    document.querySelector('.auth-buttons').innerHTML = `
        <button class="auth-btn" id="userBtn">
            <i class="fas fa-user"></i> ${email.split('@')[0]}
        </button>
        <button class="auth-btn" id="logoutBtn">
            <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
        </button>
        <button class="auth-btn" id="adminAccessBtn"><i class="fas fa-user-shield"></i> Admin</button>
    `;
    
    // Reagregar event listeners
    document.getElementById('logoutBtn').addEventListener('click', function() {
        document.querySelector('.auth-buttons').innerHTML = `
            <button class="auth-btn" id="loginBtn"><i class="fas fa-sign-in-alt"></i> Iniciar Sesión</button>
            <button class="auth-btn" id="registerBtn"><i class="fas fa-user-plus"></i> Registrarse</button>
            <button class="auth-btn" id="adminAccessBtn"><i class="fas fa-user-shield"></i> Admin</button>
        `;
        setupAuthEvents();
    });
    
    document.getElementById('adminAccessBtn').addEventListener('click', () => {
        if (isAdmin) {
            document.getElementById('adminPanel').style.display = 'block';
        } else {
            document.getElementById('adminLoginModal').style.display = 'flex';
        }
    });
}

// ===== GESTIÓN DEL MAPA =====
function initMap() {
    map = L.map('map').setView([20, 0], 2);
    
    // Capa base
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Agregar marcadores
    wonders.forEach(wonder => {
        addMarkerToMap(wonder);
    });
    
    // Controles del mapa
    document.querySelectorAll('.map-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            
            // Remover clase active
            document.querySelectorAll('.map-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Ejecutar acción
            switch(action) {
                case 'show-all':
                    showAllWonders();
                    break;
                case 'reset-view':
                    map.setView([20, 0], 2);
                    break;
                case 'satellite':
                    changeMapType('satellite');
                    break;
            }
        });
    });
}

function addMarkerToMap(wonder) {
    const marker = L.marker(wonder.coords)
        .addTo(map)
        .bindPopup(`<b>${wonder.name}</b><br>${wonder.country}`)
        .on('click', function() {
            map.setView(wonder.coords, 6);
        });
    
    markers.push({
        id: wonder.id,
        marker: marker,
        coords: wonder.coords
    });
}

function updateMarkerOnMap(wonder) {
    const markerIndex = markers.findIndex(m => m.id === wonder.id);
    if (markerIndex !== -1) {
        map.removeLayer(markers[markerIndex].marker);
        markers.splice(markerIndex, 1);
        addMarkerToMap(wonder);
    }
}

function removeMarkerFromMap(id) {
    const markerIndex = markers.findIndex(m => m.id === id);
    if (markerIndex !== -1) {
        map.removeLayer(markers[markerIndex].marker);
        markers.splice(markerIndex, 1);
    }
}

function changeMapType(type) {
    map.eachLayer(function(layer) {
        if (layer instanceof L.TileLayer) {
            map.removeLayer(layer);
        }
    });
    
    if (type === 'satellite') {
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
        }).addTo(map);
        currentMapType = 'satellite';
    } else {
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
        currentMapType = 'street';
    }
    
    // Reagregar marcadores
    markers.forEach(item => {
        item.marker.addTo(map);
    });
}

function centerOnWonder(wonderId) {
    const wonder = wonders.find(w => w.id === wonderId);
    if (wonder) {
        map.setView(wonder.coords, 6);
        
        // Abrir popup
        markers.forEach(item => {
            if (item.id === wonderId) {
                item.marker.openPopup();
            }
        });
    }
}

function showAllWonders() {
    if (markers.length === 0) return;
    
    const group = new L.featureGroup(markers.map(item => item.marker));
    map.fitBounds(group.getBounds().pad(0.1));
}

// ===== SCROLL SUAVE =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});