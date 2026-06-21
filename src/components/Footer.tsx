const socialLinks = [
  {
    label: 'Instagram',
    icon: 'https://assets.codmunity.gg/optimized/instagram-square-white-icon.svg',
  },
  {
    label: 'TikTok',
    icon: 'https://assets.codmunity.gg/optimized/tiktok-white-icon.svg',
  },
  {
    label: 'X',
    icon: 'https://assets.codmunity.gg/optimized/x-square-white-icon.svg',
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <section>
        <h2>Download our mobile app</h2>
        <p>Keep your CODMunity tools close with quick access on mobile.</p>
        <div className="footer-actions" aria-label="Mobile app stores">
          <span>App Store</span>
          <span>Google Play</span>
        </div>
      </section>

      <section>
        <h2>Follow us on socials</h2>
        <div className="footer-socials" aria-label="Social links">
          {socialLinks.map((social) => (
            <span className="footer-socials__icon" key={social.label} aria-label={social.label}>
              <img src={social.icon} alt="" aria-hidden="true" />
            </span>
          ))}
        </div>
      </section>

      <nav className="footer-links" aria-label="Footer links">
        <span>Metas</span>
        <span>Tools</span>
        <span>Competitive</span>
        <span>Terms</span>
        <span>Privacy Policy</span>
      </nav>
    </footer>
  );
}
