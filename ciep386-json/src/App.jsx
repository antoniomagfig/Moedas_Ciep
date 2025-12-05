import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "@/pages/Home";
import Welcome from "@/pages/Welcome";
import TeacherDashboard from "@/pages/TeacherDashboard";
import StudentDashboard from "@/pages/StudentDashboard";
import Store from "@/pages/Store";
import Ranking from "@/pages/Ranking";
import Profile from "@/pages/Profile";
import Layout from "@/Layout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Welcome" element={<Welcome />} />

        <Route
          path="/TeacherDashboard"
          element={
            <Layout currentPageName="TeacherDashboard">
              <TeacherDashboard />
            </Layout>
          }
        />
        <Route
          path="/StudentDashboard"
          element={
            <Layout currentPageName="StudentDashboard">
              <StudentDashboard />
            </Layout>
          }
        />
        <Route
          path="/Store"
          element={
            <Layout currentPageName="Store">
              <Store />
            </Layout>
          }
        />
        <Route
          path="/Ranking"
          element={
            <Layout currentPageName="Ranking">
              <Ranking />
            </Layout>
          }
        />
        <Route
          path="/Profile"
          element={
            <Layout currentPageName="Profile">
              <Profile />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
