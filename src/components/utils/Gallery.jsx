import React from "react";

const Gallery = ({ className = "left", title, desc, img, plaq }) => {
  return (
    <div className={`cflex gallery ${className}`}>
      <img className="btn-alt large" src={img} alt="" />
      <p className="hv-ef">{desc}</p>
      <div>
        <h1>{title}</h1>
        <p>{plaq}</p>
      </div>
    </div>
  );
};

export default Gallery;
