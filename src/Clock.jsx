import { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState("00:00:00");

  const formatTime = (h, m, s) => {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(
      2,
      "0"
    )}:${String(s).padStart(2, "0")}`;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const currentDate = new Date();

      const hours = currentDate.getHours();
      const minutes = currentDate.getMinutes();
      const seconds = currentDate.getSeconds();

      setTime(formatTime(hours, minutes, seconds));
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="container">
      <h1>Digital Clock</h1>
      <div className="clock">{time || "00:00:00"}</div>
    </div>
  );
};

export default Clock;
