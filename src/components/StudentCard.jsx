const StudentCard = ({ name, course, duration, status }) => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="card border border-primary mb-5">
            <div className="card-body">
              <h5 className="card-title">{name}</h5>
              <p className="card-text">{course}</p>
              <p className="text-primary">Duration : {duration}</p>
              <span className="bg-success">{status}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentCard;