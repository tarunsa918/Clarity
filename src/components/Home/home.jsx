import React, { useRef, useEffect, useState, forwardRef } from "react";
import "./home.css";
import Addtasks from "../Addtasks/addtasks";

import { useDarkMode } from "../Theme/DarkMode";
import Dashboard from "../Dashboard/dashboard";
function Home({ mainContentRef, activeLink, setActiveLink }) {
    const { isDark, switchTheme } = useDarkMode();



    const [task, setTask] = useState("");
    const [date, setDate] = useState("");
    const [tasks, setTasks] = useState([]);
    const handleAdd = () => {
        if (task.trim() === "" || date === "") return;
        const newTask = {
            id: Date.now(),
            text: task,
            dueDate: date, 
        };

        setTasks([...tasks, newTask]);
        setTask("");
        setDate("");
    }


    return (
        <div className={`mainlayout ${isDark ? "dark-mode" : ""}`}>
                <div className="navbar">
                    <div className="navbar-center">
                        <h1 className="Title">Clarity</h1>
                    </div>


                    <div className="navbar-right">
                        <div className="dark-toggle" >
                            <i
                                className={`fa-solid ${isDark ? "fa-sun" : "fa-moon"} toggle`}
                                style={{ color: "#6C63FF", cursor: "pointer" }}
                                onClick={switchTheme}

                            ></i>
                        </div>
                    </div>


                </div>
             
                <div className="side-nav">

                    <button href="#addtask" className={activeLink === "addtask" ? "active" : ""}
                        onClick={() => setActiveLink("addtask")}><i  className="fa-solid fa-plus"></i></button>
                    <button href="#today" className={activeLink === "today" ? "active" : ""}
                        onClick={() => setActiveLink("today")}><i className="fa-solid fa-calendar-xmark"></i></button>
                    <button href="#upcoming" className={activeLink === "upcoming" ? "active" : ""}
                        onClick={() => setActiveLink("upcoming")}><i className="fa-solid fa-calendar-days"></i></button>
                </div>
                {activeLink === "addtask" && (
                <div className="content-area">
                    <div className="maindiv">
                        {activeLink === "addtask" && <Addtasks />}
                    </div>


                    <div className="pdash">
                        {activeLink === "addtask" && <Dashboard variant="mini" />}
                    </div>
                </div>)}
               







           
            <div className="full-dash">
                {activeLink === "dashboard" && <Dashboard variant="full" />}
            </div>
        </div>

    );
}
export default Home;