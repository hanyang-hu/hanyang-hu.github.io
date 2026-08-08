(function () {
  "use strict";

  var portrait = document.querySelector(".author__avatar--watching");

  if (!portrait || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  var frames = {};
  var activeDirection = "neutral";
  var queuedPointer = null;
  var animationFrame = null;

  portrait.querySelectorAll("[data-face-direction]").forEach(function (frame) {
    frames[frame.getAttribute("data-face-direction")] = frame;
  });

  function setDirection(direction) {
    if (direction === activeDirection) {
      return;
    }

    if (frames[activeDirection]) {
      frames[activeDirection].classList.remove("is-active");
    }

    activeDirection = direction;
    portrait.classList.toggle("has-face-direction", direction !== "neutral");

    if (frames[direction]) {
      frames[direction].classList.add("is-active");
    }
  }

  function chooseDirection(pointerX, pointerY) {
    var bounds = portrait.getBoundingClientRect();
    var dx = pointerX - (bounds.left + bounds.width / 2);
    var dy = pointerY - (bounds.top + bounds.height / 2);
    var deadZone = Math.max(24, bounds.width * 0.22);

    if (Math.hypot(dx, dy) < deadZone) {
      return "neutral";
    }

    if (Math.abs(dx) > Math.abs(dy) * 0.8) {
      return dx < 0 ? "left" : "right";
    }

    return dy < 0 ? "up" : "down";
  }

  function renderDirection() {
    if (queuedPointer) {
      setDirection(chooseDirection(queuedPointer.x, queuedPointer.y));
    }

    animationFrame = null;
  }

  function followPointer(event) {
    queuedPointer = { x: event.clientX, y: event.clientY };

    if (animationFrame === null) {
      animationFrame = window.requestAnimationFrame(renderDirection);
    }
  }

  function resetPortrait() {
    queuedPointer = null;
    setDirection("neutral");
  }

  document.addEventListener("pointermove", followPointer, { passive: true });
  document.addEventListener("pointerleave", resetPortrait);
  window.addEventListener("blur", resetPortrait);
})();
