const Content = ({id,className, childeren}) => {
  return (
    <div className={`${className} content-section`} id={id}>{childeren}</div>
  )
}

export default Content