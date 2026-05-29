import React from "react";
import "./Loading.css";
const Loading = () => {
  return (
    <>
      {Array(9)
        .fill(0)
        .map((item, index) => (
          <div key={index} className="card">
            <div className="img"></div>
            <div className="flex">
              <h2 className="h2"></h2>
              <div className="">
                <div className=""></div>
                <div className=""></div>
              </div>
            </div>
          </div>
        ))}
    </>
  );
};

export default Loading;
