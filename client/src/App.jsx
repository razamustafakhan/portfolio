import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Projects from "./pages/projects/Projects";
import Skills from "./pages/skills/Skills";
import InterView from "./pages/interview/Interview";
import Experience from "./pages/experience/Experience";
import ExpressPage from "./pages/interview/expresspage/Expresspage";
import Mongodbpage from "./pages/interview/mongodbpage/Mongodbpage";
import ReactPage from "./pages/interview/reactpage/Reactpage";
import JavaScriptPage from "./pages/interview/javascriptpage/Javascriptpage";
import Nodejspage from "./pages/interview/nodejspage/Nodejspage";
import Pythonpage from "./pages/interview/pythonpage/Pythonpage";
import Reactnativepage from "./pages/interview/reactnativepage/Reactnativepage";
import Sqlpage from "./pages/interview/sqlpage/Sqlpage";
import Createproject from "./pages/admin/create-project/Createproject";
import Projectdetails from "./pages/projects/Projectdetail";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my-skills" element={<Skills />} />
        <Route path="/my-experience" element={<Experience />} />
        <Route path="/interview-preparation" element={<InterView />} />
        <Route
          path="/interview-preparation/mongodb"
          element={<Mongodbpage />}
        />
        <Route
          path="/interview-preparation/express"
          element={<ExpressPage />}
        />
        <Route path="/interview-preparation/react" element={<ReactPage />} />
        <Route path="/interview-preparation/nodejs" element={<Nodejspage />} />
        <Route path="/interview-preparation/python" element={<Pythonpage />} />
        <Route
          path="/interview-preparation/react-native"
          element={<Reactnativepage />}
        />
        <Route path="/interview-preparation/sql" element={<Sqlpage />} />
        <Route
          path="/interview-preparation/javascript"
          element={<JavaScriptPage />}
        />
        <Route path="/projects" element={<Projects />} />
        <Route path="/project-detail/:id" element={<Projectdetails />} />

        <Route path="/create-project" element={<Createproject />} />
        {/* <Route path="/projects" element={<Projects />} /> */}
      </Routes>
    </>
  );
};

export default App;
