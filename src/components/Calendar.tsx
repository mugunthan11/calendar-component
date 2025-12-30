import React from "react";
import styles from "./Calender.module.css";

type CalendarProps = {
  date: Date;
};

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const Calendar: React.FC<CalendarProps> = ({ date }) => {
  console.log("date--->", date);
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDay = date.getDate();
  console.log(
    "month :",
    month,
    "year : ",
    year,
    "selected day : ",
    selectedDay
  );

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  console.log("first day of the month :", firstDayOfMonth);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [];

  // Empty cells before first date
  for (let i = 0; i < firstDayOfMonth; i++) {
    cells.push(null);
  }

  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  return (
    <div className={styles.calendar}>
      {/* Header */}
      <div className={styles.header}>
        {date.toLocaleString("default", { month: "long" })} {year}
      </div>

      {/* Week Days */}
      <div className={styles.weekdays}>
        {WEEK_DAYS.map((day) => (
          <div key={day} className={styles.weekday}>
            {day}
          </div>
        ))}
      </div>

      {/* Dates */}
      <div className={styles.grid}>
        {cells.map((day, index) => (
          <div
            key={index}
            className={[
              styles.cell,
              day === selectedDay ? styles.selected : "",
            ].join(" ")}
          >
            {day ?? ""}
          </div>
        ))}
      </div>
    </div>
  );
};
