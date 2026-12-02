const Card = ({ title, description }) => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="card bg-dark text-white">
            <div className="card-body">
              <h5 className="card-title">{title}</h5>
              <p className="card-text">{description}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;