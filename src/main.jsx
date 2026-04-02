import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import "./index.css";
import HeaderPage from "./HeaderPage";
import HeroSection from "./HeroSection";
import FooterPage from "./FooterPage";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HeaderPage/>
    <HeroSection/>
    <FooterPage/>
  </StrictMode>,
);
