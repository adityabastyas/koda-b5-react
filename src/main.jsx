import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
// import './index.css'
// import App from "./App.jsx";
import Calculate from "./components/Calculate.jsx";
import Headers from "./components/Headers.jsx";
import ProductData from "./pages/ProductData.jsx";
import RickAndMorty from "./pages/RickAndMorty.jsx";
import Router from "./Router.jsx";
import Login from "./Login.jsx";
import Home from "./pages/Home.jsx";
import FakeProducts from "./pages/FakeProducts.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <ThemeProvider> */}
    {/* <BrowserRouter> */}
    {/* <ProductData /> */}
    {/* <Headers /> */}
    {/* <Calculate /> */}
    <RickAndMorty />
    {/* <FakeProducts /> */}
    {/* <Router /> */}
    {/* <Login /> */}
    {/* </BrowserRouter> */}
    {/* </ThemeProvider> */}
  </StrictMode>
);
