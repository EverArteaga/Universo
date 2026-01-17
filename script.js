// === VARIABLES GLOBALES ===
let scene, camera, renderer, planets = [];
let currentPlanet = null;
let mouseX = 0, mouseY = 0;

// === DATOS DE LOS PLANETAS ===
// ¡PERSONALIZA AQUÍ TUS MENSAJES!
const planetData = [
    {
        name: "Planeta del Primer Encuentro",
        color: 0xff6b9d,
        message: "Desde el momento en que te conocí, supe que mi vida cambiaría para siempre. Eres la razón por la que creo en el destino.",
        size: 1.2,
        distance: 5
    },
    {
        name: "Planeta de las Sonrisas",
        color: 0xffd93d,
        message: "Tu sonrisa ilumina mi universo más que todas las estrellas juntas. Cada vez que sonríes, mi corazón late más fuerte.",
        size: 1,
        distance: 8
    },
    {
        name: "Planeta de los Sueños",
        color: 0x6c5ce7,
        message: "Juntos hemos construido sueños increíbles. Cada meta que alcanzamos juntos hace que nuestro amor sea más fuerte.",
        size: 1.3,
        distance: 11
    },
    {
        name: "Planeta del Futuro",
        color: 0x00d2ff,
        message: "Imagino un futuro lleno de aventuras contigo. Quiero crear millones de recuerdos más a tu lado y construir nuestro propio universo.",
        size: 1.1,
        distance: 14
    },
    {
        name: "Planeta del Amor Infinito",
        color: 0xff0080,
        message: "En el centro de todo está este planeta: mi amor por ti. Es infinito, incondicional y eterno. Eres mi todo. Te amo más de lo que las palabras pueden expresar. 💕",
        size: 1.5,
        distance: 0,
        center: true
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
        1000
    );
    camera.position.z = 20;

    // Crear renderizador
    renderer = new THREE.WebGLRenderer({ 
        canvas: document.getElementById('canvas'), 
        antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Crear campo de estrellas
    createStarField();
    
    // Crear planetas
    createPlanets();
    
    // Configurar iluminación
    setupLighting();
    
    // Configurar eventos
    setupEventListeners();
    
    // Iniciar animación
    animate();
}

// === CREAR CAMPO DE ESTRELLAS ===
function createStarField() {
    const starGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    
    for (let i = 0; i < 3000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starVertices.push(x, y, z);
    }
    
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const starMaterial = new THREE.PointsMaterial({ 
        color: 0xffffff, 
        size: 0.5 
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
}

// === CREAR PLANETAS ===
function createPlanets() {
    planetData.forEach((data, index) => {
        // Geometría del planeta
        const geometry = new THREE.SphereGeometry(data.size, 32, 32);
        
        // Material del planeta
        const material = new THREE.MeshPhongMaterial({ 
            color: data.color,
            emissive: data.color,
            emissiveIntensity: 0.3,
            shininess: 100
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
        const glowGeometry = new THREE.SphereGeometry(data.size * 1.2, 32, 32);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: data.color,
            transparent: true,
            opacity: 0.2
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        planet.add(glow);
    });
}

// === CONFIGURAR ILUMINACIÓN ===
function setupLighting() {
    // Luz ambiental
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Luz puntual
    const pointLight = new THREE.PointLight(0xffffff, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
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

    // Movimiento del mouse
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

    // Rotar y orbitar planetas
    planets.forEach((planet, index) => {
        planet.rotation.y += 0.01;
        
        if (!planet.userData.center) {
            const time = Date.now() * 0.0001;
            const angle = time + (index * Math.PI * 2 / (planets.length - 1));
            planet.position.x = Math.cos(angle) * planet.userData.distance;
            planet.position.z = Math.sin(angle) * planet.userData.distance;
        }
    });

    // Movimiento suave de cámara con el mouse
    camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 2 - camera.position.y) * 0.05;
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

    // Ocultar después de 8 segundos
    setTimeout(() => {
        infoDiv.classList.remove('show');
    }, 8000);
}

// === INICIAR EXPERIENCIA ===
function startExperience() {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('instructions').classList.remove('hidden');
    init();
}