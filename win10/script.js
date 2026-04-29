const overlay = document.getElementById('overlay');
const updateScreen = document.getElementById('update-screen');
const percentageSpan = document.getElementById('percentage');

let percentage = 0;

function startUpdate() {
    // Hide overlay and show update screen
    overlay.style.display = 'none';
    updateScreen.style.visibility = 'visible';

    // Enter fullscreen
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    } else if (document.documentElement.mozRequestFullScreen) { // Firefox
        document.documentElement.mozRequestFullScreen();
    } else if (document.documentElement.webkitRequestFullscreen) { // Chrome, Safari and Opera
        document.documentElement.webkitRequestFullscreen();
    } else if (document.documentElement.msRequestFullscreen) { // IE/Edge
        document.documentElement.msRequestFullscreen();
    }

    // Start percentage counter
    updatePercentage();
}

function updatePercentage() {
    if (percentage < 100) {
        // Randomly increase percentage to simulate "stalling"
        const increment = Math.random() > 0.8 ? 1 : 0;
        percentage += increment;
        percentageSpan.innerText = percentage;

        // Random delay between 1 and 10 seconds for realistic feel
        const delay = Math.floor(Math.random() * 5000) + 1000;
        setTimeout(updatePercentage, delay);
    }
}

overlay.addEventListener('click', startUpdate);

// Block F12 and right-click to prevent revealing the prank easily
document.addEventListener('contextmenu', event => event.preventDefault());
document.onkeydown = function(e) {
    if(e.keyCode == 123) { // F12
        return false;
    }
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { // Ctrl+Shift+I
        return false;
    }
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) { // Ctrl+Shift+C
        return false;
    }
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { // Ctrl+Shift+J
        return false;
    }
    if(e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { // Ctrl+U
        return false;
    }
}
