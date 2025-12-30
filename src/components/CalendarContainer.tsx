import React, { useState } from "react";
import { Calendar } from "./Calendar";

const parseDate = (value: string): Date | null => {
  const [day, month, year] = value.split("/").map(Number);

  if (!day || !month || !year) return null;

  const parsedDate = new Date(year, month - 1, day);
  console.log("PARSED DATE ===> ", typeof parsedDate);

  if (
    parsedDate.getDate() !== day ||
    parsedDate.getMonth() !== month - 1 ||
    parsedDate.getFullYear() !== year
  ) {
    return null;
  }

  return parsedDate;
};

export const CalendarContainer: React.FC = () => {
  const [input, setInput] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const parsed = parseDate(input);

    if (!parsed) {
      setError("Invalid date. Use DD/MM/YYYY");
      setDate(null);
      return;
    }

    setError("");
    setDate(parsed);
  };

  return (
    <div style={{ maxWidth: 300 }}>
      <input
        type="text"
        placeholder="DD/MM/YYYY"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "92%", padding: 8 }}
      />

      <button
        onClick={handleSubmit}
        style={{
          marginTop: 8,
          width: "100%",
          backgroundColor: "#de8080ff",
        }}
      >
        Show Calendar
      </button>

      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}

      {date && (
        <div style={{ marginTop: 16 }}>
          <Calendar date={date} />
        </div>
      )}
    </div>
  );
};
