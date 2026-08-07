import React, { useState, useEffect, useRef } from "react";

const Footer = () => {
  const [visitorCount, setVisitorCount] = useState(1014);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const hasVisited = sessionStorage.getItem("hasVisited");

    if (!hasVisited) {
      // Naya visitor hai, toh count 1 se badha do
      fetch(
        "https://myshowcase-backend-muy8.onrender.com/api/v1/visitor/increment",
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setVisitorCount(data.count);
            sessionStorage.setItem("hasVisited", "true");
          }
        })
        .catch((err) =>
          console.error("Error incrementing visitor count:", err),
        );
    } else {
      // Purana visitor hai, sirf current count lao
      fetch("https://myshowcase-backend-muy8.onrender.com/api/v1/visitor/get")
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setVisitorCount(data.count);
          }
        })
        .catch((err) => console.error("Error fetching visitor count:", err));
    }
  }, []);

  return (
    <footer className="p-5 mt-6 w-full max-w-[1050px] mx-auto">
      <hr />
      <div className="flex flex-col sm:flex-row items-center justify-between mt-5">
        <h1 className="text-tubeLight-effect text-3xl tracking-[8px] text-center sm:text-left">
          Thanks For Scrolling
        </h1>

        <div className="mt-4 sm:mt-0 flex items-center gap-2 text-gray-300 text-sm tracking-widest">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
          <span>Total Visitors:</span>
          <span className="font-bold text-white bg-slate-800 px-3 py-1 rounded-md shadow-inner">
            {visitorCount}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
