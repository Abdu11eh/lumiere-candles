import './footer.css';

function Footer() {
  return (
    <footer id="contact" className="lc-footer">
      <div className="container">

        <div className="row justify-content-between align-items-start g-5">

          <div className="col-lg-4 col-md-12">
            <p className="lc-footer-brand">Lumière</p>
            <p className="lc-footer-brand-sub">Candles</p>
            <p className="lc-footer-tagline">
              Hand-poured with love.<br />
              Made for quiet moments.
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <p className="lc-footer-heading">Get in touch</p>
            <a href="mailto:hello@lumierecandles.com" className="lc-footer-email">
              hello@lumierecandles.com
            </a>
            <p className="lc-footer-address">
              Karachi, Pakistan
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <p className="lc-footer-heading">Follow us</p>
            <div className="lc-social-links">

              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="lc-social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="#c9a96e" strokeWidth="1.5"/>
                  <circle cx="12" cy="12" r="5" stroke="#c9a96e" strokeWidth="1.5"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="#c9a96e"/>
                </svg>
                Instagram
              </a>

              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="lc-social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Facebook
              </a>

              <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="lc-social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.477 2 2 6.477 2 12C2 16.236 4.636 19.855 8.356 21.355C8.276 20.565 8.2 19.347 8.397 18.484C8.577 17.706 9.557 13.57 9.557 13.57C9.557 13.57 9.265 12.986 9.265 12.114C9.265 10.739 10.063 9.713 11.057 9.713C11.9 9.713 12.327 10.342 12.327 11.099C12.327 11.944 11.794 13.208 11.519 14.381C11.289 15.362 12.01 16.163 12.976 16.163C14.727 16.163 16.078 14.312 16.078 11.67C16.078 9.33 14.407 7.706 12.02 7.706C9.262 7.706 7.647 9.768 7.647 11.899C7.647 12.746 7.97 13.655 8.373 14.151C8.453 14.248 8.464 14.333 8.441 14.432L8.136 15.649C8.093 15.831 7.994 15.869 7.806 15.782C6.565 15.197 5.769 13.398 5.769 11.863C5.769 8.773 8.008 5.935 12.26 5.935C15.687 5.935 18.344 8.367 18.344 11.623C18.344 15.025 16.19 17.757 13.188 17.757C12.19 17.757 11.25 17.241 10.928 16.633L10.327 18.916C10.102 19.775 9.499 20.857 9.1 21.516C10.044 21.826 11.002 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2Z" stroke="#c9a96e" strokeWidth="1" fill="none"/>
                </svg>
                Pinterest
              </a>

              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="lc-social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.59 6.69C18.6319 6.55041 17.7496 6.10308 17.07 5.42C16.3904 4.73692 15.943 3.85461 15.8 2.9H12.29V15.77C12.262 16.4277 11.9791 17.0491 11.5026 17.5041C11.026 17.959 10.3929 18.2126 9.735 18.21C8.33 18.21 7.16 17.06 7.16 15.64C7.16 13.94 8.78 12.64 10.47 13.14V9.57C6.83 9.1 3.64 11.97 3.64 15.64C3.64 19.21 6.57 22 9.73 22C13.12 22 15.82 19.3 15.82 15.9V9.17C17.1477 10.1191 18.7485 10.6303 20.39 10.63V7.12C20.1087 7.12 19.8366 7.09 19.59 6.69Z" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                TikTok
              </a>

            </div>
          </div>

        </div>

        <div className="lc-footer-bottom">
          <div className="lc-footer-divider"></div>
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <p className="lc-footer-copy">© 2026 Lumière Candles. All rights reserved.</p>
            <div className="lc-footer-links">
             <button className="lc-footer-link">Privacy Policy</button>
             <button className="lc-footer-link">Terms of Service</button>
             <button className="lc-footer-link">Shipping Info</button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;