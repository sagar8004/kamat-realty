import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer dark">
      <div className="wrap footer-top">
        <div className="footer-grid">
          <div>
            <h5>Kamat Realty</h5>
            <p className="max-56">With operations commenced in 2016, Kamat Realty has successfully delivered various projects across North Goa, specialising in residential, commercial and hotel properties.</p>
          </div>
          <div>
            <h5>Address</h5>
            <p>501, Kamat Metropolis-2,<br/>Behind Caculo Mall, St. Inez,<br/>Panaji, Goa – 403001</p>
          </div>
          <div>
            <h5>Contact</h5>
            <Link href="tel:+918767030983">+91 8767030983</Link>
            <Link href="tel:+917822972470">+91 78229 72470</Link>
            <Link href="mailto:sales@kamatrealty.com">sales@kamatrealty.com</Link>
          </div>
          <div>
            <h5>Navigate</h5>
            <Link href="/">Home</Link>
            <Link href="/#projects">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="#contact">Contact</Link>
          </div>
        </div>
      </div>
      <div className="wrap footer-logo" style={{ display: 'flex', justifyContent: 'center', opacity: 0.15, padding: '40px 0' }}>
        <img src="/logo.png" alt="Kamat Realty" style={{ maxWidth: '100%', height: 'auto', maxHeight: '120px' }} />
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 Kamat Realty. All rights reserved.</span>
        <span>Panjim, Goa</span>
      </div>
    </footer>
  );
}
