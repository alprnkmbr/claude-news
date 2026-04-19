// Meridian — lightweight front-end
(function () {
  // --- World clocks --------------------------------------------------------
  const zones = [
    { id: "clock-utc",     label: "UTC", tz: "UTC" },
    { id: "clock-tokyo",   label: "TYO", tz: "Asia/Tokyo" },
    { id: "clock-london",  label: "LON", tz: "Europe/London" },
    { id: "clock-newyork", label: "NYC", tz: "America/New_York" },
  ];

  function fmt(tz) {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: tz,
      }).format(new Date());
    } catch (e) {
      return "--:--";
    }
  }

  function tick() {
    for (const z of zones) {
      const el = document.getElementById(z.id);
      if (el) el.textContent = `${z.label} ${fmt(z.tz)}`;
    }
  }
  tick();
  setInterval(tick, 30_000);

  // --- Mobile nav toggle ---------------------------------------------------
  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // --- Close mobile nav on link click -------------------------------------
  document.querySelectorAll(".primary-nav a").forEach((a) => {
    a.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });

  // --- Duplicate the ticker track for seamless loop -----------------------
  const track = document.querySelector(".strap-track");
  if (track) {
    track.innerHTML += track.innerHTML;
  }
})();
