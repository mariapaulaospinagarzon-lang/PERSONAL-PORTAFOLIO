/* script.js - Portfolio Functionality */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    handleProfile();
    handleFibonacci();
    handleFibonacciCheck();
    handleProjectLogic();
});

/* Fibonacci Checker Logic */
function handleFibonacciCheck() {
    const runBtn = document.getElementById('run-fibo-check');
    const inputField = document.getElementById('fibo-check-input');
    const outputArea = document.getElementById('fibo-check-output');

    if (!runBtn) return;

    runBtn.addEventListener('click', () => {
        const n = parseInt(inputField.value);

        if (isNaN(n) || n < 0) {
            outputArea.innerHTML = '<span class="error">Please enter a valid positive number.</span>';
            return;
        }

        const result = checkFibonacci(n);

        if (result.isFib) {
            outputArea.innerHTML = `<span class="accent-cyan shadow-text">Yes! ${n} is at position ${result.pos} in the sequence.</span>`;
        } else {
            outputArea.innerHTML = `<span class="text-muted">${n} is not in the sequence.</span>`;
        }
    });

    function checkFibonacci(n) {
        if (n === 0) return { isFib: true, pos: 0 };
        if (n === 1) return { isFib: true, pos: 1 };

        let a = 0, b = 1;
        let pos = 1;
        while (b < n) {
            let temp = a + b;
            a = b;
            b = temp;
            pos++;
        }
        return { isFib: b === n, pos: pos };
    }
}

/* Particle Background System */
function initParticles() {
    const container = document.getElementById('particle-container');
    const particleCount = 60;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        const p = createParticle();
        particles.push(p);
    }

    // Animation Loop
    function animate() {
        particles.forEach(p => {
            p.y -= p.speed;
            p.x += Math.sin(p.angle) * 0.5;
            p.angle += 0.05;

            // Reset when leaving screen
            if (p.y < -10) {
                p.y = window.innerHeight + 10;
                p.x = Math.random() * window.innerWidth;
            }

            p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
        });
        requestAnimationFrame(animate);
    }

    function createParticle() {
        const el = document.createElement('div');
        el.className = 'particle';
        const size = Math.random() * 4 + 1;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.opacity = Math.random() * 0.6 + 0.3;
        el.style.backgroundColor = Math.random() > 0.5 ? 'var(--acc-gold)' : 'var(--acc-orange)';
        el.style.boxShadow = `0 0 10px ${el.style.backgroundColor}`;
        container.appendChild(el);

        return {
            el,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            speed: Math.random() * 0.5 + 0.2,
            angle: Math.random() * Math.PI * 2
        };
    }

    animate();

    // Window Resize Handling
    window.addEventListener('resize', () => {
        // Redraw particles if needed (optional)
    });
}

/* Profile Management (localStorage) */
function handleProfile() {
    const nameEl = document.getElementById('profile-name');
    const gradeEl = document.getElementById('profile-grade');
    const photoEl = document.getElementById('profile-img');
    const saveBtn = document.getElementById('save-profile');
    const editPhotoBtn = document.getElementById('edit-photo-btn');
    const uploadInput = document.getElementById('photo-upload');

    // Load saved data
    const savedName = localStorage.getItem('profileName');
    const savedGrade = localStorage.getItem('profileGrade');
    const savedPhoto = localStorage.getItem('profilePhoto');

    if (savedName) nameEl.innerText = savedName;
    if (savedGrade) gradeEl.innerText = savedGrade;
    if (savedPhoto) photoEl.src = savedPhoto;

    // Handle photo upload
    editPhotoBtn.addEventListener('click', () => uploadInput.click());

    uploadInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target.result;
                photoEl.src = result;
                // Optional: Save to local storage (note: check for size limits)
                try {
                    localStorage.setItem('profilePhoto', result);
                } catch (err) {
                    console.warn('Photo too large for LocalStorage, but it will work for the current session.');
                }
            };
            reader.readAsDataURL(file);
        }
    });

    // Save profile data
    saveBtn.addEventListener('click', () => {
        localStorage.setItem('profileName', nameEl.innerText);
        localStorage.setItem('profileGrade', gradeEl.innerText);

        // Visual feedback
        const originalText = saveBtn.innerText;
        saveBtn.innerText = 'Profile Saved!';
        saveBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)'; // Green success

        setTimeout(() => {
            saveBtn.innerText = originalText;
            saveBtn.style.background = '';
        }, 2000);
    });
}

/* Fibonacci Generator Logic */
function handleFibonacci() {
    const runBtn = document.getElementById('run-fibo');
    const inputField = document.getElementById('fibo-input');
    const outputArea = document.getElementById('fibo-output');

    runBtn.addEventListener('click', () => {
        const n = parseInt(inputField.value);

        if (isNaN(n) || n <= 0) {
            outputArea.innerHTML = '<span class="error">Please enter a valid positive number.</span>';
            return;
        }

        if (n > 100) {
            outputArea.innerHTML = '<span class="error">Limit reached (max 100 for display).</span>';
            return;
        }

        const sequence = generateFibonacci(n);

        // Render sequence with animation/delay effect
        outputArea.innerHTML = '';
        renderSequence(sequence, outputArea);
    });

    function generateFibonacci(n) {
        let sequence = [];
        let a = 0, b = 1;
        for (let i = 0; i < n; i++) {
            sequence.push(a);
            let temp = a;
            a = b;
            b = temp + b;
        }
        return sequence;
    }

    function renderSequence(seq, container) {
        const text = seq.join(', ');
        // Optional: Wrap in a span for cyan coloring
        container.innerHTML = `<span class="accent-cyan shadow-text">${text}</span>`;
    }
}

/* UI Utilities */
function handleProjectLogic() {
    // Shared UI logic for project cards
}

// Global function (referenced in HTML)
window.toggleCode = function (button) {
    const cardBody = button.closest('.card-body');
    const codeBlock = cardBody.querySelector('.code-block');

    if (codeBlock.classList.contains('hidden')) {
        codeBlock.classList.remove('hidden');
        button.innerText = 'Hide Python Source';
    } else {
        codeBlock.classList.add('hidden');
        button.innerText = 'Show Python Source';
    }
};
