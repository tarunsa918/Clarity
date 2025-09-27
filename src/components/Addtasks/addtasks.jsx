import React, { useState, useEffect, useRef } from 'react';
import "./addtasks.css";
import { useDarkMode } from "../Theme/DarkMode";
import boxImage from "./image.png";
function Addtasks({ mainContentRef }) {
    const { isDark, switchTheme } = useDarkMode();
    const [task, setTask] = useState("");
    const [date, setDate] = useState("");
    const [tasks, setTasks] = useState([]);
    const handleAdd = () => {
        if (task.trim() === "" || date === "") return;
        const newTask = {
            id: Date.now(),
            text: task,
            dueDate: date, // must be in "YYYY-MM-DD" format
        };

        setTasks([...tasks, newTask]);
        setTask("");
        setDate("");
    }
    //const [activeLink, setActiveLink] = useState(null);
    const [show, setShow] = useState(false);
    const [visible, isvisible] = useState(true);
    return (

            <div className={`home-wrapper ${isDark ? "dark-mode" : ""}`}>
                <div className="addtasks">

                    <div className={` add-task ${show ? "show" : ""}`} >
                        <h1>Add-Task</h1>
                    </div>
                    <div className="maincontent" ref={mainContentRef}>
                        {visible && (<div className={`todo ${show ? "show" : ""} ${visible ? "" : "hide"}`}>
                            <h1 > <img className="img" alt="empty box" src={boxImage}></img></h1>
                            <div className="prewritten"><pre>
                                “No pressure, just capture.”<br />
                                Write down <br />
                                what’s on your mind<br />
                                — you can prioritize later.
                            </pre>
                            </div>
                            <div className="box">

                                <button className="btn1" onClick={() => {
                                    setShow(true);
                                    isvisible(false);
                                }}
                                ><i className="fa-solid fa-plus"></i>Add task</button>
                            </div>
                        </div>)}

                    </div>

                </div>
                {show && (
                    <div className='overlay'>
                        <div className={` parentaddtask ${show ? "show" : ""}`}>
                            <div className={`addtaskhover ${show ? "show" : ""}`}>
                                <div className="div1">
                                    <input className="in1" placeholder='Meeting at 5 pm ... '></input>

                                </div>
                                <div className='div2'>
                                    <input className='in2' placeholder='Description'></input>
                                </div>
                                <div className='div3'>
                                    <button className='date'>Date</button>
                                    <select id="priority">
                                        <option value="" hidden>Priority</option>
                                        <option value="1"> Priority 1</option>
                                        <option value="2">Priority 2</option>
                                        <option value="3">Priority 3</option>
                                        <option value="4"> Priority 4</option>
                                    </select>

                                    <select id="tag">
                                        <option hidden>Category</option>
                                        <option>Work</option>
                                        <option>Personal</option>
                                        <option>Study</option>
                                        <option>Shopping</option>
                                    </select>

                                </div>
                                <hr />
                                <div className='div4'>
                                    <div className="cancel">
                                        <button onClick={() => {
                                            isvisible(false);
                                        }
                                        } >add task</button>
                                    </div>
                                    <div className="button">
                                        <button onClick={() => {
                                            setShow(false);
                                            isvisible(true);
                                        }
                                        }>cancel</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>)}
            </div>

    );
}
export default Addtasks;
