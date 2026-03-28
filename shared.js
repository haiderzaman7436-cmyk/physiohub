// ═══════════════════════════════════════
//  PhysioHub — Shared JS
// ═══════════════════════════════════════

// ── Footer ──────────────────────────────
const FOOTER_HTML = `
<footer class="site-footer">
  <div class="footer-grid">
    <div>
      <div class="fg-brand">PhysioHub <span>Rehabilitation</span></div>
      <p class="fg-tagline">Expert physiotherapy for orthopedic, pediatric, sports, stroke and geriatric patients. Two branches across Gujranwala.</p>
      <div class="fg-contacts">
        <a href="tel:03010704003"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.62 19a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 3.12 4.18 2 2 0 0 1 5.09 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L9.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>0301 070 4003</a>
        <a href="mailto:shahrukhphysio1997@gmail.com"><svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>shahrukhphysio1997@gmail.com</a>
        <a href="https://wa.me/923010704003" target="_blank"><svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12.005 0C5.374 0 0 5.373 0 12c0 2.117.554 4.104 1.522 5.83L0 24l6.335-1.652A11.955 11.955 0 0012.005 24C18.636 24 24 18.627 24 12S18.636 0 12.005 0z"/></svg>WhatsApp Us</a>
      </div>
    </div>
    <div>
      <div class="fg-head">Services</div>
      <ul class="fg-list">
        <li><a href="services.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>Orthopedic Rehab</a></li>
        <li><a href="services.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>Pediatric Therapy</a></li>
        <li><a href="services.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>Sports Injuries</a></li>
        <li><a href="services.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>Stroke Recovery</a></li>
        <li><a href="services.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>Fitness Centre</a></li>
      </ul>
    </div>
    <div>
      <div class="fg-head">Quick Links</div>
      <ul class="fg-list">
        <li><a href="index.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>Home</a></li>
        <li><a href="about.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>About Us</a></li>
        <li><a href="locations.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>Locations</a></li>
        <li><a href="booking.html"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>Book Appointment</a></li>
        <li><a href="tel:03010704003"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>0301 070 4003</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="fb-copy">© 2025 Physiotherapy Rehabilitation Hub & Fitness Center, Gujranwala, Pakistan</div>
    <div class="fb-rating"><span>★★★★★</span> 4.9 · 51 Google Reviews</div>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  const fp = document.getElementById('footer-placeholder');
  if(fp) fp.outerHTML = FOOTER_HTML;
});

// ── Mobile Menu ──────────────────────────
function toggleMobile(){
  document.getElementById('mobileMenu').classList.toggle('open');
}
