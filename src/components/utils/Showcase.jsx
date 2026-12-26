import React from "react";
import SET from "../Tailored/SET";
import hammer from "../../assets/flairs/hammer-svgrepo-com.svg"

const detailDivider = (arr) => {
  const result = [];
  for (let i = 0; i < arr.length; i+=3) {
    result.push(arr.slice(i, i + 3));
  }
  return result;
};

const Showcase = ({ detail=[1,2,3,4,5,6,7,8] }) => {
  const detailF = detailDivider(detail);
  console.log(detailF)
  return (
    <div className="cflex showcase-cnt">
      {detailF.map((arr) => (
        <div className="cflex showcase">
          {arr.map((e, i) => (
            <div className="show-item" key={i}>
              <img className="hammer-sh" src={hammer} alt="Hammer" />
              <h1>WSG</h1>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Showcase;
