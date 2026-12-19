const Content = ({ id, className="", childeren }) => {
  return (
    <div className={`content-section ${className}`} id={id}>
      {childeren}
    </div>
  );
};

export default Content;
