"use client";

import { useState } from "react";
import "./contact.css";

/* =========================================================
   COUNTRY CODES
   ========================================================= */

const countryCodes = [
  { name: "Afghanistan", code: "+93", flag: "🇦🇫" },
  { name: "Albania", code: "+355", flag: "🇦🇱" },
  { name: "Algeria", code: "+213", flag: "🇩🇿" },
  { name: "Andorra", code: "+376", flag: "🇦🇩" },
  { name: "Angola", code: "+244", flag: "🇦🇴" },
  { name: "Antigua and Barbuda", code: "+1-268", flag: "🇦🇬" },
  { name: "Argentina", code: "+54", flag: "🇦🇷" },
  { name: "Armenia", code: "+374", flag: "🇦🇲" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Austria", code: "+43", flag: "🇦🇹" },
  { name: "Azerbaijan", code: "+994", flag: "🇦🇿" },

  { name: "Bahamas", code: "+1-242", flag: "🇧🇸" },
  { name: "Bahrain", code: "+973", flag: "🇧🇭" },
  { name: "Bangladesh", code: "+880", flag: "🇧🇩" },
  { name: "Barbados", code: "+1-246", flag: "🇧🇧" },
  { name: "Belarus", code: "+375", flag: "🇧🇾" },
  { name: "Belgium", code: "+32", flag: "🇧🇪" },
  { name: "Belize", code: "+501", flag: "🇧🇿" },
  { name: "Benin", code: "+229", flag: "🇧🇯" },
  { name: "Bhutan", code: "+975", flag: "🇧🇹" },
  { name: "Bolivia", code: "+591", flag: "🇧🇴" },
  { name: "Bosnia and Herzegovina", code: "+387", flag: "🇧🇦" },
  { name: "Botswana", code: "+267", flag: "🇧🇼" },
  { name: "Brazil", code: "+55", flag: "🇧🇷" },
  { name: "Brunei", code: "+673", flag: "🇧🇳" },
  { name: "Bulgaria", code: "+359", flag: "🇧🇬" },
  { name: "Burkina Faso", code: "+226", flag: "🇧🇫" },
  { name: "Burundi", code: "+257", flag: "🇧🇮" },

  { name: "Cambodia", code: "+855", flag: "🇰🇭" },
  { name: "Cameroon", code: "+237", flag: "🇨🇲" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Cape Verde", code: "+238", flag: "🇨🇻" },
  { name: "Central African Republic", code: "+236", flag: "🇨🇫" },
  { name: "Chad", code: "+235", flag: "🇹🇩" },
  { name: "Chile", code: "+56", flag: "🇨🇱" },
  { name: "China", code: "+86", flag: "🇨🇳" },
  { name: "Colombia", code: "+57", flag: "🇨🇴" },
  { name: "Comoros", code: "+269", flag: "🇰🇲" },
  { name: "Congo", code: "+242", flag: "🇨🇬" },
  { name: "Costa Rica", code: "+506", flag: "🇨🇷" },
  { name: "Croatia", code: "+385", flag: "🇭🇷" },
  { name: "Cuba", code: "+53", flag: "🇨🇺" },
  { name: "Cyprus", code: "+357", flag: "🇨🇾" },
  { name: "Czech Republic", code: "+420", flag: "🇨🇿" },

  { name: "Denmark", code: "+45", flag: "🇩🇰" },
  { name: "Djibouti", code: "+253", flag: "🇩🇯" },
  { name: "Dominica", code: "+1-767", flag: "🇩🇲" },
  { name: "Dominican Republic", code: "+1-809", flag: "🇩🇴" },

  { name: "Ecuador", code: "+593", flag: "🇪🇨" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "El Salvador", code: "+503", flag: "🇸🇻" },
  { name: "Estonia", code: "+372", flag: "🇪🇪" },
  { name: "Eswatini", code: "+268", flag: "🇸🇿" },
  { name: "Ethiopia", code: "+251", flag: "🇪🇹" },

  { name: "Fiji", code: "+679", flag: "🇫🇯" },
  { name: "Finland", code: "+358", flag: "🇫🇮" },
  { name: "France", code: "+33", flag: "🇫🇷" },

  { name: "Gabon", code: "+241", flag: "🇬🇦" },
  { name: "Gambia", code: "+220", flag: "🇬🇲" },
  { name: "Georgia", code: "+995", flag: "🇬🇪" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "Ghana", code: "+233", flag: "🇬🇭" },
  { name: "Greece", code: "+30", flag: "🇬🇷" },
  { name: "Grenada", code: "+1-473", flag: "🇬🇩" },
  { name: "Guatemala", code: "+502", flag: "🇬🇹" },
  { name: "Guinea", code: "+224", flag: "🇬🇳" },
  { name: "Guyana", code: "+592", flag: "🇬🇾" },

  { name: "Haiti", code: "+509", flag: "🇭🇹" },
  { name: "Honduras", code: "+504", flag: "🇭🇳" },
  { name: "Hungary", code: "+36", flag: "🇭🇺" },

  { name: "Iceland", code: "+354", flag: "🇮🇸" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "Indonesia", code: "+62", flag: "🇮🇩" },
  { name: "Iran", code: "+98", flag: "🇮🇷" },
  { name: "Iraq", code: "+964", flag: "🇮🇶" },
  { name: "Ireland", code: "+353", flag: "🇮🇪" },
  { name: "Israel", code: "+972", flag: "🇮🇱" },
  { name: "Italy", code: "+39", flag: "🇮🇹" },

  { name: "Jamaica", code: "+1-876", flag: "🇯🇲" },
  { name: "Japan", code: "+81", flag: "🇯🇵" },
  { name: "Jordan", code: "+962", flag: "🇯🇴" },

  { name: "Kazakhstan", code: "+7", flag: "🇰🇿" },
  { name: "Kenya", code: "+254", flag: "🇰🇪" },
  { name: "Kiribati", code: "+686", flag: "🇰🇮" },
  { name: "Kuwait", code: "+965", flag: "🇰🇼" },
  { name: "Kyrgyzstan", code: "+996", flag: "🇰🇬" },

  { name: "Laos", code: "+856", flag: "🇱🇦" },
  { name: "Latvia", code: "+371", flag: "🇱🇻" },
  { name: "Lebanon", code: "+961", flag: "🇱🇧" },
  { name: "Lesotho", code: "+266", flag: "🇱🇸" },
  { name: "Liberia", code: "+231", flag: "🇱🇷" },
  { name: "Libya", code: "+218", flag: "🇱🇾" },
  { name: "Liechtenstein", code: "+423", flag: "🇱🇮" },
  { name: "Lithuania", code: "+370", flag: "🇱🇹" },
  { name: "Luxembourg", code: "+352", flag: "🇱🇺" },

  { name: "Madagascar", code: "+261", flag: "🇲🇬" },
  { name: "Malawi", code: "+265", flag: "🇲🇼" },
  { name: "Malaysia", code: "+60", flag: "🇲🇾" },
  { name: "Maldives", code: "+960", flag: "🇲🇻" },
  { name: "Mali", code: "+223", flag: "🇲🇱" },
  { name: "Malta", code: "+356", flag: "🇲🇹" },
  { name: "Mauritania", code: "+222", flag: "🇲🇷" },
  { name: "Mauritius", code: "+230", flag: "🇲🇺" },
  { name: "Mexico", code: "+52", flag: "🇲🇽" },
  { name: "Moldova", code: "+373", flag: "🇲🇩" },
  { name: "Monaco", code: "+377", flag: "🇲🇨" },
  { name: "Mongolia", code: "+976", flag: "🇲🇳" },
  { name: "Montenegro", code: "+382", flag: "🇲🇪" },
  { name: "Morocco", code: "+212", flag: "🇲🇦" },
  { name: "Mozambique", code: "+258", flag: "🇲🇿" },
  { name: "Myanmar", code: "+95", flag: "🇲🇲" },

  { name: "Namibia", code: "+264", flag: "🇳🇦" },
  { name: "Nepal", code: "+977", flag: "🇳🇵" },
  { name: "Netherlands", code: "+31", flag: "🇳🇱" },
  { name: "New Zealand", code: "+64", flag: "🇳🇿" },
  { name: "Nicaragua", code: "+505", flag: "🇳🇮" },
  { name: "Niger", code: "+227", flag: "🇳🇪" },
  { name: "Nigeria", code: "+234", flag: "🇳🇬" },
  { name: "North Korea", code: "+850", flag: "🇰🇵" },
  { name: "North Macedonia", code: "+389", flag: "🇲🇰" },
  { name: "Norway", code: "+47", flag: "🇳🇴" },

  { name: "Oman", code: "+968", flag: "🇴🇲" },

  { name: "Pakistan", code: "+92", flag: "🇵🇰" },
  { name: "Palau", code: "+680", flag: "🇵🇼" },
  { name: "Palestine", code: "+970", flag: "🇵🇸" },
  { name: "Panama", code: "+507", flag: "🇵🇦" },
  { name: "Papua New Guinea", code: "+675", flag: "🇵🇬" },
  { name: "Paraguay", code: "+595", flag: "🇵🇾" },
  { name: "Peru", code: "+51", flag: "🇵🇪" },
  { name: "Philippines", code: "+63", flag: "🇵🇭" },
  { name: "Poland", code: "+48", flag: "🇵🇱" },
  { name: "Portugal", code: "+351", flag: "🇵🇹" },

  { name: "Qatar", code: "+974", flag: "🇶🇦" },

  { name: "Romania", code: "+40", flag: "🇷🇴" },
  { name: "Russia", code: "+7", flag: "🇷🇺" },
  { name: "Rwanda", code: "+250", flag: "🇷🇼" },

  { name: "Saint Kitts and Nevis", code: "+1-869", flag: "🇰🇳" },
  { name: "Saint Lucia", code: "+1-758", flag: "🇱🇨" },
  { name: "Samoa", code: "+685", flag: "🇼🇸" },
  { name: "San Marino", code: "+378", flag: "🇸🇲" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Senegal", code: "+221", flag: "🇸🇳" },
  { name: "Serbia", code: "+381", flag: "🇷🇸" },
  { name: "Seychelles", code: "+248", flag: "🇸🇨" },
  { name: "Sierra Leone", code: "+232", flag: "🇸🇱" },
  { name: "Singapore", code: "+65", flag: "🇸🇬" },
  { name: "Slovakia", code: "+421", flag: "🇸🇰" },
  { name: "Slovenia", code: "+386", flag: "🇸🇮" },
  { name: "Solomon Islands", code: "+677", flag: "🇸🇧" },
  { name: "Somalia", code: "+252", flag: "🇸🇴" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "South Korea", code: "+82", flag: "🇰🇷" },
  { name: "South Sudan", code: "+211", flag: "🇸🇸" },
  { name: "Spain", code: "+34", flag: "🇪🇸" },
  { name: "Sri Lanka", code: "+94", flag: "🇱🇰" },
  { name: "Sudan", code: "+249", flag: "🇸🇩" },
  { name: "Suriname", code: "+597", flag: "🇸🇷" },
  { name: "Sweden", code: "+46", flag: "🇸🇪" },
  { name: "Switzerland", code: "+41", flag: "🇨🇭" },
  { name: "Syria", code: "+963", flag: "🇸🇾" },

  { name: "Taiwan", code: "+886", flag: "🇹🇼" },
  { name: "Tajikistan", code: "+992", flag: "🇹🇯" },
  { name: "Tanzania", code: "+255", flag: "🇹🇿" },
  { name: "Thailand", code: "+66", flag: "🇹🇭" },
  { name: "Togo", code: "+228", flag: "🇹🇬" },
  { name: "Tonga", code: "+676", flag: "🇹🇴" },
  { name: "Trinidad and Tobago", code: "+1-868", flag: "🇹🇹" },
  { name: "Tunisia", code: "+216", flag: "🇹🇳" },
  { name: "Turkey", code: "+90", flag: "🇹🇷" },
  { name: "Turkmenistan", code: "+993", flag: "🇹🇲" },
  { name: "Tuvalu", code: "+688", flag: "🇹🇻" },

  { name: "Uganda", code: "+256", flag: "🇺🇬" },
  { name: "Ukraine", code: "+380", flag: "🇺🇦" },
  { name: "United Arab Emirates", code: "+971", flag: "🇦🇪" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { name: "United States", code: "+1", flag: "🇺🇸" },
  { name: "Uruguay", code: "+598", flag: "🇺🇾" },
  { name: "Uzbekistan", code: "+998", flag: "🇺🇿" },

  { name: "Vanuatu", code: "+678", flag: "🇻🇺" },
  { name: "Vatican City", code: "+39", flag: "🇻🇦" },
  { name: "Venezuela", code: "+58", flag: "🇻🇪" },
  { name: "Vietnam", code: "+84", flag: "🇻🇳" },

  { name: "Yemen", code: "+967", flag: "🇾🇪" },
  { name: "Zambia", code: "+260", flag: "🇿🇲" },
  { name: "Zimbabwe", code: "+263", flag: "🇿🇼" },
];

/* =========================================================
   CONTACT PAGE
   ========================================================= */

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedCountry, setSelectedCountry] = useState(
  countryCodes.find((country) => country.code === "+91")
);

  /* =======================================================
     FORM SUBMISSION
     ======================================================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);

    const countryCode = formData.get("countryCode");
    const phoneNumber = formData.get("phone");

    const payload = {
      name: formData.get("name"),
      phone: `${countryCode}${phoneNumber}`,
      email: formData.get("email"),
      course: formData.get("course"),
      message: {
        text: formData.get("message"),
        source: "contact_form",
      },
    };

    console.log("Contact form payload:", payload);

    try {
      const { getApiUrl } = await import("@/services/api");
      const response = await fetch(
        getApiUrl("/api/contact/"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      console.log("Contact API status:", response.status);
      console.log(
        "Contact API content type:",
        response.headers.get("content-type")
      );

      /*
       * Read response as text first.
       * This prevents:
       * Unexpected token '<', "<!DOCTYPE..."
       */
      const responseText = await response.text();

      console.log("Contact API response:", responseText);

      let data = null;

      const contentType = response.headers.get("content-type");

      if (contentType?.includes("application/json")) {
        try {
          data = JSON.parse(responseText);
        } catch (jsonError) {
          console.error(
            "Failed to parse JSON response:",
            jsonError
          );
        }
      }

      /* ===================================================
         HANDLE BACKEND ERROR
         =================================================== */

      if (!response.ok) {
        console.error(
          "Django validation errors:",
          data?.errors || data
        );

        throw new Error(
          data?.message ||
            "Unable to submit your enquiry."
        );
      }

      /* ===================================================
         SUCCESS
         =================================================== */

      console.log("Contact enquiry submitted successfully.");

      setSubmitted(true);
    } catch (err) {
      console.error("Contact form error:", err);

      setError(
        err.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     PAGE UI
     ========================================================= */

  return (
    <main className="contact-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="contact-hero">
        <div className="contact-container">
          <div className="contact-hero-content">

            <span className="contact-tag">
              Mind2i Learning Center
            </span>

            <h1>
              We're Here To
              <span> Help You</span>
            </h1>

            <p>
              Have questions about our courses, training
              programs, internships or placements? Our team
              is here to help you choose the right career path.
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          CONTACT SECTION
      ===================================================== */}

      <section className="contact-section">
        <div className="contact-container">

          <div className="contact-grid">

            {/* =================================================
                LEFT SIDE — CONTACT INFORMATION
            ================================================= */}

            <div className="contact-info">

              <h2>
                Get In Touch
              </h2>

              <p className="contact-description">
                Connect with Mind2i and take the next step
                toward building your technology career. Our
                team is ready to answer your questions and
                guide you.
              </p>

              {/* Address */}

              <div className="contact-item">

                <div className="contact-icon">
                  📍
                </div>

                <div>
                  <h3>
                    Visit Us
                  </h3>

                  <p>
                    Mind2i Learning Center
                    <br />
                    Kammasandra, Bidarahalli
                    <br />
                    Bangalore, Karnataka 560049
                  </p>
                </div>

              </div>

              {/* Phone */}

              <div className="contact-item">

                <div className="contact-icon">
                  📞
                </div>

                <div>
                  <h3>
                    Call Us
                  </h3>

                  <p>
                    9606561789
                  </p>
                </div>

              </div>

              {/* Email */}

              <div className="contact-item">

                <div className="contact-icon">
                  ✉️
                </div>

                <div>
                  <h3>
                    Email Us
                  </h3>

                  <p>
                    info@mind2i.com
                  </p>
                </div>

              </div>

              {/* WhatsApp */}

              <div className="contact-item">

                <div className="contact-icon">
                  💬
                </div>

                <div>
                  <h3>
                    WhatsApp
                  </h3>

                  <p>
                    Chat with our career counsellor
                  </p>
                </div>

              </div>

            </div>

            {/* =================================================
                RIGHT SIDE — CONTACT FORM
            ================================================= */}

            <div className="contact-form-card">

              <h2>
                Send Us A Message
              </h2>

              <p>
                Fill in the details below and our team will
                get back to you.
              </p>

              {/* =================================================
                  SUCCESS MESSAGE
              ================================================= */}

              {submitted ? (

                <div
                  style={{
                    padding: "25px",
                    background: "#f0fdf4",
                    borderRadius: "10px",
                    color: "#15803d",
                    lineHeight: "1.7",
                  }}
                >

                  <h3>
                    Thank You! 🎉
                  </h3>

                  <p>
                    Your message has been submitted successfully.
                    Our team will contact you soon.
                  </p>

                </div>

              ) : (

                <form onSubmit={handleSubmit}>

                  {/* =================================================
                      ERROR MESSAGE
                  ================================================= */}

                  {error && (
                    <div
                      style={{
                        marginBottom: "20px",
                        padding: "12px 15px",
                        background: "#fef2f2",
                        border: "1px solid #fecaca",
                        borderRadius: "8px",
                        color: "#b91c1c",
                      }}
                    >
                      {error}
                    </div>
                  )}

                  {/* =================================================
                      NAME + PHONE
                  ================================================= */}

                  <div className="form-row">

                    {/* Name */}

                    <div className="form-group">

                      <label htmlFor="name">
                        Full Name
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        required
                      />

                    </div>

                    {/* Phone */}

                    <div className="form-group">

                      <label htmlFor="phone">
                        Phone Number
                      </label>

                      <div className="phone-input-wrapper">

                        {/* Country Code */}

                        <div className="country-code-box">

                          

                        <select
                          id="countryCode"
                          name="countryCode"
                          defaultValue="+91"
                          className="country-code"
                          aria-label="country-code-select"
                          
                        >
                          {countryCodes.map((country) => (
                            <option
                              key={`${country.name}-${country.code}`}
                              value={country.code}
                            >
                              {country.flag} {country.code}
                            </option>
                          ))}
                        </select>
                        </div>

                        {/* Phone Number */}

                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          required
                          className="phone-number-input"
                        />

                      </div>

                    </div>

                  </div>

                  {/* =================================================
                      EMAIL
                  ================================================= */}

                  <div className="form-group">

                    <label htmlFor="email">
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />

                  </div>

                  {/* =================================================
                      COURSE
                  ================================================= */}

                  <div className="form-group">

                    <label htmlFor="course">
                      Interested Course
                    </label>

                    <select
                      id="course"
                      name="course"
                      required
                      defaultValue=""
                    >

                      <option
                        value=""
                        disabled
                      >
                        Select a course
                      </option>

                      <option value="Python Full Stack">
                        Python Full Stack
                      </option>

                      <option value="Java Full Stack">
                        Java Full Stack
                      </option>

                      <option value="Data Science">
                        Data Science
                      </option>

                      <option value="Artificial Intelligence">
                        Artificial Intelligence
                      </option>

                      <option value="Digital Marketing">
                        Digital Marketing
                      </option>

                    </select>

                  </div>

                  {/* =================================================
                      MESSAGE
                  ================================================= */}

                  <div className="form-group">

                    <label htmlFor="message">
                      Message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us how we can help you..."
                      rows="5"
                    />

                  </div>

                  {/* =================================================
                      SUBMIT BUTTON
                  ================================================= */}

                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={loading}
                  >
                    {loading
                      ? "Sending..."
                      : "Send Message"}
                  </button>

                </form>

              )}

            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          COUNSELLING CTA
      ===================================================== */}

      <section className="contact-cta">

        <div className="contact-container">

          <div className="contact-cta-content">

            <span>
              Start Your Journey
            </span>

            <h2>
              Need Help Choosing The Right Course?
            </h2>

            <p>
              Talk to our career counsellors and get guidance
              based on your skills, interests and career goals.
            </p>

            <a
              href="tel:+919606561789"
              className="contact-cta-button"
            >
              Talk To A Counsellor
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}