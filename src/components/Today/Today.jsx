import { useState, useRef } from "react"
import "./Today.css"
function Today() {
    const handlePrev = () => {


    const heading = useRef(null);
    const prevday = useRef(null);
    const nextday = useRef(null);
    const days = ["Yesterday", "Today", "Tommorow"];
    const [currentIndex, setCurrentIndex] = useState(1);

        if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
    };
    const handleNext = () => {
        if (currentIndex < days.length - 1) setCurrentIndex(currentIndex + 1);
    };
    return (<div>
        <i className="fa-duotone fa-solid fa-square-caret-left icon prev-icon"
            id="prevbtn"
            ref={prevday}
            onClick={handlePrev}
        />

        < h6 className="dayHeading" id="dayHeading" > {days[currentIndex]}</h6 >
        <i className="fa-duotone fa-solid fa-square-caret-right icon next-icon"
            id="nextbtn"
            ref={nextday}
            onClick={handleNext}></i>
    </div>);
}
export default Today;