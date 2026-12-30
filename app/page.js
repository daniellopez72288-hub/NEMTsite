"use client";

import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.get("email"),
          phone: data.get("phone"),
          area: data.get("area"),
          interest: data.get("interest"),
          frequency: data.get("frequency"),
          consent: data.get("consent") === "on",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setStatus("Thank you! Your interest has been recorded.");
      form.reset();
    } catch (error) {
      setStatus(
        error.message || "We couldn't save your response. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <a className="brand" href="#">
            <span className="brand-icon">A</span>
            Amivio
          </a>

          <a className="button button-small" href="#waitlist">
            Join the waitlist
          </a>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-content">
            <p className="eyebrow">A local service in planning</p>

            <h1>
              A little company.
              <span> A lot more independence.</span>
            </h1>

            <p className="hero-description">
              We’re exploring friendly visits, rides to appointments, and help
              with everyday errands for older adults in Bergen and Morris
              counties and nearby parts of Sussex County.
            </p>

            <div className="hero-actions">
              <a className="button" href="#waitlist">
                Join the waitlist
              </a>

              <a className="text-link" href="#services">
                Explore our ideas
              </a>
            </div>

            <p className="small-note">
              No payment. No booking. No obligation.
            </p>
          </div>

          <div className="hero-card">
            <span className="heart" aria-hidden="true">
              ♥
            </span>

            <h2>Everyday help, with a personal touch.</h2>

            <p>
              A familiar face for appointments, errands, outings, or a
              friendly visit at home.
            </p>
          </div>
        </section>

        <section className="services container" id="services">
          <p className="eyebrow">What we’re exploring</p>

          <h2>Help with the everyday.</h2>

          <p className="section-description">
            We’re learning what would be most helpful to local families.
          </p>

          <div className="service-grid">
            <article className="service-card">
              <h3>Appointments</h3>
              <p>
                A planned ride, accompaniment to the office, and waiting if
                arranged.
              </p>
            </article>

            <article className="service-card">
              <h3>Groceries and errands</h3>
              <p>
                Company while shopping, picking up prescriptions, or taking
                care of everyday errands.
              </p>
            </article>

            <article className="service-card">
              <h3>Companionship at home</h3>
              <p>
                A friendly visit for conversation, a cup of coffee, or a game
                of cards.
              </p>
            </article>

            <article className="service-card">
              <h3>Regular check-ins</h3>
              <p>
                Scheduled social visits or calls, with updates to authorized
                family members if requested.
              </p>
            </article>

            <article className="service-card">
              <h3>Everyday tasks</h3>
              <p>
                Simple help such as bringing in mail, organizing groceries, or
                setting up a video call.
              </p>
            </article>

            <article className="service-card">
              <h3>Social outings</h3>
              <p>
                A companion for lunch, a salon appointment, church, or a visit
                with a friend.
              </p>
            </article>
          </div>

          <p className="service-note">
            These services are being researched and are subject to applicable
            licensing and insurance requirements. Amivio is not accepting
            bookings yet.
          </p>
        </section>

        <section className="waitlist-section" id="waitlist">
          <div className="container waitlist-grid">
            <div>
              <p className="eyebrow">Help shape Amivio</p>

              <h2>Would this make life a little easier?</h2>

              <p>
                Whether you’re looking for yourself or a loved one, join our
                interest list to hear about a possible launch.
              </p>

              <p>
                We ask for your email and general area. A phone number and the
                other questions are optional.
              </p>
            </div>

            <form className="waitlist-form" onSubmit={handleSubmit}>
              <h3>Join the waitlist</h3>
              <p>No booking or payment required.</p>

              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@example.com"
              />

              <label htmlFor="phone">Phone number (optional)</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={25}
                placeholder="(201) 555-0123"
              />

              <label htmlFor="area">Your area</label>
              <select id="area" name="area" required defaultValue="">
                <option value="" disabled>
                  Select your area
                </option>
                <option>Bergen County</option>
                <option>Morris County</option>
                <option>Sussex County</option>
                <option>Other nearby area</option>
              </select>

              <details className="optional-questions">
                <summary>Tell us more (optional)</summary>

                <label htmlFor="interest">What interests you most?</label>
                <select id="interest" name="interest" defaultValue="">
                  <option value="">Choose an option</option>
                  <option>Medical appointments</option>
                  <option>Groceries and errands</option>
                  <option>Companionship at home</option>
                  <option>Regular check-ins</option>
                  <option>Everyday tasks</option>
                  <option>Social outings</option>
                  <option>A mix of services</option>
                  <option>Not sure yet</option>
                </select>

                <label htmlFor="frequency">
                  How often might you need assistance?
                </label>
                <select id="frequency" name="frequency" defaultValue="">
                  <option value="">Choose an option</option>
                  <option>Occasionally</option>
                  <option>Once or twice a month</option>
                  <option>Once a week</option>
                  <option>Multiple times a week</option>
                  <option>Not sure yet</option>
                </select>
              </details>

              <label className="consent">
                <input type="checkbox" name="consent" required />
                <span>
                  I agree to receive email updates about the proposed service.
                </span>
              </label>

              <button className="button submit-button" disabled={loading}>
                {loading ? "Submitting..." : "Join the waitlist"}
              </button>

              {status && (
                <p className="form-status" role="status">
                  {status}
                </p>
              )}

              <p className="privacy-note">
                Please don’t include medical or payment information.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <strong>Amivio</strong>
          <p>Local service in development · Northern New Jersey</p>
        </div>
      </footer>
    </>
  );
}
