import Link from "next/link";

export function SiteFooter() {
  return (
    <>
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo">Revera <span>Ceylon Journeys</span></div>
            <p data-i18n="footerAbout">Crafting bespoke luxury travel experiences across Sri Lanka. Your gateway to the Pearl of the Indian Ocean.</p>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul><li><Link href="/">Home</Link></li><li><Link href="/tours">Tours</Link></li><li><Link href="/destinations">Destinations</Link></li><li><Link href="/about">About</Link></li><li><Link href="/contact">Contact</Link></li></ul>
          </div>
          <div className="footer-column">
            <h4>Popular Tours</h4>
            <ul><li><Link href="/tours">Cultural Heritage Explorer</Link></li><li><Link href="/tours">Coastal Bliss &amp; Beyond</Link></li><li><Link href="/tours">Grand Ceylon Discovery</Link></li></ul>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <ul><li><a href="mailto:contact@reveraceylon.com">contact@reveraceylon.com</a></li><li><a href="tel:+94112345678">+94 11-234-5678</a></li><li>Colombo, Sri Lanka</li></ul>
          </div>
        </div>
        <div className="footer-bottom"><p>© {new Date().getFullYear()} Revera Ceylon Journeys. All rights reserved.</p></div>
      </footer>
      <a href="https://wa.me/94112345678" className="whatsapp-float" aria-label="Chat with Revera on WhatsApp" target="_blank" rel="noreferrer">
        <span aria-hidden="true">WA</span>
      </a>
    </>
  );
}
