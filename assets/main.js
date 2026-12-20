/* =========================================================
   TEACH YOUTH FIRST — shared header, footer and behaviour.
   Edit links and contact details in SITE below; every page
   picks them up.
   ========================================================= */
const SITE = {
  email: "hello@teachyouthfirst.org",            // TODO: your real email
  phone: "+60 XX-XXX XXXX",                      // TODO: your phone number
  instagram: "https://www.instagram.com/",       // TODO: your Instagram link
  tiktok: "https://www.tiktok.com/",             // TODO: or delete the TikTok line in the footer
  facebook: "https://www.facebook.com/",         // TODO
  linkedin: "https://www.linkedin.com/",         // TODO
  donate: "../donate/index.html",               // the Donate page
  donateOnlineLabel: "Donate online",            // TODO: first button on the Donate page (e.g. "GoFundMe", "DuitNow QR")
  donateOnline: "#",                             // TODO: link for the first button
  donateBankLabel: "Bank transfer",              // TODO: second button on the Donate page
  donateBank: "#",                               // TODO: link for the second button
  programForm: "#",                              // TODO: Google Form for schools/centres requesting a program
  volunteerForm: "#",                            // TODO: Google Form for volunteer registration
  teamForm: "#"                                  // TODO: Google Form for joining the executive team
};

{
  const chev = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5l3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  /* Logo mark: an open book. Replace with <img src="../images/logo-white.png" alt="" height="44"> if you have a logo file. */
  const logo = '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M4 10c7-2.5 12.5-1.5 18 3 5.5-4.5 11-5.5 18-3v25c-7-2.5-12.5-1.5-18 3-5.5-4.5-11-5.5-18-3z" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="M22 13v25" stroke="#F4B9C3" stroke-width="2.6"/></svg>';
  const page = name => `../${name}/index.html`;
  const parts = location.pathname.split("/").filter(Boolean);
  const last = parts[parts.length - 1] || "";
  const here = last === "index.html" ? (parts[parts.length - 2] || "main") : last;
  const cur = name => name === here ? ' aria-current="page"' : "";

  const header = `
  <header class="site" id="header">
    <div class="bar">
      <a href="${page("main")}" class="logo" aria-label="Teach Youth First home">${logo}Teach Youth First</a>
      <nav class="main" aria-label="Main">
        <ul>
          <li><button class="top" aria-haspopup="true">About ${chev}</button>
            <div class="drop"><a href="${page("about")}"${cur("about")}>About us</a><a href="${page("story")}"${cur("story")}>Our story</a><a href="${page("team")}"${cur("team")}>Our team</a></div></li>
          <li><a class="top" href="${page("programs")}"${cur("programs")}>Programs</a></li>
          <li><a class="top" href="${page("impact")}"${cur("impact")}>Impact</a></li>
          <li><button class="top" aria-haspopup="true">Get involved ${chev}</button>
            <div class="drop"><a href="${page("volunteer")}"${cur("volunteer")}>Volunteer</a><a href="${page("partner")}"${cur("partner")}>Partner</a></div></li>
        </ul>
        <a href="${SITE.donate}" class="btn donate">Donate</a>
      </nav>
      <button class="menu-btn" aria-expanded="false" aria-controls="mobile">Menu</button>
    </div>
    <nav class="mobile" id="mobile" aria-label="Mobile">
      <p>About</p><a href="${page("about")}">About us</a><a href="${page("story")}">Our story</a><a href="${page("team")}">Our team</a>
      <p>Our work</p><a href="${page("programs")}">Programs</a><a href="${page("impact")}">Impact</a>
      <p>Get involved</p><a href="${page("volunteer")}">Volunteer</a><a href="${page("partner")}">Partner</a><a href="${SITE.donate}">Donate</a>
    </nav>
  </header>`;

  const ic = {
    ig: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2A3.2 3.2 0 1112 8.8a3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2c-2.7 0-3 0-4.1.1C4.2 2.3 2.3 4.2 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.7 2.1 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.7-.2 5.6-2.1 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.7-2.1-5.6-5.8-5.8C15 2 14.7 2 12 2z"/></svg>',
    tt: '<svg viewBox="0 0 24 24"><path d="M16.5 2h-3.2v13.2a2.9 2.9 0 11-2.1-2.8V9.1a6.1 6.1 0 105.3 6V8.6a7.6 7.6 0 004.5 1.4V6.8a4.5 4.5 0 01-4.5-4.8z"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1 1-1h2.5V1.5H14c-3.3 0-4 2.4-4 4V8H7.5v3.7H10V22h4V11.7h3l.4-3.7z"/></svg>',
    li: '<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/></svg>'
  };

  const footer = `
  <footer class="site grain">
    <div class="wrap foot">
      <div>
        <!-- Award / recognition logos. Replace each .badge with <img src="../images/award-1.png" alt="Award name" height="96"> -->
        <div class="badges"><div class="badge">Award logo</div><div class="badge wide">Recognition logo</div></div>
        <div class="copy"><p>© ${new Date().getFullYear()} Teach Youth First. All rights reserved.</p><p>Teach Youth First is a youth-led education initiative based in Kuching, Sarawak.</p></div>
      </div>
      <div><h4>Organisation</h4><ul><li><a href="${page("main")}">Home</a></li><li><a href="${page("programs")}">Programs</a></li><li><a href="${page("impact")}">Impact</a></li><li><a href="${page("about")}">About us</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li>${SITE.phone}</li></ul>
        <div class="social">
          <a href="${SITE.instagram}" aria-label="Instagram">${ic.ig}</a>
          <a href="${SITE.tiktok}" aria-label="TikTok">${ic.tt}</a>
          <a href="${SITE.facebook}" aria-label="Facebook">${ic.fb}</a>
          <a href="${SITE.linkedin}" aria-label="LinkedIn">${ic.li}</a>
        </div></div>
      <div><h4>Legal</h4><ul><li><a href="#">Terms &amp; conditions</a></li><li><a href="#">Privacy policy</a></li><li><a href="#">FAQ</a></li><li><a href="${page("partner")}">Partner</a></li></ul></div>
    </div>
  </footer>`;

  document.getElementById("site-header")?.insertAdjacentHTML("afterend", header);
  document.getElementById("site-header")?.remove();
  document.getElementById("site-footer")?.insertAdjacentHTML("afterend", footer);
  document.getElementById("site-footer")?.remove();

  // Fill any link marked data-link="programForm" etc. from SITE
  document.querySelectorAll("[data-link]").forEach(a => { a.href = SITE[a.dataset.link] || "#"; });
  document.querySelectorAll("[data-text]").forEach(el => { el.textContent = SITE[el.dataset.text] || ""; });

  // Header turns solid maroon once you scroll past the top
  const head = document.getElementById("header");
  const onScroll = () => head.classList.toggle("solid", scrollY > 30);
  onScroll(); addEventListener("scroll", onScroll, {passive:true});

  // Mobile menu
  const mb = head.querySelector(".menu-btn"), mob = document.getElementById("mobile");
  mb.addEventListener("click", () => {
    const open = mob.classList.toggle("open");
    mb.setAttribute("aria-expanded", open); mb.textContent = open ? "Close" : "Menu";
    head.classList.toggle("solid", open || scrollY > 30);
  });

  // Fade-up reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.15});
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // Count-up numbers: <span data-count="200" data-suffix="+">
  const fmt = n => n.toLocaleString("en-MY");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
    countIO.unobserve(el);
    if (reduce) { el.textContent = fmt(end) + suf; return; }
    const t0 = performance.now(), dur = 1800;
    const step = t => { const p = Math.min((t - t0) / dur, 1); el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3)))) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), {threshold:.5});
  document.querySelectorAll("[data-count]").forEach(el => { el.textContent = "0"; countIO.observe(el); });

  // Instagram grids: fill from window.IG_POSTS (set on the page)
  document.querySelectorAll(".ig-grid[data-ig]").forEach(grid => {
    const posts = window.IG_POSTS || [];
    grid.innerHTML = posts.map(p => {
      const a = document.createElement("a");
      a.href = p.url; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", p.caption);
      a.innerHTML = '<div class="ph"></div><div class="cap"><span></span></div>';
      a.querySelector(".ph").style.backgroundImage = `url('${p.img}')`;
      a.querySelector(".cap span").textContent = p.caption;
      return a.outerHTML;
    }).join("");
  });
}
