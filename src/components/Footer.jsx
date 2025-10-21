import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4">
      <div className="container text-center">
        <p className="mb-0">
          © {new Date().getFullYear()} <strong>BuzzBear</strong> — All rights reserved.
        </p>
        <div className="mt-2">
          <a href="#" className="text-warning me-3"><i className="bi bi-facebook"></i></a>
          <a href="#" className="text-warning me-3"><i className="bi bi-instagram"></i></a>
          <a href="#" className="text-warning"><i className="bi bi-linkedin"></i></a>
        </div>
      </div>
    </footer>
  );
}
