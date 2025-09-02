function criarSiteCupido() {
    document.head.innerHTML = '';
    document.body.innerHTML = '';
    
    const meta1 = document.createElement('meta');
    meta1.charset = 'UTF-8';
    document.head.appendChild(meta1);
    
    const meta2 = document.createElement('meta');
    meta2.name = 'viewport';
    meta2.content = 'width=device-width, initial-scale=1.0';
    document.head.appendChild(meta2);
    
    document.title = 'Cupido do Amor - Te Amo';
    
    const style = document.createElement('style');
    style.textContent = `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            background: linear-gradient(135deg, #8B5CF6, #A855F7, #9333EA);
            min-height: 100vh;
            overflow: hidden;
            font-family: 'Arial', sans-serif;
        }

        .container {
            position: relative;
            width: 100vw;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .cupid {
            position: absolute;
            top: 20%;
            left: 20%;
            z-index: 10;
            animation: float 3s ease-in-out infinite;
        }

        .cupid-svg {
            width: 120px;
            height: 120px;
            filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.5));
        }

        @keyframes float {
            0%, 100% {
                transform: translateY(0px) rotate(-5deg);
            }
            50% {
                transform: translateY(-20px) rotate(5deg);
            }
        }

        .heart-container {
            position: absolute;
            width: 100%;
            height: 100%;
            pointer-events: none;
        }

        .arrow {
            position: absolute;
            width: 4px;
            height: 30px;
            background: linear-gradient(to bottom, #FFD700, #FFA500);
            border-radius: 2px;
            transform-origin: center bottom;
            opacity: 0;
            animation: shootArrow 2s ease-out forwards;
            box-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
        }

        .arrow::before {
            content: '';
            position: absolute;
            top: -8px;
            left: -4px;
            width: 0;
            height: 0;
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-bottom: 12px solid #FFD700;
        }

        .arrow::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: -3px;
            width: 0;
            height: 0;
            border-left: 5px solid transparent;
            border-right: 5px solid transparent;
            border-top: 8px solid #8B4513;
        }

        @keyframes shootArrow {
            0% {
                opacity: 1;
                transform: scale(0.5);
            }
            50% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                opacity: 0.8;
                transform: scale(1);
            }
        }

        .heart-shape {
            position: absolute;
            width: 20px;
            height: 20px;
            background: #FF1493;
            transform: rotate(45deg);
            opacity: 0;
            animation: formHeart 3s ease-in-out forwards;
            box-shadow: 0 0 15px rgba(255, 20, 147, 0.8);
        }

        .heart-shape::before,
        .heart-shape::after {
            content: '';
            position: absolute;
            width: 20px;
            height: 20px;
            background: #FF1493;
            border-radius: 50%;
        }

        .heart-shape::before {
            top: -10px;
            left: 0;
        }

        .heart-shape::after {
            top: 0;
            left: -10px;
        }

        @keyframes formHeart {
            0% {
                opacity: 0;
                transform: rotate(45deg) scale(0);
            }
            50% {
                opacity: 1;
                transform: rotate(45deg) scale(1.2);
            }
            100% {
                opacity: 1;
                transform: rotate(45deg) scale(1);
            }
        }

        .message {
            position: absolute;
            bottom: 20%;
            left: 50%;
            transform: translateX(-50%);
            text-align: center;
            z-index: 15;
            opacity: 0;
            animation: fadeInMessage 4s ease-in-out 2s forwards;
        }

        .message h1 {
            font-size: 4rem;
            color: #FFD700;
            text-shadow: 
                0 0 10px rgba(255, 215, 0, 0.8),
                0 0 20px rgba(255, 215, 0, 0.6),
                0 0 30px rgba(255, 215, 0, 0.4),
                2px 2px 4px rgba(0, 0, 0, 0.5);
            font-weight: bold;
            letter-spacing: 0.1em;
            animation: pulse 2s ease-in-out infinite;
        }

        @keyframes fadeInMessage {
            0% {
                opacity: 0;
                transform: translateX(-50%) translateY(50px);
            }
            100% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }

        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
                text-shadow: 
                    0 0 10px rgba(255, 215, 0, 0.8),
                    0 0 20px rgba(255, 215, 0, 0.6),
                    0 0 30px rgba(255, 215, 0, 0.4),
                    2px 2px 4px rgba(0, 0, 0, 0.5);
            }
            50% {
                transform: scale(1.05);
                text-shadow: 
                    0 0 15px rgba(255, 215, 0, 1),
                    0 0 25px rgba(255, 215, 0, 0.8),
                    0 0 35px rgba(255, 215, 0, 0.6),
                    2px 2px 4px rgba(0, 0, 0, 0.5);
            }
        }

        .love-particle {
            position: absolute;
            width: 8px;
            height: 8px;
            background: #FFB6C1;
            border-radius: 50%;
            opacity: 0;
            animation: floatParticle 4s ease-out infinite;
            pointer-events: none;
        }

        @keyframes floatParticle {
            0% {
                opacity: 1;
                transform: translateY(0) scale(0);
            }
            50% {
                opacity: 0.8;
                transform: translateY(-100px) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-200px) scale(0);
            }
        }

        @media (max-width: 768px) {
            .cupid-svg {
                width: 80px;
                height: 80px;
            }
            
            .message h1 {
                font-size: 2.5rem;
            }
            
            .heart-shape {
                width: 15px;
                height: 15px;
            }
            
            .heart-shape::before,
            .heart-shape::after {
                width: 15px;
                height: 15px;
            }
            
            .heart-shape::before {
                top: -7.5px;
            }
            
            .heart-shape::after {
                left: -7.5px;
            }
        }
    `;
    document.head.appendChild(style);
    
    const container = document.createElement('div');
    container.className = 'container';
    
    const cupidDiv = document.createElement('div');
    cupidDiv.className = 'cupid';
    cupidDiv.id = 'cupid';
    
    const cupidSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    cupidSvg.setAttribute('class', 'cupid-svg');
    cupidSvg.setAttribute('viewBox', '0 0 100 100');
    cupidSvg.innerHTML = `
        <defs>
            <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#FFDBAC;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#F4C2A1;stop-opacity:1" />
            </linearGradient>
            <linearGradient id="wingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#FFE4E1;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#FFC0CB;stop-opacity:1" />
            </linearGradient>
        </defs>
        
        <ellipse cx="25" cy="35" rx="15" ry="20" fill="url(#wingGradient)" opacity="0.8"/>
        <ellipse cx="75" cy="35" rx="15" ry="20" fill="url(#wingGradient)" opacity="0.8"/>
        
        <ellipse cx="50" cy="60" rx="12" ry="18" fill="url(#skinGradient)"/>
        
        <circle cx="50" cy="35" r="15" fill="url(#skinGradient)"/>
        
        <path d="M 35 25 Q 50 15 65 25 Q 60 20 50 20 Q 40 20 35 25" fill="#FFD700"/>
        
        <circle cx="45" cy="32" r="2" fill="#000"/>
        <circle cx="55" cy="32" r="2" fill="#000"/>
        <circle cx="46" cy="31" r="0.5" fill="#FFF"/>
        <circle cx="56" cy="31" r="0.5" fill="#FFF"/>
        
        <path d="M 47 38 Q 50 40 53 38" stroke="#FF69B4" stroke-width="1" fill="none"/>
        
        <path d="M 30 45 Q 35 40 40 45" stroke="#8B4513" stroke-width="2" fill="none"/>
        <line x1="30" y1="45" x2="40" y2="45" stroke="#8B4513" stroke-width="1"/>
        
        <line x1="65" y1="50" x2="85" y2="40" stroke="#8B4513" stroke-width="2"/>
        <polygon points="85,40 88,38 88,42" fill="#8B4513"/>
        <polygon points="65,50 62,48 62,52" fill="#FFD700"/>
        
        <ellipse cx="50" cy="18" rx="8" ry="2" fill="none" stroke="#FFD700" stroke-width="1" opacity="0.8"/>
    `;
    
    cupidDiv.appendChild(cupidSvg);
    
    const heartContainer = document.createElement('div');
    heartContainer.className = 'heart-container';
    heartContainer.id = 'heartContainer';
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.id = 'message';
    const h1 = document.createElement('h1');
    h1.textContent = 'Te Amo';
    messageDiv.appendChild(h1);
    
    container.appendChild(cupidDiv);
    container.appendChild(heartContainer);
    container.appendChild(messageDiv);
    
    document.body.appendChild(container);
    
    const config = {
        heartPoints: [
            { x: 50, y: 40 }, { x: 45, y: 35 }, { x: 40, y: 32 }, { x: 35, y: 35 },
            { x: 30, y: 40 }, { x: 35, y: 45 }, { x: 40, y: 50 },
            { x: 45, y: 55 }, { x: 50, y: 60 },
            { x: 55, y: 55 }, { x: 60, y: 50 }, { x: 65, y: 45 },
            { x: 70, y: 40 }, { x: 65, y: 35 }, { x: 60, y: 32 },
            { x: 55, y: 35 }, { x: 50, y: 40 }
        ],
        arrowDelay: 200,
        particleCount: 20
    };

    class CupidAnimation {
        constructor() {
            this.heartContainer = document.getElementById('heartContainer');
            this.cupid = document.getElementById('cupid');
            this.currentArrowIndex = 0;
            this.arrows = [];
            this.init();
        }

        init() {
            setTimeout(() => {
                this.startAnimation();
            }, 1000);

            this.createLoveParticles();
            
            setInterval(() => {
                this.resetAnimation();
                setTimeout(() => {
                    this.startAnimation();
                }, 500);
            }, 8000);
        }

        startAnimation() {
            this.shootArrows();
        }

        shootArrows() {
            const shootInterval = setInterval(() => {
                if (this.currentArrowIndex < config.heartPoints.length) {
                    this.createArrow(this.currentArrowIndex);
                    this.currentArrowIndex++;
                } else {
                    clearInterval(shootInterval);
                    setTimeout(() => {
                        this.formHeart();
                    }, 1000);
                }
            }, config.arrowDelay);
        }

        createArrow(index) {
            const arrow = document.createElement('div');
            arrow.className = 'arrow';
            
            const point = config.heartPoints[index];
            const cupidRect = this.cupid.getBoundingClientRect();
            const containerRect = this.heartContainer.getBoundingClientRect();
            
            const startX = cupidRect.left - containerRect.left + cupidRect.width / 2;
            const startY = cupidRect.top - containerRect.top + cupidRect.height / 2;
            
            const endX = (point.x / 100) * window.innerWidth;
            const endY = (point.y / 100) * window.innerHeight;
            
            const angle = Math.atan2(endY - startY, endX - startX) * 180 / Math.PI;
            
            arrow.style.left = startX + 'px';
            arrow.style.top = startY + 'px';
            arrow.style.transform = `rotate(${angle + 90}deg)`;
            arrow.style.animationDelay = '0s';
            
            this.heartContainer.appendChild(arrow);
            this.arrows.push(arrow);
            
            setTimeout(() => {
                arrow.style.transition = 'all 1s ease-out';
                arrow.style.left = endX + 'px';
                arrow.style.top = endY + 'px';
            }, 100);
        }

        formHeart() {
            this.arrows.forEach((arrow, index) => {
                setTimeout(() => {
                    const rect = arrow.getBoundingClientRect();
                    const containerRect = this.heartContainer.getBoundingClientRect();
                    
                    const heart = document.createElement('div');
                    heart.className = 'heart-shape';
                    heart.style.left = (rect.left - containerRect.left) + 'px';
                    heart.style.top = (rect.top - containerRect.top) + 'px';
                    heart.style.animationDelay = (index * 50) + 'ms';
                    
                    this.heartContainer.appendChild(heart);
                    arrow.remove();
                }, index * 100);
            });
        }

        resetAnimation() {
            this.heartContainer.innerHTML = '';
            this.arrows = [];
            this.currentArrowIndex = 0;
        }

        createLoveParticles() {
            setInterval(() => {
                for (let i = 0; i < 3; i++) {
                    setTimeout(() => {
                        const particle = document.createElement('div');
                        particle.className = 'love-particle';
                        
                        const x = Math.random() * window.innerWidth;
                        const y = window.innerHeight + 10;
                        
                        particle.style.left = x + 'px';
                        particle.style.top = y + 'px';
                        particle.style.animationDelay = Math.random() * 2 + 's';
                        
                        document.body.appendChild(particle);
                        
                        setTimeout(() => {
                            particle.remove();
                        }, 4000);
                    }, i * 200);
                }
            }, 2000);
        }
    }

    document.addEventListener('click', (e) => {
        createClickEffect(e.clientX, e.clientY);
    });

    function createClickEffect(x, y) {
        for (let i = 0; i < 5; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.animation = `floatParticle 2s ease-out forwards`;
            heart.style.animationDelay = (i * 100) + 'ms';
            
            const randomX = (Math.random() - 0.5) * 100;
            const randomY = (Math.random() - 0.5) * 100;
            
            setTimeout(() => {
                heart.style.transform = `translate(${randomX}px, ${randomY - 100}px)`;
            }, 100);
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }
    }

    const animation = new CupidAnimation();
    
    const cupid = document.getElementById('cupid');
    cupid.addEventListener('mouseenter', () => {
        cupid.style.transform = 'scale(1.2)';
        cupid.style.transition = 'transform 0.3s ease';
    });
    
    cupid.addEventListener('mouseleave', () => {
        cupid.style.transform = 'scale(1)';
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            createClickEffect(window.innerWidth / 2, window.innerHeight / 2);
        }
    });

    console.log('Site do Cupido criado com sucesso! 💕');
}

criarSiteCupido();