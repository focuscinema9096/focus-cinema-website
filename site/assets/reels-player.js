(function () {
  var activeCard = null;
  var activeFrame = null;

  function pauseMainShowreel() {
    var yt = document.querySelector("#reel iframe");
    if (yt && yt.contentWindow) {
      yt.contentWindow.postMessage(JSON.stringify({ event: "command", func: "mute", args: [] }), "*");
      yt.contentWindow.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), "*");
      var pb = document.getElementById("reel-pause");
      if (pb) pb.textContent = "Play";
      var sb = document.getElementById("reel-sound");
      if (sb) {
        sb.textContent = "Sound off";
        sb.setAttribute("aria-pressed", "false");
      }
    }
  }

  function pauseAllNativeMedia() {
    document.querySelectorAll("video, audio").forEach(function (m) {
      try { m.pause(); m.muted = true; } catch (e) {}
    });
  }

  function stopActiveReel() {
    if (activeFrame) {
      try { activeFrame.src = "about:blank"; } catch (e) {}
      if (activeFrame.parentNode) activeFrame.parentNode.removeChild(activeFrame);
    }
    if (activeCard) {
      activeCard.classList.remove("is-reel-playing");
      var closeBtn = activeCard.querySelector(".fc-reel-close");
      if (closeBtn && closeBtn.parentNode) closeBtn.parentNode.removeChild(closeBtn);
    }
    activeCard = null;
    activeFrame = null;
  }

  function extractReelCode(href) {
    var m = String(href || "").match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
    return m ? m[1] : null;
  }

  document.addEventListener("click", function (e) {
    var closeClicked = e.target.closest(".fc-reel-close");
    if (closeClicked) {
      e.preventDefault();
      e.stopPropagation();
      stopActiveReel();
      return;
    }

    var card = e.target.closest("a.fc-reel-card, a.pv");
    if (!card) return;
    var code = extractReelCode(card.getAttribute("href"));
    if (!code) return;

    if (document.body.classList.contains("fc-editing")) return;

    var stage = card.querySelector(".fc-reel-frame, .pv-t");
    if (!stage) return;

    e.preventDefault();

    if (activeCard === card) return;
    stopActiveReel();
    pauseMainShowreel();
    pauseAllNativeMedia();

    var iframe = document.createElement("iframe");
    iframe.src = "https://www.instagram.com/reel/" + code + "/embed/";
    iframe.title = card.getAttribute("aria-label") || "Focus Cinema Instagram Reel";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture";
    iframe.setAttribute("allowfullscreen", "true");
    iframe.setAttribute("loading", "eager");
    iframe.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;z-index:5;background:#0D0C0B";

    var close = document.createElement("button");
    close.type = "button";
    close.className = "fc-reel-close";
    close.setAttribute("aria-label", "Close video player");
    close.textContent = "✕";
    close.style.cssText = "position:absolute;top:10px;right:10px;z-index:6;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(20,18,16,.85);color:#fff;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center";

    stage.appendChild(iframe);
    stage.appendChild(close);
    card.classList.add("is-reel-playing");
    activeCard = card;
    activeFrame = iframe;
  });

  // Stop any playing inline reel when the user interacts with the main Showreel controls
  ["reel-pause", "reel-sound", "reel-play"].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", stopActiveReel);
  });
})();
