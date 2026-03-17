export default function Footer() {
  return (
    <footer className="border-t border-[#eee] py-32 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:grid-cols-[1.5fr_1.5fr_1fr_1fr_1fr]">
        {/* Logo column */}
        <div className="flex flex-col">
          {/* <a href="#" className="footer-logo block mb-8">
            <img src="/logo.png" alt="SJDetail logo" className="h-[2.2rem]" />
          </a>
          <ul className="social-links flex gap-6">
            <li>
              <a href="#">
                <ion-icon
                  class="social-icon h-6 w-6"
                  name="logo-instagram"
                ></ion-icon>
              </a>
            </li>
            <li>
              <a href="#">
                <ion-icon
                  class="social-icon h-6 w-6"
                  name="logo-facebook"
                ></ion-icon>
              </a>
            </li>
            <li>
              <a href="#">
                <ion-icon
                  class="social-icon h-6 w-6"
                  name="logo-twitter"
                ></ion-icon>
              </a>
            </li>
          </ul> */}

          <p className="copyright mt-auto text-sm leading-6 text-[#767676]">
            &copy; {new Date().getFullYear()} SJDetail. All rights reserved.
          </p>
        </div>

        {/* Contact */}
        <div>
          <p className="footer-heading text-lg font-medium mb-10 text-[#333]">
            Contact us
          </p>
          <address className="not-italic text-base leading-6">
            <p className="address mb-4 text-[#555]">
              San Jose, CA <br />
              Serving surrounding areas
            </p>
            <p className="flex flex-col gap-2 text-[#767676]">
              <a
                href="tel:+14080000000"
                className="footer-link hover:text-[#555] transition"
              >
                (408) 000-0000
              </a>
              <a
                href="mailto:hello@sjdetail.com"
                className="footer-link hover:text-[#555] transition"
              >
                hello@sjdetail.com
              </a>
            </p>
          </address>
        </div>

        {/* Column 3 */}
        <div>
          <p className="footer-heading text-lg font-medium mb-10 text-[#333]">
            Services
          </p>
          <ul className="footer-nav flex flex-col gap-6">
            <li>
              <a
                href="#services"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Exterior detailing
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Interior detailing
              </a>
            </li>
            <li>
              <a
                href="#packages"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Full detail packages
              </a>
            </li>
            <li>
              <a
                href="#"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Add-ons & coatings
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <p className="footer-heading text-lg font-medium mb-10 text-[#333]">
            Support
          </p>
          <ul className="footer-nav flex flex-col gap-6">
            <li>
              <a
                href="#contact"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Service area
              </a>
            </li>
            <li>
              <a
                href="#"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                FAQs
              </a>
            </li>
            <li>
              <a
                href="#"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Refunds
              </a>
            </li>
            <li>
              <a
                href="#"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Terms + privacy
              </a>
            </li>
          </ul>
        </div>

        {/* Column 5 */}
        <div>
          <p className="footer-heading text-lg font-medium mb-10 text-[#333]">
            Company
          </p>
          <ul className="footer-nav flex flex-col gap-6">
            <li>
              <a
                href="#"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Reviews
              </a>
            </li>
            <li>
              <a
                href="#"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Careers
              </a>
            </li>
            <li>
              <a
                href="#"
                className="footer-link text-[#767676] hover:text-[#555] transition"
              >
                Blog
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
