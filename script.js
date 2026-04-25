document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    const interactives = document.querySelectorAll('.interactive-element, a, button');
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    
    let dotX = mouseX;
    let dotY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    
    // Update mouse coordinates on move
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animate cursor parts with lag/easing
    function animateCursor() {
        // Dot lag 0.25s (approx easing factor 0.15)
        dotX += (mouseX - dotX) * 0.15;
        dotY += (mouseY - dotY) * 0.15;
        
        // Ring lag 0.1s (approx easing factor 0.25)
        ringX += (mouseX - ringX) * 0.25;
        ringY += (mouseY - ringY) * 0.25;
        
        cursorDot.style.transform = `translate(${dotX - 3}px, ${dotY - 3}px)`;
        cursorRing.style.transform = `translate(${ringX - 10}px, ${ringY - 10}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover effects
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    // --- 2. Staggered Letter Reveal ---
    const staggeredTitle = document.getElementById('staggered-title');
    if (staggeredTitle) {
        const text = staggeredTitle.textContent;
        staggeredTitle.innerHTML = '';
        
        // Split by characters including spaces
        const chars = text.split('');
        chars.forEach((char, index) => {
            if (char === ' ') {
                staggeredTitle.innerHTML += '&nbsp;';
            } else {
                const span = document.createElement('span');
                span.textContent = char;
                span.style.animationDelay = `${index * 0.05}s`;
                staggeredTitle.appendChild(span);
            }
        });
    }

    // --- 3. Interactive Service Tiles ---
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Do not toggle if the book appointment button was clicked
            if (e.target.closest('.book-btn')) return;
            card.classList.toggle('expanded');
        });
    });

    // --- 4. FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // --- 5. Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });

    // --- 6. Parallax Canvas Particle System ---
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        let particles = [];
        const particleCount = 50; // Adjust for density
        
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 1; // 1 to 3px
                // 20s float animation means very slow speed
                this.speedX = (Math.random() - 0.5) * 0.2;
                this.speedY = (Math.random() - 0.5) * 0.2;
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            
            update() {
                // Parallax effect based on scroll
                const scrollY = window.scrollY;
                const parallaxOffset = scrollY * 0.1 * this.size;
                
                this.x += this.speedX;
                this.y += this.speedY;
                
                // Wrap around
                if (this.x > width) this.x = 0;
                else if (this.x < 0) this.x = width;
                
                if (this.y > height) this.y = 0;
                else if (this.y < 0) this.y = height;
                
                this.draw(parallaxOffset);
            }
            
            draw(offsetY) {
                ctx.beginPath();
                ctx.arc(this.x, this.y - offsetY, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 217, 255, ${this.opacity})`;
                ctx.fill();
            }
        }
        
        function initParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => p.update());
            requestAnimationFrame(animateParticles);
        }
        
        initParticles();
        animateParticles();
        
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        });
    }

    // --- 7. Global Click-to-Speech Bot (Box-Reader) ---
    const boxSelectors = '.service-card, .testimonial-card, .blog-card, .faq-item, .timeline-content, .hero-content, .footer-col, .skill-tag, .voice-box, .profile-side, .project-card, .metric-card';
    const textElements = document.querySelectorAll(boxSelectors);
    
    // Initialize speech synthesis
    const synth = window.speechSynthesis;
    let preferredVoice = null;
    let isVoiceModeOn = false;
    
    // Load voices and try to find a premium/UK male voice
    function loadVoices() {
        const voices = synth.getVoices();
        if (voices.length > 0) {
            // Priority: UK English Male -> UK English -> Any English Male -> Default
            preferredVoice = voices.find(voice => voice.lang === 'en-GB' && voice.name.toLowerCase().includes('male')) || 
                             voices.find(voice => voice.lang === 'en-GB') ||
                             voices.find(voice => voice.lang.startsWith('en') && voice.name.toLowerCase().includes('male')) ||
                             voices.find(voice => voice.lang.startsWith('en')) ||
                             voices[0];
        }
    }
    
    // Wait for voices to load (async in many browsers)
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
    }
    loadVoices();

    // Voice Toggle Logic
    const voiceToggleBtn = document.getElementById('voice-toggle');
    if (voiceToggleBtn) {
        voiceToggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            isVoiceModeOn = !isVoiceModeOn;
            
            if (isVoiceModeOn) {
                voiceToggleBtn.classList.add('active');
                voiceToggleBtn.innerHTML = '<i data-feather="volume-2" id="voice-icon"></i>';
                if (window.feather) feather.replace();
                
                // Sound feedback
                if (synth.speaking) {
                    synth.cancel();
                    document.querySelectorAll('.speech-reading').forEach(el => el.classList.remove('speech-reading'));
                }
                const utterance = new SpeechSynthesisUtterance("Voice Mode Enabled");
                if (preferredVoice) utterance.voice = preferredVoice;
                synth.speak(utterance);
            } else {
                voiceToggleBtn.classList.remove('active');
                voiceToggleBtn.innerHTML = '<i data-feather="volume-x" id="voice-icon"></i>';
                if (window.feather) feather.replace();
                if (synth.speaking) {
                    synth.cancel();
                    document.querySelectorAll('.speech-reading').forEach(el => el.classList.remove('speech-reading'));
                }
            }
        });
    }

    textElements.forEach(el => {
        el.addEventListener('click', (e) => {
            if (!isVoiceModeOn) return; // Only work if voice mode is ON
            
            // Prevent multiple reads if elements are nested
            if (e.speechBotHandled) return;
            e.speechBotHandled = true;
            
            let textToRead = el.innerText || el.textContent;
            
            // Custom Voice Override for Metric Cards
            if (el.classList.contains('metric-card')) {
                const skill = el.getAttribute('data-skill');
                const target = el.getAttribute('data-target');
                if (skill && target) {
                    textToRead = `Technical proficiency in ${skill} is currently rated at ${target} percent based on latest project benchmarks.`;
                }
            }

            if (!textToRead.trim()) return;

            // Interrupt logic
            if (synth.speaking) {
                synth.cancel();
                document.querySelectorAll('.speech-reading').forEach(activeEl => activeEl.classList.remove('speech-reading'));
            }

            // Visual Feedback (Continuous glow while reading)
            el.classList.add('speech-reading');

            // Create utterance
            const utterance = new SpeechSynthesisUtterance(textToRead);
            if (preferredVoice) {
                utterance.voice = preferredVoice;
            }
            utterance.rate = 1.0;
            utterance.pitch = 1.0;
            utterance.volume = 1.0;

            utterance.onend = () => {
                el.classList.remove('speech-reading');
            };
            
            utterance.onerror = () => {
                el.classList.remove('speech-reading');
            };

            // Speak
            synth.speak(utterance);
        });
    });

    // --- 8. Awaab AI Assistant (RAG-lite) ---
    const chatBubble = document.getElementById('ai-chat-bubble');
    const chatWindow = document.getElementById('ai-chat-window');
    const closeChatBtn = document.getElementById('close-ai-chat');
    const chatInput = document.getElementById('ai-chat-input');
    const chatSendBtn = document.getElementById('ai-chat-send');
    const chatMessages = document.getElementById('ai-chat-messages');

    if (chatBubble && chatWindow) {
        // Toggle Chat
        chatBubble.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent global box reader
            chatWindow.style.display = chatWindow.style.display === 'none' ? 'flex' : 'none';
        });

        closeChatBtn.addEventListener('click', () => {
            chatWindow.style.display = 'none';
        });

        // Prevent box-reader from reading the chat window itself
        chatWindow.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        // Knowledge Base (Master Knowledge Grounding)
        const knowledgeBase = [
            {
                keywords: ['skill', 'tech', 'stack', 'flutter', 'dart', 'c++', 'c#', 'code', 'programming', 'develop'],
                response: "According to his Career timeline, Awaab is an expert Full-Stack Developer. His verified expertise lies in cross-platform mobile apps using Flutter and Dart, as well as robust backend systems using C++ and C#."
            },
            {
                keywords: ['essex', 'career', 'education', 'university', 'air', 'student', 'degree', 'manager', 'operations', 'luxe', 'job', 'work', 'role', 'identity'],
                response: "Awaab is a Computer Science student at Air University. Concurrently, he serves as the Operational Manager at Essex Luxe, handling supply chain, UK manufacturing, and logistics."
            },
            {
                keywords: ['project', 'hbl', 'psl', 'ticket'],
                response: "One of his key verified projects is the HBL PSL Ticketing System, which he developed utilizing advanced C++ and database logic."
            },
            {
                keywords: ['review', 'testimonial', 'client', 'mahad', 'zaighum', 'taha', 'success', 'story', 'stories', 'feedback', 'proof'],
                response: "His client success is well-documented: Mahad Khan praised his UI/UX and Flutter expertise, Zaighum Abbas highlighted his C++ architectural skills, and Taha Zaman commended his GSO strategies and performance optimization."
            },
            {
                keywords: ['process', 'framework', 'how', 'methodology', 'approach', 'strategy', 'step'],
                response: "As noted in his 'How I Work' section, Awaab follows a strict 5-step framework: Strategic Discovery, Precision Development, Performance Optimization, Bespoke Digital Identity, and Continuous Growth & ROI."
            },
            {
                keywords: ['forex', 'trade', 'trading', 'market', 'finance', 'risk'],
                response: "Outside of development, Awaab is a specialized Forex Trader focusing on technical analysis and strict risk management."
            },
            {
                keywords: ['gso', 'seo', 'marketing', 'growth', 'shopify', 'e-commerce', 'ecommerce', 'business'],
                response: "Awaab is a GSO (Generative Search Optimization) Specialist. He implements advanced AI-driven search strategies for e-commerce growth, particularly for Shopify platforms."
            },
            {
                keywords: ['hello', 'hi', 'hey', 'greetings'],
                response: "Hello! I am Awaab Intelligence (AI). My priority is to provide factual information based ONLY on Muhammad Awaab Anwar's portfolio. Ask me about his projects, technical skills, or his experience at Essex Luxe."
            }
        ];

        function processUserInput(input) {
            const lowerInput = input.toLowerCase();
            let bestResponse = null;

            // Check for greetings first
            if (['hello', 'hi', 'hey'].includes(lowerInput.trim())) {
                 return knowledgeBase.find(item => item.keywords.includes('hello')).response;
            }

            for (const item of knowledgeBase) {
                if (item.keywords.some(kw => lowerInput.includes(kw))) {
                    bestResponse = item.response;
                    break;
                }
            }
            
            // "No Hallucinations" Rule Fallback
            if (!bestResponse) {
                bestResponse = "Awaab is constantly expanding his portfolio; however, his current verified expertise lies in Full-Stack Development (Flutter/C++) and Operational Management at Essex Luxe. Please ask me about these specific areas!";
            }
            
            return bestResponse;
        }

        function appendMessage(text, isUser) {
            const msgDiv = document.createElement('div');
            msgDiv.className = `ai-message ${isUser ? 'user-message' : 'bot-message'}`;
            msgDiv.textContent = text;
            chatMessages.appendChild(msgDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            return msgDiv;
        }

        function handleSend() {
            const text = chatInput.value.trim();
            if (!text) return;
            
            // Add user message
            appendMessage(text, true);
            chatInput.value = '';

            // Add bot response
            setTimeout(() => {
                const responseText = processUserInput(text);
                const botMsgElement = appendMessage(responseText, false);

                // Voice Sync Integration
                if (isVoiceModeOn) {
                    if (synth.speaking) {
                        synth.cancel();
                        document.querySelectorAll('.speech-reading').forEach(el => el.classList.remove('speech-reading'));
                    }
                    
                    botMsgElement.classList.add('speech-reading');
                    const utterance = new SpeechSynthesisUtterance(responseText);
                    if (preferredVoice) utterance.voice = preferredVoice;
                    
                    utterance.onend = () => botMsgElement.classList.remove('speech-reading');
                    utterance.onerror = () => botMsgElement.classList.remove('speech-reading');
                    
                    synth.speak(utterance);
                }
            }, 500);
        }

        chatSendBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

    // --- 9. Live Technical Metrics Dashboard Animation ---
    const metricCards = document.querySelectorAll('.metric-card');
    
    if (metricCards.length > 0) {
        const metricsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    const targetPercent = parseInt(card.getAttribute('data-target'));
                    const circle = card.querySelector('.progress-ring__circle');
                    const numberDisplay = card.querySelector('.metric-number');
                    
                    if (!card.classList.contains('animated')) {
                        card.classList.add('animated');
                        
                        // Animate Ring
                        const circumference = 327; // 2 * PI * 52
                        const offset = circumference - (targetPercent / 100) * circumference;
                        circle.style.strokeDashoffset = offset;
                        
                        // Animate Number
                        let startTimestamp = null;
                        const duration = 2000;
                        const step = (timestamp) => {
                            if (!startTimestamp) startTimestamp = timestamp;
                            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                            const currentVal = Math.floor(progress * targetPercent);
                            numberDisplay.innerHTML = `${currentVal}<span class="metric-percent">%</span>`;
                            if (progress < 1) {
                                window.requestAnimationFrame(step);
                            } else {
                                numberDisplay.innerHTML = `${targetPercent}<span class="metric-percent">%</span>`;
                            }
                        };
                        window.requestAnimationFrame(step);
                    }
                    observer.unobserve(card);
                }
            });
        }, { threshold: 0.5 });
        
        metricCards.forEach(card => {
            metricsObserver.observe(card);
        });
    }

});
