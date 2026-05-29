import React from "react";
import "./Home.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import Feed from "../../components/Feed/Feed";
import { useData } from "../../context/DataContext";
const Home = () => {
  const { sidebar } = useData();
  return (
    <>
      <Sidebar />
      <div className={`container ${sidebar ? "" : "large_container"}`}>
        <Feed />
      </div>
    </>
  );
};

export default Home;
