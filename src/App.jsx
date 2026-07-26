import {Routes,Route, Navigate, useLocation} from "react-router-dom";
import { useState } from "react";
import Navbar from "./Component/NavbarSection/Navbar.jsx";
import LangSlider from "./Component/LangSliderSection/LangSlider.jsx";
import AISlider from "./Component/AISliderSection/AISlider.jsx";
import "./index.css";
import "./App.css";
import { Toaster } from 'sonner';
import Quiz from "./Pages/Quiz.jsx";
import Auth from "./Pages/Auth.jsx";
import AuthGuard from "./Component/RouteGuard/AuthGuard.jsx";

 export default function App() {
      const location = useLocation();
      const isAuthPage = location.pathname === "/Auth";
      const [isOpenLangSlider,setIsOpenLangSlider] = useState(true);

      const toggleSlider = () => {
        setIsOpenLangSlider(!isOpenLangSlider)
      }

  return(
    <>
   {!isAuthPage && <Navbar onToggle={toggleSlider}/>}
    <main className="main">
      <Toaster richColors position="top-center" />
  
   <Routes>
   <Route path="/" element={< Navigate to ="/Quiz" />} />
   <Route path="/Quiz" element={<AuthGuard><Quiz /></AuthGuard>} />

      <Route path="/Auth" element={<Auth />} />

      
    </Routes>
    </main>
    {!isAuthPage && (
      <>
       <LangSlider isVissible={isOpenLangSlider}/>
    <AISlider />
      </>
    )}
  
    </>
  )
}