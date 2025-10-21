import React from "react";

export default function HeroSection() {
  return (
    <section className="text-center bg-warning py-5 text-dark">
      <div className="container">
        <h1 className="display-4 fw-bold">Build Buzz. Be Bold.</h1>
        <p className="lead mb-4">
          At <strong>BuzzBear</strong>, we craft marketing strategies that roar loud and reach far.
        </p>
        <a href="#contact" className="btn btn-dark btn-lg rounded-pill">
          Let’s Get Started
        </a>
      </div>
    </section>
  );
}
