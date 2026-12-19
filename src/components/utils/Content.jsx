const Content = ({ id, className = "", children }) => {
  return (
    <div className={`content-section ${className}`} id={id}>
      {children}
    </div>
  );
};

export default Content;
