// === VARIABLES GLOBALES ===
let scene, camera, renderer, planets = [], moons = [], nebulas = [];
let discoveredPlanets = new Set();
let mouseX = 0, mouseY = 0;
let particles = [];

// === DATOS DE LOS PLANETAS ===
// ¡PERSONALIZA AQUÍ TUS MENSAJES!
const planetData = [
    {
        name: "Planeta del Primer Encuentro",
        color: 0xff6b9d,
        message: "Desde el momento en que te conocí, supe que mi vida cambiaría para siempre. Eres la razón por la que creo en el destino.",
        size: 1.2,
        distance: 6,
        hasRings: true,
        hasMoon: true
    },
    {
        name: "Planeta de las Sonrisas",
        color: 0xffd93d,
        message: "Tu sonrisa ilumina mi universo más que todas las estrellas juntas. Cada vez que sonríes, mi corazón late más fuerte.",
        size: 1,
        distance: 10,
        hasAtmosphere: true
    },
    {
        name: "Planeta de los Sueños",
        color: 0x6c5ce7,
        message: "Juntos hemos construido sueños increíbles. Cada meta que alcanzamos juntos hace que nuestro amor sea más fuerte.",
        size: 1.3,
        distance: 14,
        hasRings: true
    },
    {
        name: "Planeta de las Aventuras",
        color: 0x00b894,
        message: "Cada aventura contigo es un nuevo capítulo en nuestra historia. Gracias por llenar mi vida de emoción y alegría.",
        size: 0.9,
        distance: 18,
        hasMoon: true
    },
    {
        name: "Planeta de la Risa",
        color: 0xff7675,
        message: "Tus carcajadas son la melodía más hermosa de mi universo. Contigo, cada día es una celebración.",
        size: 1.1,
        distance: 22,
        hasAtmosphere: true
    },
    {
        name: "Planeta de los Recuerdos",
        color: 0xfd79a8,
        message: "Cada momento a tu lado es un tesoro que guardo en mi corazón. Nuestros recuerdos son las estrellas de mi cielo.",
        size: 1.0,
        distance: 26,
        hasRings: true,
        hasMoon: true
    },
    {
        name: "Planeta del Futuro",
        color: 0x00d2ff,
        message: "Imagino un futuro lleno de aventuras contigo. Quiero crear millones de recuerdos más a tu lado y construir nuestro propio universo.",
        size: 1.2,
        distance: 30,
        hasAtmosphere: true
    },
    {
        name: "Planeta de la Eternidad",
        color: 0xa29bfe,
        message: "Si pudiera detener el tiempo, sería en cada momento que paso contigo. Eres mi eternidad.",
        size: 0.95,
        distance: 34,
        hasMoon: true
    },
    {
        name: "Planeta del Amor Infinito",
        color: 0xff0080,
        message: "En el centro de todo está este planeta: mi amor por ti. Es infinito, incondicional y eterno. Eres mi todo. Te amo más de lo que las palabras pueden expresar. 💕",
        size: 2,
        distance: 0,
        center: true,
        hasRings: true,
        hasAtmosphere: true
    }
];

// === INICIALIZACIÓN DE LA ESCENA 3D ===
function init() {
    // Crear escena
    scene = new THREE.Scene();
    
    // Crear cámara
    camera = new THREE.PerspectiveCamera(
        75, 
        window.innerWidth / window.innerHeight, 
        0.1, 
        2000
    );
    camera.position.set(0, 15, 35);

    // Crear renderizador
    renderer = new THREE.WebGLRenderer({ 
        canvas: document.getElementById('canvas'), 
        antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Crear elementos del universo
    createStarField();
    createDistantGalaxies();
    createNebulas();
    createPlanets();
    createComets();
    
    // Configurar iluminación
    setupLighting();
    
    // Configurar eventos
    setupEventListeners();
    
    // Actualizar contador
    document.getElementById('total').textContent = planetData.length;
    
    // Iniciar animación
    animate();
}

// === CREAR CAMPO DE ESTRELLAS MEJORADO ===
function createStarField() {
    const starGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    const starColors = [];
    
    // Crear 10,000 estrellas con colores variados
    for (let i = 0; i < 10000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starVertices.push(x, y, z);
        
        // Color de estrella realista (blanco, azul, amarillo)
        const color = new THREE.Color();
        color.setHSL(Math.random() * 0.2 + 0.5, 0.3, Math.random() * 0.5 + 0.5);
        starColors.push(color.r, color.g, color.b);
    }
    
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    starGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 3));
    
    const starMaterial = new THREE.PointsMaterial({ 
        size: 0.7,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });
    
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
}

// === CREAR GALAXIAS DISTANTES ===
function createDistantGalaxies() {
    for (let i = 0; i < 5; i++) {
        const galaxyGeometry = new THREE.BufferGeometry();
        const galaxyVertices = [];
        const galaxyColors = [];
        
        // Crear forma espiral de galaxia
        for (let j = 0; j < 1000; j++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 50 + 100;
            const x = Math.cos(angle) * radius + (Math.random() - 0.5) * 400;
            const y = (Math.random() - 0.5) * 20;
            const z = Math.sin(angle) * radius + (Math.random() - 0.5) * 400;
            
            galaxyVertices.push(x, y, z);
            
            // Colores azules y morados para galaxias
            const color = new THREE.Color();
            color.setHSL(0.6 + Math.random() * 0.2, 0.8, 0.6);
            galaxyColors.push(color.r, color.g, color.b);
        }
        
        galaxyGeometry.setAttribute('position', new THREE.Float32BufferAttribute(galaxyVertices, 3));
        galaxyGeometry.setAttribute('color', new THREE.Float32BufferAttribute(galaxyColors, 3));
        
        const galaxyMaterial = new THREE.PointsMaterial({ 
            size: 0.5,
            vertexColors: true,
            transparent: true,
            opacity: 0.4
        });
        
        const galaxy = new THREE.Points(galaxyGeometry, galaxyMaterial);
        galaxy.position.set(
            (Math.random() - 0.5) * 800,
            (Math.random() - 0.5) * 400,
            -500 - Math.random() * 500
        );
        scene.add(galaxy);
    }
}

// === CREAR NEBULOSAS ===
function createNebulas() {
    const nebulaColors = [0xff6b9d, 0x6c5ce7, 0x00d2ff, 0xffd93d];
    
    for (let i = 0; i < 4; i++) {
        const nebulaGeometry = new THREE.SphereGeometry(40, 32, 32);
        const nebulaMaterial = new THREE.MeshBasicMaterial({
            color: nebulaColors[i],
            transparent: true,
            opacity: 0.05,
            side: THREE.BackSide
        });
        
        const nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial);
        nebula.position.set(
            (Math.random() - 0.5) * 200,
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 200
        );
        
        nebulas.push(nebula);
        scene.add(nebula);
    }
}

// === CREAR PLANETAS MEJORADOS ===
function createPlanets() {
    planetData.forEach((data, index) => {
        // Geometría del planeta (más detallada)
        const geometry = new THREE.SphereGeometry(data.size, 64, 64);
        
        // Material del planeta
        const material = new THREE.MeshPhongMaterial({ 
            color: data.color,
            emissive: data.color,
            emissiveIntensity: 0.4,
            shininess: 100,
            specular: 0x444444
        });
        
        // Crear mesh del planeta
        const planet = new THREE.Mesh(geometry, material);
        
        // Posicionar planeta
        if (data.center) {
            planet.position.set(0, 0, 0);
        } else {
            const angle = (index / (planetData.length - 1)) * Math.PI * 2;
            planet.position.x = Math.cos(angle) * data.distance;
            planet.position.z = Math.sin(angle) * data.distance;
        }

        // Guardar datos del planeta
        planet.userData = data;
        planets.push(planet);
        scene.add(planet);

        // Añadir efecto de brillo
        const glowGeometry = new THREE.SphereGeometry(data.size * 1.15, 32, 32);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: data.color,
            transparent: true,
            opacity: 0.3,
            side: THREE.BackSide
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        planet.add(glow);

        // Añadir atmósfera si el planeta la tiene
        if (data.hasAtmosphere) {
            const atmGeometry = new THREE.SphereGeometry(data.size * 1.3, 32, 32);
            const atmMaterial = new THREE.MeshBasicMaterial({
                color: data.color,
                transparent: true,
                opacity: 0.1,
                side: THREE.BackSide
            });
            const atmosphere = new THREE.Mesh(atmGeometry, atmMaterial);
            planet.add(atmosphere);
        }

        // Añadir anillos si el planeta los tiene
        if (data.hasRings) {
            const ringGeometry = new THREE.RingGeometry(data.size * 1.5, data.size * 2, 64);
            const ringMaterial = new THREE.MeshBasicMaterial({
                color: data.color,
                transparent: true,
                opacity: 0.6,
                side: THREE.DoubleSide
            });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.rotation.x = Math.PI / 2 + 0.3;
            planet.add(ring);
        }

        // Añadir luna si el planeta la tiene
        if (data.hasMoon) {
            const moonGeometry = new THREE.SphereGeometry(data.size * 0.3, 32, 32);
            const moonMaterial = new THREE.MeshPhongMaterial({
                color: 0xcccccc,
                emissive: 0x666666,
                emissiveIntensity: 0.2
            });
            const moon = new THREE.Mesh(moonGeometry, moonMaterial);
            moon.position.set(data.size * 2.5, 0, 0);
            planet.add(moon);
            moons.push({ moon, planet, distance: data.size * 2.5 });
        }
    });
}

// === CREAR COMETAS ===
function createComets() {
    for (let i = 0; i < 3; i++) {
        // Cabeza del cometa
        const cometGeometry = new THREE.SphereGeometry(0.2, 16, 16);
        const cometMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            emissive: 0xffffff,
            emissiveIntensity: 1
        });
        const comet = new THREE.Mesh(cometGeometry, cometMaterial);
        
        // Cola del cometa
        const tailGeometry = new THREE.ConeGeometry(0.1, 3, 8);
        const tailMaterial = new THREE.MeshBasicMaterial({
            color: 0x4488ff,
            transparent: true,
            opacity: 0.5
        });
        const tail = new THREE.Mesh(tailGeometry, tailMaterial);
        tail.rotation.x = Math.PI / 2;
        tail.position.z = -1.5;
        comet.add(tail);
        
        // Propiedades de órbita del cometa
        comet.userData = {
            speed: 0.01 + Math.random() * 0.02,
            distance: 40 + Math.random() * 20,
            angle: Math.random() * Math.PI * 2,
            yOffset: (Math.random() - 0.5) * 30
        };
        
        particles.push(comet);
        scene.add(comet);
    }
}

// === CONFIGURAR ILUMINACIÓN ===
function setupLighting() {
    // Luz ambiental
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    // Luz solar central (desde el planeta del centro)
    const sunLight = new THREE.PointLight(0xffffff, 1.5, 200);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // Luz de relleno
    const fillLight = new THREE.DirectionalLight(0x8888ff, 0.3);
    fillLight.position.set(-50, 20, -50);
    scene.add(fillLight);
}

// === CONFIGURAR EVENTOS ===
function setupEventListeners() {
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    // Click en planetas
    window.addEventListener('click', (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(planets);

        if (intersects.length > 0) {
            showPlanetInfo(intersects[0].object.userData);
        }
    });

    // Movimiento del mouse para la cámara
    window.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    // Redimensionar ventana
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// === ANIMACIÓN PRINCIPAL ===
function animate() {
    requestAnimationFrame(animate);

    const time = Date.now() * 0.0001;

    // Rotar y orbitar planetas
    planets.forEach((planet, index) => {
        // Rotación del planeta sobre su eje
        planet.rotation.y += 0.005;
        
        // Órbita alrededor del centro (excepto el planeta central)
        if (!planet.userData.center) {
            const angle = time * 0.5 + (index * Math.PI * 2 / (planets.length - 1));
            planet.position.x = Math.cos(angle) * planet.userData.distance;
            planet.position.z = Math.sin(angle) * planet.userData.distance;
            // Movimiento vertical sutil
            planet.position.y = Math.sin(time + index) * 0.5;
        }
    });

    // Animar lunas orbitando sus planetas
    moons.forEach(({ moon, planet, distance }) => {
        const angle = time * 2;
        moon.position.x = Math.cos(angle) * distance;
        moon.position.z = Math.sin(angle) * distance;
        moon.rotation.y += 0.01;
    });

    // Rotar nebulosas lentamente
    nebulas.forEach((nebula, i) => {
        nebula.rotation.y += 0.0001 * (i + 1);
        nebula.rotation.x += 0.0002 * (i + 1);
    });

    // Mover cometas en órbitas
    particles.forEach(comet => {
        comet.userData.angle += comet.userData.speed;
        comet.position.x = Math.cos(comet.userData.angle) * comet.userData.distance;
        comet.position.z = Math.sin(comet.userData.angle) * comet.userData.distance;
        comet.position.y = comet.userData.yOffset;
        // Hacer que el cometa mire en dirección de su movimiento
        comet.lookAt(comet.position.x * 2, comet.position.y, comet.position.z * 2);
    });

    // Movimiento suave de cámara con el mouse
    camera.position.x += (mouseX * 5 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 5 + 15 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

// === MOSTRAR INFORMACIÓN DEL PLANETA ===
function showPlanetInfo(data) {
    const infoDiv = document.getElementById('planetInfo');
    infoDiv.innerHTML = `
        <h2>${data.name}</h2>
        <p>${data.message}</p>
    `;
    infoDiv.classList.add('show');

    // Agregar al contador de planetas descubiertos
    if (!discoveredPlanets.has(data.name)) {
        discoveredPlanets.add(data.name);
        document.getElementById('count').textContent = discoveredPlanets.size;
    }

    // Ocultar después de 8 segundos
    setTimeout(() => {
        infoDiv.classList.remove('show');
    }, 8000);
}

// === INICIAR EXPERIENCIA ===
function startExperience() {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('instructions').classList.remove('hidden');
    document.getElementById('planetCounter').classList.remove('hidden');
    init();
}
