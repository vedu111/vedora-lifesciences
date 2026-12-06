"use client";

import React, { useState } from "react";
import { Clock, Mail, MessageCircle } from "lucide-react";
import { IconMail, IconPhone, IconPin } from "../icons";
import { Reveal } from "../Reveal";

const WHATSAPP_NUMBER = "918928945887";

const BUSINESS_TYPES = [
  "Retail Pharmacy / Chemist",
  "Wellness / Health Store",
  "Clinic / Hospital",
  "Gym / Fitness Centre",
  "Sub-Distributor / Wholesaler",
  "Other Institution",
];

export function Location() {
  const phone = "+91 89289 45887";
  const telHref = "tel:+918928945887";
  const email = "vedoralifesciencesin@gmail.com";

  const mapsUrl =
    "https://www.google.com/maps/place/Sharddha+chs,plot+no+25+sector+13,Kalamboli+panvel/@19.0353589,73.0974459,1647m/data=!3m1!1e3!4m6!3m5!1s0x3be7e9007a67b0c3:0x10bbc086fabfc66c!8m2!3d19.03544!4d73.10045!16s%2Fg%2F11yr_hzt5c?entry=ttu";

  const [contactName, setContactName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [contactPhone, setContactPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");

  const buildEnquiryText = () => {
    const lines = [
      "Hello VEDORA LIFESCIENCES,",
      "",
      "New B2B Distribution Enquiry:",
      `*Name:* ${contactName.trim() || "—"}`,
      `*Business / Pharmacy:* ${businessName.trim() || "—"}`,
      `*Business Type:* ${businessType}`,
      `*Phone / WhatsApp:* ${contactPhone.trim() || "—"}`,
    ];
    if (city.trim()) lines.push(`*City / Area:* ${city.trim()}`);
    if (notes.trim()) lines.push(`*Requirement / Products:* ${notes.trim()}`);
    lines.push("", "Please share wholesale rates, MOQ, and terms. Thank you.");
    return lines.join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildEnquiryText()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const emailSubject = encodeURIComponent(
    `B2B Enquiry — ${businessName.trim() || "New Business Partner"}`
  );
  const emailBody = encodeURIComponent(buildEnquiryText().replace(/\*/g, ""));

  return (
    <section className="section bg-sand" id="location">
      <div className="container">
          <div className="vd-contact-head">
          <span className="eyebrow">Contact &amp; B2B Enquiries</span>
          <h2 className="vd-b2b-heading">
            Partner With <span>Vedora Lifesciences</span>
          </h2>
        </div>

        <div className="vd-contact-grid">
          {/* Left: Structured B2B Enquiry Form */}
          <Reveal className="vd-enquiry-card">
            <h3 className="vd-enquiry-title">Request Wholesale Quote</h3>
            <p className="vd-enquiry-desc">
              Fill in your business details to send a structured enquiry
              directly to our B2B sales desk on WhatsApp or Email.
            </p>

            <form onSubmit={handleWhatsAppSubmit} className="vd-enquiry-form">
              <div className="vd-form-grid">
                <div className="vd-form-field">
                  <label htmlFor="vd-enq-name">Your Name *</label>
                  <input
                    id="vd-enq-name"
                    type="text"
                    required
                    placeholder="e.g. Rajesh Patil"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                  />
                </div>

                <div className="vd-form-field">
                  <label htmlFor="vd-enq-biz">
                    Pharmacy / Business Name *
                  </label>
                  <input
                    id="vd-enq-biz"
                    type="text"
                    required
                    placeholder="e.g. MedPlus Pharmacy"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                  />
                </div>

                <div className="vd-form-field">
                  <label htmlFor="vd-enq-type">Business Type</label>
                  <select
                    id="vd-enq-type"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                  >
                    {BUSINESS_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="vd-form-field">
                  <label htmlFor="vd-enq-phone">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="vd-enq-phone"
                    type="tel"
                    required
                    placeholder="e.g. +91 98XXXXXXXX"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="vd-form-field">
                <label htmlFor="vd-enq-city">City / Area (optional)</label>
                <input
                  id="vd-enq-city"
                  type="text"
                  placeholder="e.g. Navi Mumbai, Pune, Thane"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div className="vd-form-field">
                <label htmlFor="vd-enq-notes">
                  Products / Requirement Notes (optional)
                </label>
                <textarea
                  id="vd-enq-notes"
                  rows={3}
                  placeholder="Mention brands, categories, or approximate order quantities..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="vd-form-actions">
                <button type="submit" className="btn btn-coral">
                  <MessageCircle size={18} />
                  Send via WhatsApp
                </button>
                <a
                  href={`mailto:${email}?subject=${emailSubject}&body=${emailBody}`}
                  className="btn btn-outline-teal"
                >
                  <Mail size={18} />
                  Send via Email
                </a>
              </div>
            </form>
          </Reveal>

          {/* Right: Distribution Desk Card + Map */}
          <div className="vd-contact-right">
            <Reveal className="loc-card">
              <span className="eyebrow">Distribution Desk</span>

              <div className="loc-line">
                <span className="li" aria-hidden="true">
                  <IconPin />
                </span>
                <div>
                  <div className="lt">Office &amp; Dispatch Hub</div>
                  <p className="loc-address">
                    Room No. 05, Sharddha CHS, 2nd Floor,
                    <br />
                    Plot No. 25, Sector 13, Kalamboli Node,
                    <br />
                    Raigarh, Panvel, Maharashtra - 410218
                  </p>
                </div>
              </div>

              <div className="loc-line">
                <span className="li" aria-hidden="true">
                  <IconPhone />
                </span>
                <div>
                  <div className="lt">Sales &amp; Order Desk</div>
                  <a href={telHref}>{phone}</a>
                </div>
              </div>

              <div className="loc-line">
                <span className="li" aria-hidden="true">
                  <IconMail />
                </span>
                <div>
                  <div className="lt">Business Email</div>
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </div>

              <div className="loc-line">
                <span className="li" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div>
                  <div className="lt">Business Hours</div>
                  <span>Mon – Sat · 9:30 AM – 7:00 PM IST</span>
                </div>
              </div>

              <div className="mt-3">
                <a
                  className="btn btn-teal"
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </div>
            </Reveal>

            <Reveal className="map-embed reveal-d1">
              <iframe
                src="https://maps.google.com/maps?q=19.03544,73.10045&z=16&output=embed"
                width="100%"
                height="185"
                style={{
                  border: 0,
                  borderRadius: "12px",
                }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Sharddha CHS Kalamboli location"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
