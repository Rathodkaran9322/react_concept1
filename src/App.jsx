import Card from "./components/Card";
import StudentCard from "./components/StudentCard";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <>
      <h1>Welcome to Concepts</h1>
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <Card
              title="Todays Match Nz vs India"
              description="Cards support a wide variety of content, including images, text, and links."
            />
          </div>

          <div className="col-md-4">
            <Card
              title="Success"
              description="Mehnat chi savay asel tar andharat hi yashacha deep ujalto."
            />
          </div>

          <div className="col-md-4">
            <Card
              title="Focus"
              description="Dhyaan ekach dishela asel tar kontehi laksha kathin rahat nahi."
            />
          </div>
        </div>
      </div>

      <hr />

      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <StudentCard
              name="Karan Rathod"
              course="MERN STACK"
              duration="2hrs"
              status="Active"
            />
          </div>
          <div className="col-md-6">
            <StudentCard
              name="Pratik Kumbhar"
              course="JAVA FULL STACK"
              duration="1hrs"
              status="Dective"
            />
          </div>
        </div>
      </div>

      <hr />

      <div className="container">
        <div className="row g-3">
          <div className="col-md-4">
            <ProductCard
              image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
              productName="Laptop"
              price="55000"
              available="Yes"
            />
          </div>

          <div className="col-md-4">
            <ProductCard
              image="https://media.ldlc.com/r1600/ld/products/00/06/06/42/LD0006064272_0006064293.jpg"
              productName="Mobile"
              price="100000"
              available="Yes"
            />
          </div>

          <div className="col-md-4">
            <ProductCard
              image="https://m.media-amazon.com/images/I/619-LCtlL6L._AC_UF1000,1000_QL80_.jpg"
              productName="Watch"
              price="2500"
              available="No"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;