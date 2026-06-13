/**
 * Birthday Sibling Challenge script.
 * Causes a button to run away and then triggers a massive celebration.
 */
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('runaway_btn');
    const gameContainer = document.getElementById('game_container');
    const revealScreen = document.getElementById('game_over_reveal');

    // Chasing Phase: Button avoids the cursor
    btn.addEventListener('mouseover', () => {
        // Generate random X and Y coordinates within the viewport
        const maxWidth = window.innerWidth - btn.offsetWidth;
        const maxHeight = window.innerHeight - btn.offsetHeight;
        
        // Random placement (avoiding the extreme edges)
        const x = Math.floor(Math.random() * maxWidth * 0.9 + maxWidth * 0.05);
        const y = Math.floor(Math.random() * maxHeight * 0.9 + maxHeight * 0.05);
        
        // Set new position
        btn.style.left = `${x}px`;
        btn.style.top = `${y}px`;

        // Update the prompt text for annoyance
        btn.innerText = "You're too slow, sis! 🐌💅";
    });

    // The moment she *actually* clicks it (by being fast or lucky)
    btn.addEventListener('click', () => {
        btn.innerText = "You... actually clicked it?";
        btn.style.cursor = "default";
        
        // Hide the game container and show the celebration screen
        setTimeout(() => {
            gameContainer.classList.add('hidden');
            revealScreen.classList.remove('hidden');
            
            // Trigger the fade-in (matches CSS transition)
            setTimeout(() => {
                revealScreen.style.opacity = 1;
                generateBalloons(); // Start the balloon animation
            }, 10);
        }, 300);
    });

    // Function to generate the floating balloons (from style.css)
    function generateBalloons() {
        const balloonContainer = document.getElementById('balloon_container');
        const balloonCount = 30; // Adjust for more/fewer balloons

        for (let i = 0; i < balloonCount; i++) {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            balloon.style.left = `${Math.random() * 100}vw`;
            balloon.style.animationDelay = `${Math.random() * 2}s`;
            balloonContainer.appendChild(balloon);
        }
    }
});
