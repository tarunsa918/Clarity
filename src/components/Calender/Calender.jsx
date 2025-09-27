import React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import "./Calender.css"

function Calendar({ tasks=[] }) {
  // Convert tasks into FullCalendar's event format
  const events = tasks.map((t) => ({
    title: t.text,
    date: t.dueDate, // should be yyyy-mm-dd
  }));

  return (
    <div className="calendar-container">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
        height="auto"
      />
    </div>
  );
}

export default Calendar;
