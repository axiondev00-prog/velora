
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./Loading.css";

function Loading() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [location.pathname, location.search]);

  if (!loading) return null;

  return (
    <div className="velora-loader">
      <div className="loader-content">

        <div className="loader-emblem">
          <div className="loader-ring ring-one"></div>
          <div className="loader-ring ring-two"></div>

          <span className="loader-v">V</span>

          <span className="loader-star">✦</span>
        </div>

        <h2 className="loader-brand">VELORA</h2>

        <p className="loader-tagline">
          ELEVATE YOUR EVERYDAY
        </p>

        <div className="loader-progress">
          <span></span>
        </div>

        <p className="loader-text">
          Curating your experience
          <span className="loader-dots">...</span>
        </p>

      </div>
    </div>
  );
}

export default Loading;
