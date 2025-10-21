import React from "react";

export default function Services() {
  const services = [
    { icon: "bi bi-graph-up-arrow", title: "Social Media Marketing", desc: "Grow your reach and engagement across all platforms." },
    { icon: "bi bi-search", title: "SEO Optimization", desc: "Rank higher and be found when it matters most." },
    { icon: "bi bi-bullseye", title: "Paid Advertising", desc: "Run smart ad campaigns that deliver measurable results." },
    { icon: "bi bi-camera-video", title: "Content Creation", desc: "Creative visuals and stories that make your brand memorable." },
  ];

  return (
    <section id="services" className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Our Services</h2>
        <div className="row">
          {services.map((s, i) => (
            <div key={i} className="col-md-3 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <i className={`${s.icon} display-5 text-warning mb-3`}></i>
                  <h5 className="card-title fw-bold">{s.title}</h5>
                  <p className="text-muted">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
