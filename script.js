document.getElementById('startBtn').addEventListener('click', function () {
    const dateInput = document.getElementById('date').value;
    const timeInput = document.getElementById('time').value;
    const messageEl = document.getElementById('message');

    // Clear any existing countdown and message
    clearInterval(window.activeTimer);
    messageEl.textContent = "";

    if (!dateInput || !timeInput) {
        alert("⚠️ Please select both date and time!");
        return;
    }

    // Combine date and time into a single ISO string and convert to Date
    const targetTime = new Date(`${dateInput}T${timeInput}`);

    const updateCountdown = () => {
        const now = new Date();
        const diff = targetTime.getTime() - now.getTime();

        if (diff <= 0) {
            clearInterval(window.activeTimer);
            updateDisplay(0, 0, 0, 0);
            messageEl.innerHTML = "🎉 <strong>Countdown Complete!</strong>";
            return;
        }

        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(totalSeconds / (60 * 60 * 24));
        const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        updateDisplay(days, hours, minutes, seconds);
    };

    const updateDisplay = (d, h, m, s) => {
        document.getElementById('days').textContent = d;
        document.getElementById('hours').textContent = pad(h);
        document.getElementById('minutes').textContent = pad(m);
        document.getElementById('seconds').textContent = pad(s);
    };

    const pad = (num) => String(num).padStart(2, '0');

    updateCountdown(); // Run immediately
    window.activeTimer = setInterval(updateCountdown, 1000); // Run every second
});
