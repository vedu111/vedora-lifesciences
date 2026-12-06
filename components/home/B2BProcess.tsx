"use client";

import React from "react";
import {
  Building2,
  Dumbbell,
  FileCheck2,
  Headphones,
  PackageCheck,
  ShieldCheck,
  Stethoscope,
  Store,
} from "lucide-react";

const TRUST_PILLARS = [
  { icon: ShieldCheck, label: "100% Authorised Sourcing" },
  { icon: FileCheck2, label: "GST-Compliant Invoicing" },
  { icon: PackageCheck, label: "Fresh Batch & Shelf-Life Checked" },
  { icon: Headphones, label: "Dedicated B2B Sales Desk" },
];

const PARTNER_SEGMENTS = [
  {
    icon: Building2,
    title: "Retail Pharmacies & Chemists",
    description:
      "Fast-moving daily multivitamins, minerals, omega-3, and bone-health essentials with consistent replenishment.",
  },
  {
    icon: Store,
    title: "Wellness & Health Stores",
    description:
      "Clean-label plant proteins, marine collagen, hydration sachets, and protein-rich snacks for modern wellness shoppers.",
  },
  {
    icon: Stethoscope,
    title: "Clinics & Healthcare Institutions",
    description:
      "Authentic nutraceuticals sourced from authorised channels with proper batch documentation and GST billing.",
  },
  {
    icon: Dumbbell,
    title: "Gyms, Nutritionists & Retail Chains",
    description:
      "Bulk procurement of sports nutrition, creatine, electrolytes, and everyday high-protein snack lines.",
  },
];

const ORDER_STEPS = [
  {
    num: "01",
    title: "Select Products or Brand Range",
    description:
      "Browse categories, filter by brand, or build a multi-product B2B quote list directly on the site.",
  },
  {
    num: "02",
    title: "Get Wholesale Rates & Availability",
    description:
      "Receive B2B trade margins, pack options, MOQ, and batch details promptly from our sales desk.",
  },
  {
    num: "03",
    title: "GST Billing & Reliable Dispatch",
    description:
      "Confirmed orders are packed and dispatched cleanly from our Panvel, Maharashtra distribution hub.",
  },
];

export function B2BProcess() {
  return (
    <section className="vd-b2b-section" aria-label="B2B Partners and Process">
      <div className="vd-b2b-inner">
        {/* Institutional Trust Pillars */}
        <div className="vd-trust-bar">
          {TRUST_PILLARS.map((item) => (
            <div key={item.label} className="vd-trust-item">
              <span className="vd-trust-icon" aria-hidden="true">
                <item.icon size={20} strokeWidth={2} />
              </span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Who We Serve */}
        <div className="vd-partners">
          <div className="vd-section-head">
            <div className="eyebrow">Who We Serve</div>
            <h2 className="vd-b2b-heading">
              Built for Healthcare &amp; <span>Wellness Businesses</span>
            </h2>
          </div>

          <div className="vd-partners-grid">
            {PARTNER_SEGMENTS.map((seg) => (
              <article key={seg.title} className="vd-partner-card">
                <div className="vd-partner-icon" aria-hidden="true">
                  <seg.icon size={22} strokeWidth={1.85} />
                </div>
                <h3 className="vd-partner-title">{seg.title}</h3>
                <p className="vd-partner-desc">{seg.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* How B2B Ordering Works */}
        <div className="vd-process-box">
          <div className="vd-process-head">
            <div>
              <div className="eyebrow">Simple B2B Procurement</div>
              <h2 className="vd-b2b-heading vd-b2b-heading--sm">
                From Enquiry to Dispatch in <span>3 Steps</span>
              </h2>
            </div>

            <div className="vd-process-actions">
              <a href="#product-catalog" className="btn btn-teal">
                Explore Product Catalogue
              </a>
              <a href="#location" className="btn btn-outline-teal">
                Start a B2B Partnership
              </a>
            </div>
          </div>

          <div className="vd-process-grid">
            {ORDER_STEPS.map((step) => (
              <div key={step.num} className="vd-process-step">
                <span className="vd-step-num">{step.num}</span>
                <div>
                  <h3 className="vd-step-title">{step.title}</h3>
                  <p className="vd-step-desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
