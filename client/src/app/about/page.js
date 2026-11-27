import "./about.css";

export default function AboutPage() {
  return (
    <main className="about-page">

      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section className="about-intro">
        <div className="about-container">

          <div className="about-intro-content">

            <span className="about-small-title">
              About Mind2i
            </span>

            <h1>
              Knowledge is power,
              <br />
              and we want to empower
              <br />
              every learner to succeed.
            </h1>

            <p>
              At Mind2i, we believe that the right skills,
              practical knowledge and continuous learning can
              transform careers and create new opportunities.
            </p>

          </div>

        </div>
      </section>


      {/* =====================================================
          OUR STORY
      ===================================================== */}

      <section className="about-story-section">

        <div className="about-container">

          <div className="about-section-title">

            <span className="about-small-title">
              Our Story
            </span>

            <h2>
              Learning that goes beyond the classroom.
            </h2>

            <p>
              Mind2i was built with a simple belief — technology
              education should help learners move from knowledge
              to practical skills and from skills to career
              opportunities.
            </p>

          </div>


          <div className="about-story-grid">

            {/* IMAGE */}

            <div
              className="about-story-image"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "460px",
                background: "#eaf2ff",
                borderRadius: "24px",
                overflow: "hidden",
              }}
            >

              <img
                src="/images/mind2i_logo.png"
                alt="Mind2i"
                style={{
                  display: "block",
                  width: "90%",
                  height: "90%",
                  maxWidth: "500px",
                  maxHeight: "400px",
                  objectFit: "contain",
                }}
              />

            </div>


            {/* CONTENT */}

            <div className="about-story-content">

              <h3>
                Why Mind2i?
              </h3>

              <p>
                At Mind2i, we believe that the right skills,
                practical knowledge and continuous learning can
                transform careers and create new opportunities.
              </p>

              <p>
                Our focus is on helping students, graduates and
                aspiring technology professionals develop
                practical technical skills through structured
                learning and real-world application.
              </p>

              <p>
                We aim to create a supportive learning environment
                where learners can understand technology, build
                projects, gain practical experience and prepare
                themselves for their professional journey.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          VISION
      ===================================================== */}

      <section className="about-feature-section">

        <div className="about-container">

          <div className="about-feature-grid">

            {/* IMAGE */}

            <div
              className="about-feature-image"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "460px",
                background: "#eaf2ff",
                borderRadius: "24px",
                overflow: "hidden",
              }}
            >

              <img
                src="/images/vision.png"
                alt="Mind2i Vision"
                style={{
                  display: "block",
                  width: "90%",
                  height: "90%",
                  maxWidth: "500px",
                  maxHeight: "400px",
                  objectFit: "contain",
                }}
              />

            </div>


            {/* CONTENT */}

            <div className="about-feature-content">

              <h2>
                Vision
              </h2>

              <p>
                To become a trusted technology learning center
                that empowers learners with practical,
                future-ready technical skills and knowledge.
              </p>

              <ul>

                <li>
                  Provide practical and industry-focused
                  learning.
                </li>

                <li>
                  Create opportunities for both beginners
                  and aspiring technology professionals.
                </li>

                <li>
                  Ensure a personalized and supportive
                  learning experience.
                </li>

              </ul>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          MISSION
      ===================================================== */}

      <section className="about-feature-section about-mission-section">

        <div className="about-container">

          <div className="about-feature-grid reverse">

            {/* CONTENT */}

            <div className="about-feature-content">

              <h2>
                Mission
              </h2>

              <p>
                Our mission is to help learners build the
                technical knowledge, practical experience and
                confidence required to succeed in today's
                competitive technology industry.
              </p>

              <ul>

                <li>
                  Deliver hands-on technical training.
                </li>

                <li>
                  Focus on real-world projects and practical
                  knowledge.
                </li>

                <li>
                  Help learners become industry-ready
                  professionals.
                </li>

                <li>
                  Support learners throughout their career
                  journey.
                </li>

              </ul>

            </div>


            {/* IMAGE */}

            <div
              className="about-feature-image"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "460px",
                background: "#eaf2ff",
                borderRadius: "24px",
                overflow: "hidden",
              }}
            >

              <img
                src="/images/mission.png"
                alt="Mind2i Mission"
                style={{
                  display: "block",
                  width: "90%",
                  height: "90%",
                  maxWidth: "500px",
                  maxHeight: "400px",
                  objectFit: "contain",
                }}
              />

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          OUR JOURNEY
      ===================================================== */}

      <section className="about-journey-section">

        <div className="about-container">

          <div className="about-section-title">

            <span className="about-small-title">
              Our Journey
            </span>

            <h2>
              Growing with our learners.
            </h2>

            <p>
              Every milestone represents another step in our
              journey towards creating better technology
              learning experiences and career opportunities.
            </p>

          </div>


          <div className="about-journey-grid">


            {/* 2019 */}

            <div className="about-journey-card">

              <span className="about-journey-year">
                2019
              </span>

              <h3>
                Where It Began
              </h3>

              <p>
                Mind2i started with a team of three members
                with a vision to create better technology
                learning opportunities.
              </p>

            </div>


            {/* 2020 */}

            <div className="about-journey-card">

              <span className="about-journey-year">
                2020
              </span>

              <h3>
                Building the Foundation
              </h3>

              <p>
                Mind2i was registered and continued expanding
                its learning community and training
                opportunities.
              </p>

            </div>


            {/* 2021 */}

            <div className="about-journey-card">

              <span className="about-journey-year">
                2021
              </span>

              <h3>
                Expanding Opportunities
              </h3>

              <p>
                Mind2i expanded its presence, introduced
                internship training and reached learners
                across multiple countries.
              </p>

            </div>


            {/* 2022 */}

            <div className="about-journey-card">

              <span className="about-journey-year">
                2022
              </span>

              <h3>
                Career-Focused Growth
              </h3>

              <p>
                Corporate training, placement consultancy
                and the Mind2i product platform became part
                of the journey.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          THE MIND2I DIFFERENCE
      ===================================================== */}

      <section className="about-difference-section">

        <div className="about-container">

          <div className="about-section-title">

            <span className="about-small-title">
              The Mind2i Difference
            </span>

            <h2>
              More than just technical training.
            </h2>

            <p>
              We combine technical knowledge with practical
              experience and career-focused learning.
            </p>

          </div>


          <div className="about-difference-grid">


            {/* CARD 1 */}

            <div className="about-difference-card">

              <span className="about-difference-number">
                01
              </span>

              <h3>
                Practical Learning
              </h3>

              <p>
                Learn concepts by applying them through
                practical exercises and real-world use cases.
              </p>

            </div>


            {/* CARD 2 */}

            <div className="about-difference-card">

              <span className="about-difference-number">
                02
              </span>

              <h3>
                Industry Skills
              </h3>

              <p>
                Develop technology skills relevant to modern
                software and technology careers.
              </p>

            </div>


            {/* CARD 3 */}

            <div className="about-difference-card">

              <span className="about-difference-number">
                03
              </span>

              <h3>
                Real Projects
              </h3>

              <p>
                Build projects that help turn technical
                concepts into practical experience.
              </p>

            </div>


            {/* CARD 4 */}

            <div className="about-difference-card">

              <span className="about-difference-number">
                04
              </span>

              <h3>
                Career Support
              </h3>

              <p>
                Prepare for interviews, professional
                opportunities and the next stage of your
                technology career.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          TECHNOLOGIES & SKILLS
      ===================================================== */}

      <section className="about-technologies-section">

        <div className="about-container">

          <div className="about-section-title">

            <span className="about-small-title">
              Technologies & Skills
            </span>

            <h2>
              Learn the technologies shaping the future.
            </h2>

            <p>
              Build practical knowledge across modern
              technologies and development skills.
            </p>

          </div>


          <div className="about-technologies-grid">

            <div className="about-technology">
              Python
            </div>

            <div className="about-technology">
              Artificial Intelligence
            </div>

            <div className="about-technology">
              Machine Learning
            </div>

            <div className="about-technology">
              Data Science
            </div>

            <div className="about-technology">
              Generative AI
            </div>

            <div className="about-technology">
              NLP
            </div>

            <div className="about-technology">
              Deep Learning
            </div>

            <div className="about-technology">
              Full Stack Development
            </div>

            <div className="about-technology">
              Computer Vision
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CORE TEAM
      ===================================================== */}

      <section className="about-team-section">

        <div className="about-container">

          <div className="about-section-title">

            <h2>
              Our Core Team
            </h2>

            <p>
              Meet the people working behind Mind2i to create
              better learning experiences and career
              opportunities for aspiring technology
              professionals.
            </p>

          </div>


          <div className="about-team-grid">


            {/* TEAM MEMBER 1 */}

            <div className="about-team-card">

              <div className="about-team-image">

                <div className="team-image-placeholder">
                  Mind2i
                </div>

              </div>

              <h3>
                Mind2i Leadership
              </h3>

              <h4>
                Founder / Leadership
              </h4>

              <p>
                Our leadership team is committed to building
                a learning environment where students can
                develop practical technology skills and
                achieve their career goals.
              </p>

            </div>


            {/* TEAM MEMBER 2 */}

            <div className="about-team-card">

              <div className="about-team-image">

                <div className="team-image-placeholder">
                  Mind2i
                </div>

              </div>

              <h3>
                Training Team
              </h3>

              <h4>
                Technical Trainers
              </h4>

              <p>
                Our trainers focus on practical learning,
                technical concepts and real-world projects
                that help learners become industry-ready.
              </p>

            </div>


            {/* TEAM MEMBER 3 */}

            <div className="about-team-card">

              <div className="about-team-image">

                <div className="team-image-placeholder">
                  Mind2i
                </div>

              </div>

              <h3>
                Career Support Team
              </h3>

              <h4>
                Career & Placement Support
              </h4>

              <p>
                Our career support team helps learners prepare
                for interviews, improve their professional
                skills and move towards suitable career
                opportunities.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PLACEMENT HIGHLIGHTS
      ===================================================== */}

      <section className="about-placement-section">

        <div className="about-container">

          <div className="about-section-title">

            <h2>
              Placement Highlights
            </h2>

            <p>
              Our focus is not only on learning technology,
              but also on helping learners build the skills
              required for successful careers.
            </p>

          </div>


          <div className="about-stats-grid">

            <div className="about-stat">

              <h3>
                100+
              </h3>

              <p>
                Students Trained
              </p>

            </div>


            <div className="about-stat">

              <h3>
                50+
              </h3>

              <p>
                Career Opportunities
              </p>

            </div>


            <div className="about-stat">

              <h3>
                10+
              </h3>

              <p>
                Industry Skills
              </p>

            </div>


            <div className="about-stat">

              <h3>
                100%
              </h3>

              <p>
                Practical Learning
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="about-bottom-cta">

        <div className="about-container">

          <div className="about-bottom-content">

            <h2>
              Start Your Technology Journey With Mind2i
            </h2>

            <p>
              Build practical skills, work on real-world
              projects and take the next step towards your
              technology career.
            </p>

            <a
              href="/contact"
              className="about-bottom-button"
            >
              Contact Us
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}