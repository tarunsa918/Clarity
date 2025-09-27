import React, { useEffect, useRef ,useState,} from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import "./App.css";
import Home from "./components/Home/home";


import { DarkModeProvider } from "./components/Theme/DarkMode";

function App(){
  const mainContentRef=useRef(null);
  const [activeLink, setActiveLink] = useState("addtask");
return(
 <div>
   <DarkModeProvider>
  <Sidebar mainContentRef={mainContentRef}
      activeLink={activeLink}
        setActiveLink={setActiveLink}/>

    <Home mainContentRef={mainContentRef}
            activeLink={activeLink}
        setActiveLink={setActiveLink}/>

    </DarkModeProvider>
    


  </div>
  );
 }
 export default App;
