import React, { useRef, useState } from "react";
import "./Sidebar.css";
import { useDarkMode } from "../Theme/DarkMode";

function Sidebar({ mainContentRef, activeLink, setActiveLink }) {
  const { isDark, switchTheme } = useDarkMode();
  const userIcon = useRef(null);
  const sidebar = useRef(null);
  //const mainContent=useRef(null);
  const menu = useRef(null);
  const dropdown = useRef(null);

  const handleClick = () => {
    sidebar.current.classList.toggle('show');
    mainContentRef.current.classList.toggle('shifted');
    menu.current.classList.toggle('shifted');
  };

  const handleHover = () => {
    dropdown.current.classList.add("hover"); // add class on hover
  };

  const handleLeave = () => {
    dropdown.current.classList.remove("hover"); // remove class when mouse leaves
  };


  const handleScroll = () => {
    if (mainContentRef && mainContentRef.current) {
      mainContentRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (<div>
    <div className={`home-wrapper ${isDark ? "dark-mode" : ""}`}>
      <div className="dropdown">
        <div ref={menu} className="menu-toggle">
          <i ref={userIcon} id="toggleBtn" className="fa-solid fa-bars" onClick={handleClick}></i></div>

        <div id="myDropdown" className="dropdown-content"
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
          ref={sidebar}>
          <button href="dashboard"className={activeLink === "dashboard" ? "active" : ""}
            onClick={() => setActiveLink("dashboard")}><i className="fa-solid fa-chart-line"></i> Dashboard </button>
          <button href="#addtask" className={activeLink === "addtask" ? "active" : ""}
            onClick={() => setActiveLink("addtask")}><i className="fa-solid fa-plus "></i> Add task</button>
          <button href="today" className={activeLink === "today" ? "active" : ""}
            onClick={() => setActiveLink("today")}><i className="fa-solid fa-calendar-xmark"></i>Today</button>
          <button href="upcoming" className={activeLink === "upcoming" ? "active" : ""}
            onClick={() => setActiveLink("upcoming")}><i className="fa-solid fa-calendar-days"></i>Upcoming</button>

          <button href="myprojects" className={activeLink === "myprojects" ? "active" : ""}
            onClick={() => setActiveLink("myprojects")}><i className="fa-solid fa-list-check"></i>My Projects</button>
          <div className="bottom">
            <button id="help" href="help" className={activeLink === "help" ? "active" : ""}
              onClick={() => setActiveLink("helo")}><i className="fa-solid fa-question"></i>Help & Resources</button>
          </div>

        </div>

      </div>
    </div>
  </div>
  );
}
export default Sidebar;