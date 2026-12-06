"use client";

import { Brand } from "./Brand";
import {
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconPin,
  IconYouTube,
} from "./icons";
import { useHomeHref } from "./use-home-href";

const productLinks = [
  "Minerals & Wellness",
  "Heart & Omega",
  "Skin & Collagen",
  "Protein & Fitness",
  "Protein Rich Snacks",
];

const companyLinks = [
  { id: "home", label: "Home" },
  { id: "products", label: "Products" },
  { id: "about", label: "About Us" },
  // { id: "faq", label: "FAQ" },
  { id: "location", label: "Contact" },
];

export function SiteFooter() {
  const homeHref = useHomeHref();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer vd-footer">
      <style jsx>{`
        .vd-footer {
          background: #071f40;
          color: #a8c6e4;
          padding: 36px 0 0;
        }

        .vd-footer :global(.container) {
          max-width: 100%;
          padding-left: clamp(20px, 5vw, 64px);
          padding-right: clamp(20px, 5vw, 64px);
        }

        /* Original logo with a soft light glow */
        .vd-footer__brand {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 22px;
          margin: -12px 0 12px -18px;
          border: none;
          border-radius: 16px;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 255, 255, 0.98) 0%,
            rgba(239, 248, 255, 0.94) 55%,
            rgba(7, 31, 64, 0) 100%
          );
        }

        .vd-footer__brand :global(img) {
          display: block;
          max-width: 220px;
          height: auto;
        }

        .vd-footer :global(.footer-about) {
          max-width: 360px;
          margin: 22px 0 24px;
          color: #a8c6e4;
          font-size: 15px;
          line-height: 1.85;
        }

        .vd-footer :global(.footer-col h4) {
          margin: 0 0 24px;
          color: #ffffff;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .vd-footer :global(.footer-col ul) {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .vd-footer :global(.footer-col ul a),
        .vd-footer :global(.footer-contact-line a) {
          color: #a8c6e4;
          text-decoration: none;
          transition: color 180ms ease;
        }

        .vd-footer :global(.footer-col ul a:hover),
        .vd-footer :global(.footer-contact-line a:hover) {
          color: #ffffff;
        }

        .vd-footer :global(.footer-contact-line) {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          margin-bottom: 22px;
          color: #b7cde5;
          font-size: 15px;
          line-height: 1.8;
          overflow-wrap: anywhere;
        }

        .vd-footer :global(.footer-contact-line svg) {
          width: 21px;
          height: 21px;
          flex-shrink: 0;
          margin-top: 3px;
          color: #27b8e5;
        }

        .vd-footer :global(.footer-social) {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .vd-footer :global(.footer-social a) {
          display: flex;
          width: 46px;
          height: 46px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          transition:
            background 180ms ease,
            transform 180ms ease;
        }

        .vd-footer :global(.footer-social a:hover) {
          transform: translateY(-2px);
          background: #0868c9;
        }

        .vd-footer :global(.footer-social svg) {
          width: 21px;
          height: 21px;
        }

        .vd-footer :global(.footer-bottom) {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          margin-top: 52px;
          padding: 24px 0;
          border-top: 1px solid rgba(185, 213, 242, 0.15);
          color: #80a4c9;
          font-size: 13px;
          line-height: 1.8;
        }

        .vd-footer :global(.footer-bottom a) {
          color: #c6d9ed;
          text-decoration: none;
        }

        .vd-footer :global(.footer-bottom a:hover) {
          color: #ffffff;
        }

        .vd-footer__tagline {
          margin: 0;
          color: #ffffff;
          font-size: 15px;
          font-weight: 700;
        }

        .vd-footer__tagline span {
          color: #36c6a0;
        }

        .vd-footer__contact-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        @media (max-width: 991px) {
          .vd-footer {
            padding-top: 48px;
          }

          .vd-footer :global(.footer-about) {
            max-width: 480px;
          }

          .vd-footer :global(.footer-bottom) {
            margin-top: 32px;
          }
        }

        @media (max-width: 575px) {
          .vd-footer {
            padding-top: 38px;
          }

          .vd-footer__brand {
            padding: 12px 16px;
            margin-left: -12px;
          }

          .vd-footer__brand :global(img) {
            max-width: 190px;
          }

          .vd-footer :global(.footer-col h4) {
            margin-bottom: 17px;
            font-size: 12px;
          }

          .vd-footer :global(.footer-col ul) {
            gap: 13px;
            font-size: 13px;
          }

          .vd-footer :global(.footer-contact-line) {
            gap: 10px;
            font-size: 13px;
          }

          .vd-footer :global(.footer-bottom) {
            flex-direction: column;
            padding: 20px 0;
            font-size: 12px;
          }
        }
      `}</style>

      <div className="container">
        <div className="row g-4">
          {/* Brand and company overview */}
          <div className="col-lg-4 col-md-12">
            <div className="vd-footer__brand">
              <Brand />
            </div>

            <p className="footer-about">
              VEDORA LIFESCIENCES is building a trusted B2B healthcare
              distribution network, connecting manufacturers and authorised
              suppliers with pharmacies, healthcare retailers, wellness
              stores, and eligible institutions.
            </p>

            <p className="vd-footer__tagline">
              Connecting Healthcare, <span>Delivering Trust.</span>
            </p>

            <div className="footer-social mt-4">
              <a
  href="tel:8928945887"
  aria-label="Call VEDORA LIFESCIENCES"
>
  <IconPhone />
</a>

<a
  href="https://www.google.com/maps/place/Sharddha+chs,plot+no+25+sector+13,Kalamboli+panvel/@19.0353589,73.0974459,1647m/data=!3m1!1e3!4m6!3m5!1s0x3be7e9007a67b0c3:0x10bbc086fabfc66c!8m2!3d19.03544!4d73.10045!16s%2Fg%2F11yr_hzt5c?entry=ttu"
  aria-label="Find VEDORA LIFESCIENCES on Google Maps"
  target="_blank"
  rel="noopener noreferrer"
>
  <IconPin />
</a>

              {/* <a
                href={homeHref("products")}
                aria-label="Explore our products"
              >
                <IconLinkedIn />
              </a>

              <a
                href={homeHref("network")}
                aria-label="Explore our distribution network"
              >
                <IconYouTube />
              </a> */}
            </div>
          </div>

          {/* Product categories */}
          <div className="col-6 col-lg-2 footer-col">
            <h4>Products</h4>

            <ul>
              {productLinks.map((label) => (
                <li key={label}>
                  <a href="#product-catalog">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company navigation */}
          <div className="col-6 col-lg-2 footer-col">
            <h4>Company</h4>

            <ul>
              {companyLinks.map((link) => (
                <li key={link.id}>
                  <a href={homeHref(link.id)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="col-lg-4 col-md-12 footer-col">
            <h4>Get in Touch</h4>

            <div className="footer-contact-line">
              <IconPin />
              <span>
                Sharddha CHS, Plot No. 25, Sector 13, Kalamboli, Panvel
                <br />
                Maharashtra - 410218
              </span>
            </div>

            <div className="footer-contact-line">
              <IconPhone />
              <a
                className="vd-footer__contact-link"
                href="tel:+918928945887"
              >
                +91 89289 45887
              </a>
            </div>

            <div className="footer-contact-line">
              <IconMail />
              <a
                className="vd-footer__contact-link"
                href="mailto:vedoralifesciencesin@gmail.com"
              >
                vedoralifesciencesin@gmail.com
              </a>
            </div>

            <div className="footer-contact-line">
              <IconPin />
              <a href={homeHref("location")}>
                Business enquiries and distribution partnerships
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} VEDORA LIFESCIENCES. All rights reserved.
          </span>

          <span>Connecting Healthcare, Delivering Trust.</span>
        </div>
      </div>
    </footer>
  );
}
