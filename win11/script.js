const overlay = document.getElementById('overlay');
const updateScreen = document.getElementById('update-screen');
const percentageSpan = document.getElementById('percentage');

let percentage = 0;

function startUpdate() {
    overlay.style.display = 'none';
    updateScreen.style.visibility = 'visible';

    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    }

    updatePercentage();
}

function updatePercentage() {
    if (percentage < 100) {
        const increment = Math.random() > 0.8 ? 1 : 0;
        percentage += increment;
        percentageSpan.innerText = percentage;
        const delay = Math.floor(Math.random() * 4000) + 1000;
        setTimeout(updatePercentage, delay);
    }
}

overlay.addEventListener('click', startUpdate);

// Prank Protection
document.addEventListener('contextmenu', event => event.preventDefault());
document.onkeydown = function(e) {
    if(e.keyCode == 123) return false;
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
}
