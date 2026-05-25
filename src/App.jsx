import React from "react";
import "./App.css";

const flowers = Array.from({ length: 12 });

const App = () => {
  return (
    <div className="garden">
      {flowers.map((_, i) => (
        <div key={i} className={`flower f${i % 6}`}>
          <div className="center"></div>

          <span className="petal p1"></span>
          <span className="petal p2"></span>
          <span className="petal p3"></span>
          <span className="petal p4"></span>
          <span className="petal p5"></span>
          <span className="petal p6"></span>
        </div>
      ))}
    </div>
  );
};

export default App;