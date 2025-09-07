function updateClock() {
  const now = new Date();

  const second = now.getSeconds() + now.getMilliseconds() / 1000;
  const minute = now.getMinutes() + second / 60;
  const hour = now.getHours() + minute / 60;

  // Hands rotation
  document.getElementById("second").style.transform = `rotate(${
    second * 6
  }deg)`;
  document.getElementById("minute").style.transform = `rotate(${
    minute * 6
  }deg)`;
  document.getElementById("hour").style.transform = `rotate(${
    (hour % 12) * 30
  }deg)`;

  // Digital display
  const digital = document.getElementById("digital");
  digital.textContent = `${String(Math.floor(hour)).padStart(2, "0")}:${String(
    Math.floor(minute)
  ).padStart(2, "0")}:${String(Math.floor(second)).padStart(2, "0")}`;

  // Play tick sound only when new second
  if (Math.floor(second) !== updateClock.lastSecond) {
    updateClock.lastSecond = Math.floor(second);
    const tickSound = document.getElementById("tick-sound");
    if (tickSound) {
      tickSound.currentTime = 0;
      tickSound.play().catch(() => {}); // ignore autoplay errors
    }
  }

  requestAnimationFrame(updateClock);
}
updateClock.lastSecond = -1;
updateClock();
