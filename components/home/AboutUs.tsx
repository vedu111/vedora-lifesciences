"use client";

import React from "react";
import {
  Building2,
  Dumbbell,
  ShieldCheck,
  Stethoscope,
  Store,
  TrendingUp,
  Truck,
} from "lucide-react";

const companyHighlights = [
  {
    icon: Building2,
    value: "B2B",
    label: "Healthcare Distribution",
    color: "blue",
  },
  {
    icon: ShieldCheck,
    value: "Quality",
    label: "Focused Sourcing",
    color: "green",
  },
  {
    icon: Truck,
    value: "Reliable",
    label: "Supply Operations",
    color: "blue",
  },
  {
    icon: TrendingUp,
    value: "Growth",
    label: "Long-Term Partnerships",
    color: "green",
  },
];

const partnerSegments = [
  {
    icon: Building2,
    title: "Retail Pharmacies & Chemists",
    description:
      "Fast-moving multivitamins, minerals, omega-3, and bone-health essentials with consistent replenishment.",
  },
  {
    icon: Store,
    title: "Wellness & Health Stores",
    description:
      "Clean-label plant proteins, marine collagen, hydration sachets, and protein-rich snacks.",
  },
  {
    icon: Stethoscope,
    title: "Clinics & Hospitals",
    description:
      "Authentic nutraceuticals sourced from authorised channels with batch documentation and GST billing.",
  },
  {
    icon: Dumbbell,
    title: "Gyms & Institutions",
    description:
      "Bulk procurement of sports nutrition, creatine, electrolytes, and high-protein snack lines.",
  },
];

export default function AboutUs() {
  return (
    <section className="vedora-about" id="about">
      <div className="va-container">
        <div className="va-main">
          <div className="va-copy">
            <div className="va-eyebrow">About Us</div>

            <h2 className="va-heading">
              Your Trusted Partner in{" "}
              <span>Healthcare Distribution</span>
            </h2>

            <p className="va-description">
             VEDORA LIFESCIENCES is a B2B distributor of nutraceutical and healthcare products, serving pharmacies, healthcare retailers, wellness stores, and institutions. We focus on dependable sourcing, competitive procurement, reliable product supply, and responsive service to help our partners grow.
            </p>

            <div className="va-highlights">
              {companyHighlights.map((item) => (
                <div className="va-highlight" key={item.label}>
                  <div className={`va-icon ${item.color}`}>
                    <item.icon size={22} strokeWidth={1.75} />
                  </div>

                  <div>
                    <p className="va-highlight-value">
                      {item.value}
                    </p>
                    <p className="va-highlight-label">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="va-visual">
            <div className="va-image-frame">
              <img
                className="va-image"
                src="/img/about-us.png"
                alt="Healthcare distribution, supplement products, and professional supply operations"
                loading="lazy"
              />
            </div>

            
          </div>
        </div>
      </div>

      <div className="va-principles">
        <div className="va-container">
          <div className="va-principles-grid">
            {partnerSegments.map((item) => (
              <article className="va-principle" key={item.title}>
                <div className="va-principle-icon"><item.icon size={22} strokeWidth={1.85} /></div>
                <div>
                  <h3 className="va-principle-title">{item.title}</h3>
                  <p className="va-principle-description">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
