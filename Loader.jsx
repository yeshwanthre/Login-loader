import React, { useEffect, useState } from "react";
import "./Loader.css";

export default function Loader() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Simulate page load complete
    window.addEventListener("load", () => setLoaded(true));
    return () => window.removeEventListener("load", () => setLoaded(true));
  }, []);

  return (
    <>
      <div id="loader-wrapper" className={loaded ? "hidden" : ""}>
        <div className="loader-glow">
          <div className="loader"></div>
        </div>
      </div>

      <div id="main-content" className={loaded ? "visible" : ""}>
        <h1>Welcome!</h1>
        <p>This is the React version of the premium responsive loader.</p>
      </div>
    </>
  );
}
