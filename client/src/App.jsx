import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

const API_URL = "http://localhost:4001/trips";

function App() {
  const [keyword, setKeyword] = useState("");
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrips = async (searchKeyword = "") => {
    setLoading(true);

    try {
      const response = await axios.get(API_URL, {
        params: searchKeyword ? { keywords: searchKeyword } : {},
      });
      setTrips(response.data.data);
    } catch (error) {
      console.error("โหลดข้อมูลสถานที่ท่องเที่ยวไม่สำเร็จ", error);
      setTrips([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      fetchTrips(keyword);
    }, keyword ? 300 : 0);

    return () => window.clearTimeout(timeoutId);
  }, [keyword]);

  const truncateDescription = (description) => {
    const firstLine = description.replace(/\n/g, " ").trim();
    return firstLine.length > 100
      ? `${firstLine.slice(0, 100)}...`
      : firstLine;
  };

  const copyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
    } catch (error) {
      console.error("คัดลอกลิงก์ไม่สำเร็จ", error);
    }
  };

  return (
    <main className="app">
      <h1>เที่ยวไหนดี</h1>

      <section className="search-section" aria-label="ค้นหาสถานที่ท่องเที่ยว">
        <label htmlFor="trip-search">ค้นหาที่เที่ยว</label>
        <input
          id="trip-search"
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="หาที่เที่ยวแล้วไปกัน ..."
        />
      </section>

      {loading ? (
        <p className="status-message">กำลังโหลดข้อมูล...</p>
      ) : (
        <section className="trip-list" aria-live="polite">
          {trips.length === 0 ? (
            <p className="status-message">ไม่พบสถานที่ท่องเที่ยวที่ค้นหา</p>
          ) : (
            trips.map((trip) => (
              <article className="trip-card" key={trip.eid}>
                <div className="trip-main-image">
                  {trip.photos?.[0] && (
                    <img src={trip.photos[0]} alt={trip.title} />
                  )}
                </div>

                <div className="trip-content">
                  <h2>
                    <a href={trip.url} target="_blank" rel="noreferrer">
                      {trip.title}
                    </a>
                  </h2>

                  <p className="description">
                    {truncateDescription(trip.description)}
                    {trip.description.replace(/\n/g, " ").trim().length > 100 && (
                      <a
                        className="read-more"
                        href={trip.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        อ่านต่อ
                      </a>
                    )}
                  </p>

                  <div className="tags" aria-label="หมวดหมู่">
                    <span>หมวด</span>
                    {trip.tags.map((tag) => (
                      <button
                        type="button"
                        className="tag"
                        key={tag}
                        onClick={() => setKeyword(tag)}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <div className="trip-footer">
                    <div className="thumbnail-list">
                      {trip.photos?.slice(1, 4).map((photo, index) => (
                        <img
                          src={photo}
                          alt={`${trip.title} รูปที่ ${index + 2}`}
                          key={photo}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      className="copy-button"
                      title="คัดลอกลิงก์"
                      aria-label={`คัดลอกลิงก์ ${trip.title}`}
                      onClick={() => copyLink(trip.url)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M10.59 13.41a1.98 1.98 0 0 0 2.82 0l3.18-3.18a4 4 0 0 0-5.66-5.66l-1.82 1.82" />
                        <path d="M13.41 10.59a1.98 1.98 0 0 0-2.82 0l-3.18 3.18a4 4 0 0 0 5.66 5.66l1.82-1.82" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      )}
    </main>
  );
}

export default App;
