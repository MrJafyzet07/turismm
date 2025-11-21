<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Las 7 Maravillas del Mundo Moderno</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css" />
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- ===== MODAL DE BIENVENIDA (APARECE AL CARGAR) ===== -->
    <div class="welcome-modal" id="welcomeModal">
        <div class="welcome-content">
            <span class="welcome-close" id="closeWelcome">&times;</span>
            <div class="welcome-logo">
                <i class="fas fa-globe-americas"></i>
            </div>
            <h2 class="welcome-title">Bienvenido a Maravillas del Mundo</h2>
            <p class="welcome-text">Para acceder a toda la información sobre las 7 Maravillas del Mundo Moderno, por favor inicia sesión o regístrate.</p>
            <div class="welcome-buttons">
                <button class="welcome-btn primary" id="welcomeLoginBtn">
                    <i class="fas fa-sign-in-alt"></i> Iniciar Sesión
                </button>
                <button class="welcome-btn secondary" id="welcomeRegisterBtn">
                    <i class="fas fa-user-plus"></i> Crear Cuenta
                </button>
                <button class="welcome-btn secondary" id="welcomeAdminBtn">
                    <i class="fas fa-user-shield"></i> Acceso Administrador
                </button>
                <button class="welcome-btn secondary" id="welcomeSkipBtn">
                    <i class="fas fa-eye"></i> Explorar Sin Registrarse
                </button>
            </div>
        </div>
    </div>

    <!-- ===== CABECERA CON LOGO Y BOTONES DE ACCIÓN ===== -->
    <header>
        <div class="container header-content">
            <div class="logo">
                <i class="fas fa-globe-americas"></i>
                <div class="logo-text">
                    <h1>Maravillas del Mundo</h1>
                    <p>Descubre los monumentos más impresionantes</p>
                </div>
            </div>
            <div class="header-actions">
                <div class="auth-buttons">
                    <button class="auth-btn" id="loginBtn"><i class="fas fa-sign-in-alt"></i> Iniciar Sesión</button>
                    <button class="auth-btn" id="registerBtn"><i class="fas fa-user-plus"></i> Registrarse</button>
                    <button class="auth-btn" id="adminAccessBtn"><i class="fas fa-user-shield"></i> Admin</button>
                </div>
                <button class="theme-toggle" id="themeToggle">
                    <i class="fas fa-moon"></i> Modo Oscuro
                </button>
            </div>
        </div>
    </header>

    <div class="container">
        <!-- ===== PANEL DE ADMINISTRACIÓN (SOLO VISIBLE PARA ADMINS) ===== -->
        <section class="admin-panel" id="adminPanel">
            <div class="admin-header">
                <h2>Panel de Administración</h2>
                <button class="btn btn-danger" id="logoutAdminBtn">
                    <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                </button>
            </div>
            
            <div class="admin-actions">
                <button class="btn btn-success" id="addWonderBtn">
                    <i class="fas fa-plus"></i> Agregar Nueva Maravilla
                </button>
                <button class="btn btn-warning" id="refreshDataBtn">
                    <i class="fas fa-sync-alt"></i> Actualizar Datos
                </button>
            </div>
            
            <h3>Maravillas Existentes</h3>
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>País</th>
                        <th>Características</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody id="adminWondersTable">
                    <!-- Las maravillas se cargarán aquí dinámicamente -->
                </tbody>
            </table>
        </section>

        <!-- ===== SECCIÓN DE INTRODUCCIÓN ===== -->
        <section class="intro">
            <h2>Introducción a las 7 Maravillas</h2>
            <p>Las Nuevas 7 Maravillas del Mundo Moderno fueron seleccionadas a través de una iniciativa global organizada por la fundación New7Wonders. Esta votación masiva, que involucró a más de 100 millones de personas de todo el mundo, tuvo lugar en 2007 y buscaba actualizar la lista original de las Siete Maravillas del Mundo Antiguo, de las cuales solo una (la Gran Pirámide de Giza) permanece en pie.</p>
            <p>La selección se basó en criterios como valor histórico, importancia arquitectónica y relevancia cultural. Estos monumentos representan la diversidad del patrimonio cultural de la humanidad y son testimonio de la creatividad e ingenio de las civilizaciones que los construyeron.</p>
            <p>El proyecto fue iniciado por el cineasta suizo Bernard Weber en 2000, con el objetivo de crear conciencia sobre la riqueza cultural mundial y fomentar el turismo sostenible hacia estos destinos emblemáticos.</p>
        </section>

        <!-- ===== SECCIÓN DE INFORMACIÓN ADICIONAL ===== -->
        <section class="additional-info">
            <h2>Información Adicional</h2>
            <div class="info-grid">
                <div class="info-item">
                    <i class="fas fa-vote-yea"></i>
                    <h4>Proceso de Selección</h4>
                    <p>Más de 100 millones de votos fueron recolectados a través de internet y mensajes de texto.</p>
                </div>
                <div class="info-item">
                    <i class="fas fa-monument"></i>
                    <h4>Candidatos Iniciales</h4>
                    <p>200 monumentos fueron nominados inicialmente, reduciéndose a 21 finalistas.</p>
                </div>
                <div class="info-item">
                    <i class="fas fa-globe-americas"></i>
                    <h4>Distribución Global</h4>
                    <p>Las maravillas se distribuyen en 4 continentes diferentes.</p>
                </div>
                <div class="info-item">
                    <i class="fas fa-calendar-alt"></i>
                    <h4>Fecha de Anuncio</h4>
                    <p>Los resultados se anunciaron el 7 de julio de 2007 en Lisboa, Portugal.</p>
                </div>
            </div>
        </section>

        <!-- ===== SECCIÓN DE LAS 7 MARAVILLAS ===== -->
        <section>
            <h2>Las 7 Maravillas del Mundo Moderno</h2>
            <div class="cards-container" id="wondersContainer">
                <!-- Las tarjetas de maravillas se cargarán aquí dinámicamente -->
            </div>
        </section>

        <!-- ===== SECCIÓN DE MAPA INTERACTIVO ===== -->
        <section class="map-section">
            <h2>Ubicación de las Maravillas</h2>
            <div class="map-container">
                <div id="map"></div>
                <div class="map-controls">
                    <button class="map-btn active" data-action="show-all">
                        <i class="fas fa-globe-americas"></i> Ver Todas
                    </button>
                    <button class="map-btn" data-action="reset-view">
                        <i class="fas fa-sync-alt"></i> Vista Global
                    </button>
                    <button class="map-btn" data-action="satellite">
                        <i class="fas fa-satellite"></i> Vista Satélite
                    </button>
                </div>
            </div>
        </section>

        <!-- ===== SECCIÓN DE OPCIONES DE VIAJE ===== -->
        <section class="travel-options">
            <h2>Opciones de Viaje</h2>
            <div class="travel-grid">
                <div class="travel-card">
                    <i class="fas fa-plane"></i>
                    <h4>Viajes Express</h4>
                    <p>Visitas rápidas de 3-5 días a una maravilla específica con alojamiento y guía incluidos.</p>
                    <a href="#" class="btn" style="margin-top: 1rem;">Desde $899</a>
                </div>
                <div class="travel-card">
                    <i class="fas fa-globe-americas"></i>
                    <h4>Tours por Continente</h4>
                    <p>Recorridos que incluyen varias maravillas en un mismo continente con itinerarios optimizados.</p>
                    <a href="#" class="btn" style="margin-top: 1rem;">Desde $1,599</a>
                </div>
                <div class="travel-card">
                    <i class="fas fa-crown"></i>
                    <h4>Experiencia Completa</h4>
                    <p>El viaje definitivo: visita las 7 maravillas en un itinerario de 21 días con lujo incluido.</p>
                    <a href="#" class="btn" style="margin-top: 1rem;">Desde $4,999</a>
                </div>
                <div class="travel-card">
                    <i class="fas fa-hiking"></i>
                    <h4>Aventura Personalizada</h4>
                    <p>Diseña tu propio itinerario seleccionando las maravillas que deseas visitar.</p>
                    <a href="#" class="btn" style="margin-top: 1rem;">Consultar</a>
                </div>
            </div>
        </section>

        <!-- ===== SECCIÓN DE RUTAS RECOMENDADAS ===== -->
        <section class="routes">
            <h2>Rutas Recomendadas</h2>
            <div class="route-item">
                <div class="route-icon">
                    <i class="fas fa-route"></i>
                </div>
                <div class="route-content">
                    <h4>Ruta Latinoamericana</h4>
                    <p>Comienza en México visitando Chichén Itzá, luego viaja a Perú para explorar Machu Picchu, y finaliza en Brasil con el Cristo Redentor. Duración recomendada: 12 días.</p>
                </div>
            </div>
            <div class="route-item">
                <div class="route-icon">
                    <i class="fas fa-route"></i>
                </div>
                <div class="route-content">
                    <h4>Ruta Euroasiática</h4>
                    <p>Inicia en Italia con el Coliseo Romano, continúa hacia Jordania para descubrir Petra, luego a India para admirar el Taj Mahal, y finaliza en China con la Gran Muralla. Duración recomendada: 18 días.</p>
                </div>
            </div>
            <div class="route-item">
                <div class="route-icon">
                    <i class="fas fa-route"></i>
                </div>
                <div class="route-content">
                    <h4>Ruta Mundial Express</h4>
                    <p>Un itinerario optimizado que te lleva por las 7 maravillas en 21 días, con vuelos organizados y alojamiento premium en cada destino.</p>
                </div>
            </div>
        </section>
    </div>

    <!-- ===== BOTÓN DE REDES SOCIALES DEL CREADOR ===== -->
    <button class="creator-social-btn" id="creatorSocialBtn">
        <i class="fas fa-share-alt"></i> Redes del Creador
    </button>

    <!-- ===== MODAL DE REDES SOCIALES DEL CREADOR ===== -->
    <div class="social-modal" id="socialModal">
        <div class="social-content">
            <span class="close-btn" id="closeSocialModal">&times;</span>
            <div class="social-header">
                <h2>Redes Sociales del Creador</h2>
                <p>Sígueme en mis redes sociales</p>
            </div>
            <div class="social-grid">
                <div class="social-item">
                    <div class="social-icon" style="color: #E4405F;">
                        <i class="fab fa-instagram"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Instagram</div>
                        <a href="https://instagram.com/te.de.moka" target="_blank" class="social-link">instagram.com/te.de.moka</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #1877F2;">
                        <i class="fab fa-facebook"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Facebook</div>
                        <a href="https://facebook.com/Te.de.Moka" target="_blank" class="social-link">facebook.com/Te.de.Moka</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #000000;">
                        <i class="fab fa-x-twitter"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Twitter (X)</div>
                        <a href="https://x.com/Jafeth52323584" target="_blank" class="social-link">x.com/Jafeth52323584</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #FF4500;">
                        <i class="fab fa-reddit"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Reddit</div>
                        <a href="https://reddit.com/user/No_Pace3580" target="_blank" class="social-link">reddit.com/user/No_Pace3580</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #1DB954;">
                        <i class="fab fa-spotify"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Spotify</div>
                        <a href="https://open.spotify.com/user/31k7zvrzehwtpsrsmn2mefklaizu" target="_blank" class="social-link">open.spotify.com/user/31k7zvrzehwtpsrsmn2mefklaizu</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #000000;">
                        <i class="fab fa-steam"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Steam</div>
                        <a href="https://steamcommunity.com/profiles/76561199342066135" target="_blank" class="social-link">steamcommunity.com/profiles/76561199342066135</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #000000;">
                        <i class="fab fa-tiktok"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">TikTok</div>
                        <a href="https://tiktok.com/@te.de.moka?lang=es-419" target="_blank" class="social-link">tiktok.com/@te.de.moka</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #5865F2;">
                        <i class="fab fa-discord"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Discord</div>
                        <a href="https://discord.gg/Z2xfUmH9tr" target="_blank" class="social-link">discord.gg/Z2xfUmH9tr</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #9146FF;">
                        <i class="fab fa-twitch"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Twitch</div>
                        <a href="https://twitch.tv/cleveland_12" target="_blank" class="social-link">twitch.tv/cleveland_12</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #4078c0;">
                        <i class="fab fa-github"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">GitHub</div>
                        <a href="https://github.com/MrJafyzet07" target="_blank" class="social-link">github.com/MrJafyzet07</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #FF424D;">
                        <i class="fab fa-patreon"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Patreon</div>
                        <a href="https://patreon.com/u83025557?utm_medium=unknown&utm_source=join_link&utm_campaign=creatorshare_creator&utm_content=copyLink" target="_blank" class="social-link">patreon.com/u83025557</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #000000;">
                        <i class="fab fa-roblox"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Roblox</div>
                        <a href="https://roblox.com/es/users/2207590206/profile" target="_blank" class="social-link">roblox.com/es/users/2207590206/profile</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #107C10;">
                        <i class="fab fa-xbox"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">Xbox</div>
                        <a href="https://xbox.com/es-MX/play/user/Mrjafyzet7" target="_blank" class="social-link">xbox.com/es-MX/play/user/Mrjafyzet7</a>
                    </div>
                </div>
                <div class="social-item">
                    <div class="social-icon" style="color: #FF0000;">
                        <i class="fab fa-youtube"></i>
                    </div>
                    <div class="social-info">
                        <div class="social-name">YouTube</div>
                        <a href="https://www.youtube.com/@ZarckDecadence" target="_blank" class="social-link">youtube.com/@ZarckDecadence</a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- ===== MODAL DE INICIO DE SESIÓN ===== -->
    <div class="modal" id="loginModal">
        <div class="modal-content">
            <span class="close-btn" id="closeLogin">&times;</span>
            <h2>Iniciar Sesión</h2>
            <form id="loginForm">
                <div class="form-group">
                    <label for="email">Correo Electrónico</label>
                    <input type="email" id="email" required>
                </div>
                <div class="form-group">
                    <label for="password">Contraseña</label>
                    <input type="password" id="password" required>
                </div>
                <button type="submit" class="btn">Iniciar Sesión</button>
                <p style="margin-top: 1rem; text-align: center;">
                    <a href="#" style="color: var(--secondary);">¿Olvidaste tu contraseña?</a>
                </p>
            </form>
        </div>
    </div>

    <!-- ===== MODAL DE REGISTRO ===== -->
    <div class="modal" id="registerModal">
        <div class="modal-content">
            <span class="close-btn" id="closeRegister">&times;</span>
            <h2>Registrarse</h2>
            <form id="registerForm">
                <div class="form-group">
                    <label for="name">Nombre Completo</label>
                    <input type="text" id="name" required>
                </div>
                <div class="form-group">
                    <label for="newEmail">Correo Electrónico</label>
                    <input type="email" id="newEmail" required>
                </div>
                <div class="form-group">
                    <label for="newPassword">Contraseña</label>
                    <input type="password" id="newPassword" required>
                </div>
                <div class="form-group">
                    <label for="confirmPassword">Confirmar Contraseña</label>
                    <input type="password" id="confirmPassword" required>
                </div>
                <button type="submit" class="btn">Registrarse</button>
            </form>
        </div>
    </div>

    <!-- ===== MODAL DE ADMINISTRADOR ===== -->
    <div class="modal" id="adminLoginModal">
        <div class="modal-content">
            <span class="close-btn" id="closeAdminLogin">&times;</span>
            <h2>Acceso de Administrador</h2>
            <form id="adminLoginForm">
                <div class="form-group">
                    <label for="adminUsername">Usuario</label>
                    <input type="text" id="adminUsername" required>
                </div>
                <div class="form-group">
                    <label for="adminPassword">Contraseña</label>
                    <input type="password" id="adminPassword" required>
                </div>
                <button type="submit" class="btn">Iniciar Sesión</button>
            </form>
        </div>
    </div>

    <!-- ===== MODAL PARA AGREGAR/EDITAR MARAVILLA ===== -->
    <div class="modal" id="wonderFormModal">
        <div class="modal-content">
            <span class="close-btn" id="closeWonderForm">&times;</span>
            <h2 id="wonderFormTitle">Agregar Nueva Maravilla</h2>
            <form id="wonderForm">
                <input type="hidden" id="wonderId">
                <div class="form-group">
                    <label for="wonderName">Nombre</label>
                    <input type="text" id="wonderName" required>
                </div>
                <div class="form-group">
                    <label for="wonderCountry">País</label>
                    <input type="text" id="wonderCountry" required>
                </div>
                <div class="form-group">
                    <label for="wonderDescription">Descripción</label>
                    <textarea id="wonderDescription" rows="4" required></textarea>
                </div>
                <div class="form-group">
                    <label for="wonderImage">URL de la Imagen</label>
                    <input type="url" id="wonderImage" required>
                </div>
                <div class="form-group">
                    <label for="wonderFeatures">Características (separadas por coma)</label>
                    <input type="text" id="wonderFeatures" placeholder="Ej: Civilización Maya, Siglo IX, Yucatán">
                </div>
                <div class="form-group">
                    <label for="wonderLat">Latitud</label>
                    <input type="number" step="any" id="wonderLat" required>
                </div>
                <div class="form-group">
                    <label for="wonderLng">Longitud</label>
                    <input type="number" step="any" id="wonderLng" required>
                </div>
                <button type="submit" class="btn btn-success" id="saveWonderBtn">Guardar Maravilla</button>
            </form>
        </div>
    </div>

    <!-- ===== PIE DE PÁGINA ===== -->
    <footer>
        <div class="container footer-content">
            <div class="social-links">
                <a href="#"><i class="fab fa-facebook"></i></a>
                <a href="#"><i class="fab fa-twitter"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-youtube"></i></a>
            </div>
            <p>© 2025 Maravillas del Mundo Moderno - Todos los derechos reservados</p>
            <p>Alma Alejandra Ramos Hernández</p>
        </div>
    </footer>

    <script src="https://unpkg.com/leaflet@1.7.1/dist/leaflet.js"></script>
    <script src="script.js"></script>
</body>
</html>