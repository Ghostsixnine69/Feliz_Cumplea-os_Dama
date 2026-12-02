 // Reasons database
 const reasons = [
    { 
        text: "¡Feliz cumpleaños, amiga! Aunque los estudios nos tengan atrapadas en nuestras propias rutinas y llevemos mucho sin vernos, nuestro lazo sigue exactamente igual. Coincidir contigo y todo lo que vivimos, sobre todo cuando las cosas se ponían difíciles, dejó una huella gigante en mí. Te quiero un montón y nos debemos ese café urgente. 💖", 
        emoji: "🌟",
        gif: "gif1.gif"
    },
    { 
        text: "¡Feliz cumple, mi mejor amiga! Hoy pensaba en lo rápido que pasa el tiempo entre libros y responsabilidades, pero también en lo afortunada que fui de tenerte tan cerca. Fuiste un apoyo clave en momentos duros y una de las mejores etapas de mi vida. A la distancia, te abrazo fuerte y te deseo un año lleno de cosas bonitas. 🌸 ", 
        emoji: "💗",
        gif: "gif2.gif"
    },
    { 
        text: "¡Feliz cumpleaños, mejor amiga! De verdad que la vida de estudiante nos tiene secuestradas y hace demasiado que no nos ponemos al día, pero jamás me olvido de ti. Coincidir contigo en el cole fue de lo mejor que me pasó; entre risas, dramas y momentos complicados dejaste una huella gigante en mí. ¡Te mando un abrazo enorme, celebra a lo grande! ✨ ", 
        emoji: "💕",
        gif: "gif1.gif"
    },
    { 
        text: "¡Feliz cumple, mi mejor amiga! Aunque los estudios nos tengan a mil y llevemos un siglo sin vernos, para mí sigues siendo la misma de siempre. No sabes cuánto extraño nuestras locuras en el colegio y todo lo que vivimos juntas; esa etapa contigo me marcó un montón, sobre todo cuando me aguantaste y apoyaste en mis peores días. ¡Te quiero muchísimo, pásala increíble hoy!🥳 ", 
        emoji: "🌟",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    
    card.appendChild(text);
    card.appendChild(gifOverlay);
    
    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        
        // Update counter
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
        
        currentReasonIndex++;

        // Check if we should transform the button
        if (currentReasonIndex === reasons.length) {
            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Entra a la historia de nuestra vida 💫";
                    shuffleButton.classList.add('story-mode');
                    shuffleButton.addEventListener('click', () => {
                        gsap.to('body', {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                window.location.href = 'last.html'; // Replace with the actual URL of the next page
                            }
                        });
                    });
                }
            });
        }

        // Create floating elements
        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    } else {
        // Handle navigation to new page or section
        window.location.href = "#storylane";
        // Or trigger your next page functionality
    }
}

// Initialize button click
shuffleButton.addEventListener('click', () => {
    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    displayNewReason();
});

// Floating elements function (same as before)
function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Custom cursor (same as before)
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);