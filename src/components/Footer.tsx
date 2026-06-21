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

const appBadges = [
  {
    label: 'App Store',
    image: 'https://assets.codmunity.gg/optimized/appstore-white-transparent.webp',
  },
  {
    label: 'Google Play',
    image: 'https://assets.codmunity.gg/optimized/google-play-white-transparent.webp',
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <section>
        <h2>Download our mobile app</h2>
        <p>Keep your CODMunity tools close with quick access on mobile.</p>
        <div className="footer-actions" aria-label="Mobile app stores">
          {appBadges.map((badge) => (
            <span className="footer-actions__badge" key={badge.label} aria-label={badge.label}>
              <img src={badge.image} alt="" aria-hidden="true" />
            </span>
          ))}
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
    </footer>
  );
}
