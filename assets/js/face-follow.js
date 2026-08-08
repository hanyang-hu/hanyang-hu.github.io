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
  var transitionDuration = 170;

  portrait.querySelectorAll("[data-face-direction]").forEach(function (frame) {
    frames[frame.getAttribute("data-face-direction")] = frame;
  });

  function setDirection(direction) {
    if (direction === activeDirection) {
      return;
    }

    var previousFrame = frames[activeDirection];
    var nextFrame = frames[direction];

    Object.keys(frames).forEach(function (name) {
      if (frames[name] !== previousFrame && frames[name] !== nextFrame) {
        frames[name].classList.remove("is-active", "is-previous");
      }
    });

    if (previousFrame) {
      previousFrame.classList.remove("is-active");
      previousFrame.classList.toggle("is-previous", direction !== "neutral");
    }

    activeDirection = direction;

    if (nextFrame) {
      nextFrame.classList.remove("is-previous");
      nextFrame.classList.add("is-active");
    }

    if (previousFrame) {
      window.setTimeout(function () {
        previousFrame.classList.remove("is-previous");
      }, transitionDuration);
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

    var sectors = [
      "right",
      "down-right",
      "down",
      "down-left",
      "left",
      "up-left",
      "up",
      "up-right"
    ];
    var angle = Math.atan2(dy, dx);
    var sector = Math.round(angle / (Math.PI / 4));
    return sectors[(sector + 8) % 8];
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

  function beginWatching() {
    document.addEventListener("pointermove", followPointer, { passive: true });
    document.addEventListener("pointerleave", resetPortrait);
    window.addEventListener("blur", resetPortrait);
  }

  var imageFrames = Array.prototype.slice.call(portrait.querySelectorAll(".face-frame"));
  var decoded = imageFrames.map(function (frame) {
    return typeof frame.decode === "function" ? frame.decode().catch(function () {}) : Promise.resolve();
  });

  Promise.all(decoded).then(beginWatching);
})();
