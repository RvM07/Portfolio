import React from "react";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";
import Page5 from "./pages/Page5";
import ProjectsPage from "./pages/ProjectsPage";
import Page6 from "./pages/Page6";
import Header from "./components/Header";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <div id="main">
        <Header />
        <div id="section-home">
          <Page1 />
        </div>
        <Page2 />
        <div id="section-services">
          <Page3 />
        </div>
        <Page4 />
        <Page5 />
        <ProjectsPage />
        <Page6 />
        <Footer />
      </div>
    </>
  );
};

export default App;
