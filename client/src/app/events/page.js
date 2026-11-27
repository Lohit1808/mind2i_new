
"use client";

import { useState, useEffect } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Search,
  Users,
  Sparkles,
  Bookmark,
  ArrowUpRight,
} from "lucide-react";

import "./events.css";

const topics = [
  "All Events",
  "Artificial Intelligence",
  "Data Science",
  "Python",
  "Machine Learning",
  "Web Development",
  "Hackathons",
//   "Workshop",
//   "Webinar",
];

const featuredEvent = {
  title: "AI & Generative AI Summit 2026",
  category: "TECHNOLOGY SUMMIT",
  description:
    "Explore the future of Artificial Intelligence, Generative AI and real-world innovation with industry experts and technology enthusiasts.",
  date: "November 28, 2026",
  time: "10:00 AM – 4:00 PM",
  location: "Mind2i, Hyderabad",
  format: "Hybrid Event",
  price: "Free Registration",
  image:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&auto=format&fit=crop&q=85",
};

const stats = [
  { value: "25+", label: "Events Hosted" },
  { value: "5,000+", label: "Participants" },
  { value: "30+", label: "Industry Speakers" },
  { value: "12+", label: "Technology Topics" },
];

const events = [
  {
    id: 1,
    title: "AI & Generative AI Summit 2026",
    topic: "Artificial Intelligence",
    date: "2026-11-28",
    time: "10:00 AM – 4:00 PM",
    location: "Hyderabad",
    format: "Hybrid",
    price: "Free",
    level: "Intermediate",
    status: "open",
    speaker: "Industry AI Experts",
    description: "Explore generative AI, practical applications, LLMs and the future of intelligent technology.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=85",
  },
  {
    id: 2,
    title: "Python for Data Science Workshop",
    type: "Workshop",
    topic: "Python",
    date: "2026-11-18",
    time: "11:00 AM – 1:00 PM",
    location: "Online",
    format: "Online",
    price: "Free",
    level: "Beginner",
    status: "open",
    speaker: "Mind2i Technical Team",
    description: "Learn Python fundamentals, data handling and essential libraries through practical examples.",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=900&auto=format&fit=crop&q=85",
  },
  {
    id: 3,
    title: "Machine Learning Masterclass",
    topic: "Machine Learning",
    date: "2026-11-21",
    time: "2:00 PM – 5:00 PM",
    location: "Hyderabad",
    format: "Offline",
    price: "Paid",
    level: "Advanced",
    status: "closing-soon",
    speaker: "Senior ML Engineers",
    description: "Understand model development, evaluation and practical machine learning workflows.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=900&auto=format&fit=crop&q=85",
  },
  {
    id: 4,
    title: "Build with Data: Analytics Bootcamp",
    topic: "Data Science",
    date: "2026-12-05",
    time: "10:00 AM – 3:00 PM",
    location: "Bengaluru",
    format: "Offline",
    price: "Paid",
    level: "Intermediate",
    status: "open",
    speaker: "Data Analytics Mentors",
    description: "Explore data preparation, visualization and analytical thinking with real-world examples.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=85",
  },
  {
    id: 5,
    title: "Web Development Career Meetup",
    topic: "Web Development",
    date: "2026-11-14",
    time: "4:00 PM – 6:00 PM",
    location: "Hyderabad",
    format: "Hybrid",
    price: "Free",
    level: "Beginner",
    status: "closed",
    speaker: "Web Development Community",
    description: "Connect with developers and discuss modern frontend and backend development.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&auto=format&fit=crop&q=85",
  },
  {
    id: 6,
    title: "CodeSprint: Developer Hackathon",
    topic: "Hackathons",
    date: "2026-12-12",
    time: "9:00 AM – 6:00 PM",
    location: "Hyderabad",
    format: "Offline",
    price: "Free",
    level: "Advanced",
    status: "open",
    speaker: "Mind2i Developer Community",
    description: "Collaborate, solve challenges and turn your ideas into working technology projects.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&auto=format&fit=crop&q=85",
  },
{
  id: 7,
  title: "Building Your First Generative AI App",
  type: "Webinar",
  topic: "Artificial Intelligence",
  date: "2026-11-25",
  time: "5:00 PM – 6:00 PM",
  location: "Online",
  format: "Online",
  price: "Free",
  level: "Beginner",
  status: "open",
  speaker: "Mind2i AI Learning Team",
  description: "Join this beginner-friendly webinar to explore generative AI concepts and learn how to build your first AI-powered application.",
  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=85",
 },
]

const formatDate = (dateString) =>
  new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const getDateRange = (preset) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const endOfWeek = new Date(today);
  endOfWeek.setDate(today.getDate() + (7 - today.getDay()));

  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  if (preset === "Today") return [today, today];
  if (preset === "Tomorrow") return [tomorrow, tomorrow];
  if (preset === "This week") return [today, endOfWeek];
  if (preset === "This month") return [today, endOfMonth];

  return [null, null];
};

export default function EventsPage() {
  const [activeTopic, setActiveTopic] = useState("All Events");
  const [search, setSearch] = useState("");
  const [bookmarked, setBookmarked] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [dateFilter, setDateFilter] = useState("Upcoming");
  const [sortOrder, setSortOrder] = useState("soonest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [formatFilter, setFormatFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  
  const filteredEvents = events.filter((event) => {
  const searchText = search.trim().toLowerCase();
  const matchesType =
   typeFilter === "All" || event.type === typeFilter;

  const matchesSearch =
  !searchText ||
  [
    event.title,
    event.type,
    event.topic,
    event.speaker,
    event.description,
    event.location,
  ].some((value) =>
    String(value || "").toLowerCase().includes(searchText)
  );

  const matchesTopic =
    activeTopic === "All Events" || event.topic === activeTopic;

  const eventDate = new Date(`${event.date}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let matchesDate = true;

  if (["Today", "Tomorrow", "This week", "This month"].includes(dateFilter)) {
    const [start, end] = getDateRange(dateFilter);
    matchesDate = eventDate >= start && eventDate <= end;
  } else if (dateFilter === "Upcoming") {
    matchesDate = eventDate >= today;
  } else if (dateFilter === "Past") {
    matchesDate = eventDate < today;
 } else if (dateFilter === "Custom") {
  const validRange =
    !customStart ||
    !customEnd ||
    customStart <= customEnd;

  const afterStart =
    !customStart ||
    eventDate >= new Date(`${customStart}T00:00:00`);

  const beforeEnd =
    !customEnd ||
    eventDate <= new Date(`${customEnd}T23:59:59`);

  matchesDate = validRange && afterStart && beforeEnd;
}

  const matchesFormat = formatFilter === "All" || event.format === formatFilter;
  const matchesPrice = priceFilter === "All" || event.price === priceFilter;
  const matchesLevel = levelFilter === "All" || event.level === levelFilter;
  const matchesStatus = statusFilter === "All" || event.status === statusFilter;

  const matchesLocation =
    !locationFilter.trim() ||
    event.location.toLowerCase().includes(locationFilter.trim().toLowerCase());

  return (
    matchesSearch &&
    matchesType &&
    matchesTopic &&
    matchesDate &&
    matchesFormat &&
    matchesPrice &&
    matchesLevel &&
    matchesStatus &&
    matchesLocation
);
});

const sortedEvents = [...filteredEvents].sort((a, b) => {
  const dateA = new Date(`${a.date}T00:00:00`).getTime();
  const dateB = new Date(`${b.date}T00:00:00`).getTime();

  return sortOrder === "soonest"
    ? dateA - dateB
    : dateB - dateA;
});

const visibleEvents = sortedEvents.slice(0, visibleCount);

const hasMoreEvents = visibleCount < sortedEvents.length;

const clearFilters = () => {
  setSearch("");
  setActiveTopic("All Events");
  setDateFilter("Upcoming");
  setFormatFilter("All");
  setTypeFilter("All");
  setPriceFilter("All");
  setLevelFilter("All");
  setStatusFilter("All");
  setLocationFilter("");
  setCustomStart("");
  setCustomEnd("");
};

  return (
    <main className="events-page">
      {/* HERO SECTION */}
      <section className="events-hero">
        <div className="events-hero-glow events-glow-one" />
        <div className="events-hero-glow events-glow-two" />

        <div className="events-container events-hero-content">
          <div className="events-hero-copy">
            <span className="events-eyebrow">
              <Sparkles size={15} />
              THE MINd2i COMMUNITY EXPERIENCE
            </span>

            <h1>
              Discover Events.
              <br />
              <span>Learn. Connect. Grow.</span>
            </h1>

            <p>
              Be part of experiences that spark ideas, build skills and
              connect you with the people shaping tomorrow's technology.
            </p>

            <div className="events-search">
              <Search size={20} />
              <input
                type="search"
                placeholder="Search events, topics or experiences..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                onClick={() =>
                  document
                    .getElementById("explore-events")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Events <ArrowRight size={17} />
              </button>
            </div>

            <div className="events-popular">
              <span>Popular:</span>
              {["Artificial Intelligence", "Python", "Hackathons"].map(
                (topic) => (
                  <button
                    key={topic}
                    onClick={() => {
                      setActiveTopic(topic);
                      document
                        .getElementById("explore-events")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {topic}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="events-hero-feature">
            <div className="hero-feature-image">
              <img src={featuredEvent.image} alt="AI technology event" />
              <span className="hero-feature-tag">
                <Sparkles size={13} /> FEATURED EVENT
              </span>
            </div>

            <div className="hero-feature-content">
              <span className="event-category">
                {featuredEvent.category}
              </span>
              <h2>{featuredEvent.title}</h2>
              <div className="hero-feature-meta">
                <span><CalendarDays size={15} /> {featuredEvent.date}</span>
                <span><MapPin size={15} /> {featuredEvent.location}</span>
              </div>
              <button
                className="hero-feature-link"
                onClick={() =>
                  document
                    .getElementById("explore-events")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Discover this event <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </div>

        <div className="events-hero-bottom">
          <span>LEARN SOMETHING NEW</span>
          <span className="hero-bottom-line" />
          <span>MEET YOUR COMMUNITY</span>
          <span className="hero-bottom-line" />
          <span>CREATE WHAT'S NEXT</span>
        </div>
      </section>

      {/* EVENT STATISTICS */}
      <section className="events-stats-section">
        <div className="events-container events-stats">
          {stats.map((stat) => (
            <div className="events-stat" key={stat.label}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED EVENT INTRO */}
      <section className="events-featured-section">
        <div className="events-container">
          <div className="events-section-heading">
            <div>
              <span className="events-section-kicker">DON'T MISS OUT</span>
              <h2>Experiences worth showing up for.</h2>
              <p>
                Discover exciting opportunities to learn, collaborate and
                grow with the Mind2i community.
              </p>
            </div>
            <span className="events-heading-decoration">MIND2i / EVENTS</span>
          </div>

          <article className="featured-event-large">
            <div className="featured-event-visual">
              <img src={featuredEvent.image} alt={featuredEvent.title} />
              <span className="featured-image-label">FEATURED EXPERIENCE</span>
            </div>

            <div className="featured-event-details">
              <div className="featured-event-topline">
                <span className="event-category">
                  {featuredEvent.category}
                </span>
                <button
                  className={`event-bookmark ${bookmarked ? "saved" : ""}`}
                  aria-label="Save featured event"
                  onClick={() => setBookmarked(!bookmarked)}
                >
                  <Bookmark size={19} fill={bookmarked ? "currentColor" : "none"} />
                </button>
              </div>

              <h3>{featuredEvent.title}</h3>
              <p>{featuredEvent.description}</p>

              <div className="featured-event-info">
                <span><CalendarDays size={17} /> {featuredEvent.date}</span>
                <span><Clock3 size={17} /> {featuredEvent.time}</span>
                <span><MapPin size={17} /> {featuredEvent.location}</span>
                <span><Users size={17} /> {featuredEvent.format}</span>
              </div>

              <div className="featured-event-footer">
                <strong>{featuredEvent.price}</strong>
                <button
                  onClick={() =>
                    document
                      .getElementById("explore-events")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explore Event <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

{/* EXPLORE ALL EVENTS */}
<section className="events-explore-section" id="explore-events">
  <div className="events-container">
    <div className="events-explore-heading">
      <div>
        <span className="events-section-kicker">FIND YOUR NEXT EXPERIENCE</span>
        <h2>Explore All Events</h2>
        <p>Discover workshops, meetups, summits and experiences that move your career forward.</p>
      </div>
      <div className="events-result-count">
        <strong>{filteredEvents.length}</strong>
        <span>{filteredEvents.length === 1 ? "Event found" : "Events found"}</span>
      </div>
    </div>

    <div className="events-discovery-search">
      <Search size={19} />
      <input
        type="search"
        placeholder="Search by event, topic, speaker or keyword..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search && (
        <button onClick={() => setSearch("")} aria-label="Clear search">
          ×
        </button>
      )}
    </div>

    <div className="events-discovery-toolbar">
      <div className="events-topic-filters">
        {topics.map((topic) => (
          <button
            key={topic}
            className={activeTopic === topic ? "active" : ""}
            onClick={() => setActiveTopic(topic)}
          >
            {topic}
          </button>
        ))}
      </div>

      <button
        className="events-filter-toggle"
        onClick={() => setShowFilters(!showFilters)}
      >
        <span>☷</span> {showFilters ? "Hide filters" : "More filters"}
      </button>
    </div>

    <div className={`events-filter-panel ${showFilters ? "filter-panel-open" : ""}`}>
      <div className="events-filter-field">
        <label>Date</label>
        <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
          {["Upcoming", "Today", "Tomorrow", "This week", "This month", "Past", "Custom"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="events-filter-field">
  <label>Event Type</label>
  <select
    value={typeFilter}
    onChange={(e) => setTypeFilter(e.target.value)}
  >
    {[
      "All",
      "Workshop",
      "Webinar",
      "Summit",
      "Masterclass",
      "Bootcamp",
      "Meetup",
      "Hackathon",
    ].map((item) => (
      <option key={item} value={item}>
        {item === "All" ? "All Event Types" : item}
      </option>
    ))}
  </select>
</div>

      <div className="events-filter-field">
        <label>Format</label>
        <select value={formatFilter} onChange={(e) => setFormatFilter(e.target.value)}>
          {["All", "Online", "Offline", "Hybrid"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="events-filter-field">
        <label>Price</label>
        <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
          {["All", "Free", "Paid"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="events-filter-field">
        <label>Level</label>
        <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)}>
          {["All", "Beginner", "Intermediate", "Advanced"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="events-filter-field">
        <label>Registration</label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All statuses</option>
          <option value="open">Open</option>
          <option value="closing-soon">Closing soon</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div className="events-filter-field">
        <label>Location</label>
        <input
          type="text"
          placeholder="Enter city..."
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />
      </div>

      <div className="events-filter-field">
  <label>Sort By</label>
  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="soonest">Soonest First</option>
    <option value="latest">Latest First</option>
  </select>
</div>

      {dateFilter === "Custom" && (
        <div className="events-custom-date">
          <div className="events-filter-field">
            <label>From</label>
            <input type="date" value={customStart} onChange={(e) => setCustomStart(e.target.value)} />
          </div>
          <div className="events-filter-field">
            <label>To</label>
            <input type="date" value={customEnd} min={customStart || undefined} onChange={(e) => setCustomEnd(e.target.value)} />
          </div>
        </div>
      )}

      <button className="events-clear-filters" onClick={clearFilters}>
        Clear all filters
      </button>
    </div>

    <div className="events-active-filters">
      {activeTopic !== "All Events" && (
        <button onClick={() => setActiveTopic("All Events")}>{activeTopic} ×</button>
      )}
      {dateFilter !== "Upcoming" && (
  <button
    onClick={() => {
      setDateFilter("Upcoming");
      setCustomStart("");
      setCustomEnd("");
    }}
  >
    {dateFilter === "Custom"
      ? `Custom: ${customStart || "Any date"} - ${customEnd || "Any date"}`
      : dateFilter}
    {" ×"}
  </button>
)}
    {typeFilter !== "All" && (
  <button onClick={() => setTypeFilter("All")}>
    {typeFilter} ×
  </button>
)}

      {formatFilter !== "All" && <button onClick={() => setFormatFilter("All")}>{formatFilter} ×</button>}
      {priceFilter !== "All" && <button onClick={() => setPriceFilter("All")}>{priceFilter} ×</button>}
      {levelFilter !== "All" && <button onClick={() => setLevelFilter("All")}>{levelFilter} ×</button>}
      {statusFilter !== "All" && <button onClick={() => setStatusFilter("All")}>{statusFilter.replace("-", " ")} ×</button>}
      {locationFilter && <button onClick={() => setLocationFilter("")}>{locationFilter} ×</button>}
      {search && <button onClick={() => setSearch("")}>Search: {search} ×</button>}
    </div>

    {filteredEvents.length > 0 ? (
      <div className="events-card-grid">
        {visibleEvents.map((event) => (
          <article className="discovery-event-card" key={event.id}>
            <div className="discovery-event-image">
              <img src={event.image} alt={event.title} />
              <span className={`discovery-status status-${event.status}`}>
                {event.status === "closing-soon" ? "Closing soon" : event.status}
              </span>
              <span className="discovery-format">{event.format}</span>
            </div>

            <div className="discovery-event-content">
              <div className="discovery-event-labels">
  <span className="discovery-event-type">
    {event.type}
  </span>

  <span className="discovery-event-topic">
    {event.topic}
  </span>
</div>
              <h3>{event.title}</h3>
              <p className="discovery-event-description">{event.description}</p>

              <div className="discovery-event-meta">
                <span><CalendarDays size={15} /> {formatDate(event.date)}</span>
                <span><Clock3 size={15} /> {event.time}</span>
                <span><MapPin size={15} /> {event.location}</span>
                <span><Users size={15} /> {event.level}</span>
              </div>

              <div className="discovery-event-footer">
                <strong className={event.price === "Free" ? "free-event" : ""}>
                  {event.price === "Free" ? "Free entry" : "Paid event"}
                </strong>
                <div className="discovery-event-actions">
  <button
    className="register-event-btn"
    onClick={() => setSelectedEvent(event)}
  >
    Register Now
  </button>
{/* 
  <button onClick={() => setSelectedEvent(event)}>
    View details <ArrowUpRight size={16} />
  </button> */}
</div>
         
              </div>
            </div>
          </article>
        ))}
      </div>
    ) : (
      <div className="events-empty-state">
        <Search size={34} />
        <h3>No events found</h3>
        <p>Try changing your search or adjusting the filters to discover more events.</p>
        <button onClick={clearFilters}>Clear all filters</button>
      </div>
        )}

    {hasMoreEvents && (
      <div className="events-load-more">
        <button
          onClick={() =>
            setVisibleCount((prev) => prev + 6)
          }
        >
          Load More Events
          <ArrowRight size={16} />
        </button>
      </div>
    )}
  </div>
</section>

      {selectedEvent && (
        <div
          className="event-modal-overlay"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="event-modal-close"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
            >
              &times;
            </button>

            <div className="event-modal-image">
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
              />
              <span className={`discovery-status status-${selectedEvent.status}`}>
                {selectedEvent.status === "closing-soon"
                  ? "Closing soon"
                  : selectedEvent.status}
              </span>
            </div>

            <div className="event-modal-content">
              {/* <span className="discovery-event-topic">
                {selectedEvent.topic}
              </span> */}

              <div className="discovery-event-labels">
  <span className="discovery-event-type">
    {selectedEvent.type}
  </span>

  <span className="discovery-event-topic">
    {selectedEvent.topic}
  </span>
</div>

              <h2 id="event-modal-title">
                {selectedEvent.title}
              </h2>

              <p className="event-modal-description">
                {selectedEvent.description}
              </p>

              <div className="event-modal-details">
                <div>
                  <CalendarDays size={19} />
                  <span>
                    <small>Date</small>
                    <strong>{formatDate(selectedEvent.date)}</strong>
                  </span>
                </div>

                <div>
                  <Clock3 size={19} />
                  <span>
                    <small>Time</small>
                    <strong>{selectedEvent.time}</strong>
                  </span>
                </div>

                <div>
                  <MapPin size={19} />
                  <span>
                    <small>Location</small>
                    <strong>{selectedEvent.location}</strong>
                  </span>
                </div>

                <div>
                  <Users size={19} />
                  <span>
                    <small>Experience level</small>
                    <strong>{selectedEvent.level}</strong>
                  </span>
                </div>
              </div>

              <div className="event-modal-speaker">
                <small>Speaker / Organizer</small>
                <strong>{selectedEvent.speaker}</strong>
              </div>

              <div className="event-modal-footer">
                <div>
                  <small>Registration fee</small>
                  <strong className={selectedEvent.price === "Free" ? "free-event" : ""}>
                    {selectedEvent.price === "Free" ? "Free entry" : "Paid event"}
                  </strong>
                </div>

                <button
                  onClick={() => setSelectedEvent(null)}
                  className="event-modal-done"
                >
                  Close details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
