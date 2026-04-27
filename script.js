const btnNo = document.getElementById('btnNo');
        const btnYes = document.getElementById('btnYes');
        const celebration = document.getElementById('celebration');
        const celebrationHearts = document.getElementById('celebrationHearts');
        let noEscapeCount = 0;

        // Create floating background hearts
        function createFloatingHearts() {
            const heartEmojis = ['💕', '💗', '💖', '💘', '', '♥', '❤️'];
            for (let i = 0; i < 15; i++) {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
                heart.style.animationDelay = (Math.random() * 5) + 's';
                heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
                document.body.appendChild(heart);
            }
        }
        createFloatingHearts();

        // Make the NO button run away
        function moveButton() {
            const maxX = window.innerWidth - 150;
            const maxY = window.innerHeight - 60;
            const newX = Math.random() * maxX;
            const newY = Math.random() * maxY;

            btnNo.style.position = 'fixed';
            btnNo.style.left = newX + 'px';
            btnNo.style.top = newY + 'px';
            btnNo.style.transition = 'all 0.2s ease';

            // Change text after several escapes
            noEscapeCount++;
            const messages = ['NO', 'Jangan 😢', 'Lagi dong!', 'Pikir lagi!', 'Please 🥺', 'Jangan dong!', 'Hmm... 🤔', 'Kamu yakin?', 'Coba klik yang lain 😘'];
            if (noEscapeCount <= messages.length) {
                btnNo.textContent = messages[noEscapeCount];
            }
        }

        btnNo.addEventListener('mouseover', moveButton);
        btnNo.addEventListener('click', function(e) {
            e.preventDefault();
            moveButton();
        });

        // Touch support for mobile
        btnNo.addEventListener('touchstart', function(e) {
            e.preventDefault();
            moveButton();
        });

        // YES button click - celebration!
        function sayYes() {
            btnYes.classList.add('clicked');
            btnYes.textContent = 'YES ♥♥♥';

            // Create heart explosion from button position
            const rect = btnYes.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            createHeartExplosion(centerX, centerY);

            // Show celebration after a short delay
            setTimeout(() => {
                celebration.classList.add('active');
                createCelebrationHearts();
            }, 800);
        }

        function createHeartExplosion(x, y) {
            const hearts = ['❤️', '', '💗', '💖', '💘', '💝', '', '😍', '💓', '💞'];
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.classList.add('heart-particle');
                particle.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.setProperty('--tx', (Math.random() * 400 - 200) + 'px');
                particle.style.setProperty('--ty', (Math.random() * 400 - 200) + 'px');
                particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
                document.body.appendChild(particle);

                setTimeout(() => particle.remove(), 1500);
            }
        }

        function createCelebrationHearts() {
            const hearts = ['💕', '', '💖', '💘', '', '❤️', '💓', '', '🥰', '😍'];
            const positions = [
                { top: '15%', left: '10%' }, { top: '20%', left: '85%' },
                { top: '60%', left: '5%' },  { top: '70%', left: '90%' },
                { top: '35%', left: '15%' }, { top: '50%', left: '80%' },
                { top: '80%', left: '20%' }, { top: '15%', left: '50%' },
                { top: '85%', left: '50%' }, { top: '45%', left: '45%' },
            ];

            positions.forEach((pos, i) => {
                const heart = document.createElement('div');
                heart.classList.add('celebration-heart');
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.top = pos.top;
                heart.style.left = pos.left;
                heart.style.animationDelay = (i * 0.2) + 's';
                celebrationHearts.appendChild(heart);
            });
        }
        

        // Add hover effect that slightly enlarges YES button
        document.addEventListener('mousemove', (e) => {
            const rect = btnYes.getBoundingClientRect();
            const distance = Math.hypot(
                e.clientX - (rect.left + rect.width / 2),
                e.clientY - (rect.top + rect.height / 2)
            );

            if (distance < 200) {
                const scale = 1 + (200 - distance) / 2000;
                btnYes.style.transform = `scale(${scale})`;
            } else {
                btnYes.style.transform = 'scale(1)';
            }
        });