import Card from "./components/Card";
import StudentCard from "./components/StudentCard";
import ProductCard from "./components/ProductCard";
import Accordian from "./components/Accordian";
import ProgressBar from "./components/ProgressBar";
import EmployeeTable from "./components/EmployeeTable";
import ProductModal from "./components/ProductModel";

function App() {

  const employees = [
    {
      id: 1,
      name: "Pratik",
      designation: "Manager",
      salary: 30000
    },
    {
      id: 2,
      name: "Kumbhar",
      designation: "Accountant",
      salary: 40000
    },
    {
      id: 3,
      name: "Bgmi",
      designation: "Developer",
      salary: 40000
    },
    {
      id: 4,
      name: "Karan",
      designation: "Java Fullstack",
      salary: 40000
    }
  ];

  return (
    <>
      <h1>Welcome to Concepts</h1>

      {/* Card Section */}
      <div className="container mt-4">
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

      {/* Student Card Section */}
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

      {/* Product Cards */}
      <h2 className="text-center my-4">Our Products</h2>

      <div className="container my-4">
        <div className="row g-3">

          <div className="col-md-4">
            <ProductCard
              image="https://www.itaf.eu/wp-content/uploads/2021/01/Best-laptops-in-2021-7-things-to-consider-when-buying-a-laptop.jpg"
              productName="Laptop"
              price="50000"
              available="Yes"
            />
          </div>

          <div className="col-md-4">
            <ProductCard
              image="https://m.media-amazon.com/images/I/71XA0QCW5lL._SL1500_.jpg"
              productName="Smart Watch"
              price="2000"
              available="Yes"
            />
          </div>

          <div className="col-md-4">
            <ProductCard
              image="https://m.media-amazon.com/images/I/71lRZYFdsmL._AC_SL1080_.jpg"
              productName="Mobile Phone"
              price="100000"
              available="Yes"
            />
          </div>

        </div>
      </div>

      <hr />

      {/* Accordion Section */}
      <h1 className="text-center my-4">React Accordion</h1>

      <div className="container">
        <div className="accordion" id="accordionExample">

          <Accordian
            id="One"
            title="Accordion #1"
            content="This is the first item's accordion body."
          />

          <Accordian
            id="Two"
            title="Accordion #2"
            content="This is the second item's accordion body."
          />

          <Accordian
            id="Three"
            title="Accordion #3"
            content="This is the third item's accordion body."
          />

        </div>
      </div>

      <hr />

      {/* Progress Bar Section */}
      <h2 className="text-center my-4">Skills Progress</h2>

      <ProgressBar
        subject="HTML"
        color="orange"
        percent={90}
      />

      <ProgressBar
        subject="CSS"
        color="blue"
        percent={80}
      />

      <ProgressBar
        subject="JavaScript"
        color="green"
        percent={70}
      />

      <hr />

      {/* Employee Table Section */}
      <h2 className="text-center my-4">Employee Details</h2>

      <div className="container mb-5">
        <EmployeeTable employees={employees} />
      </div>

      <hr /><hr />
      <div className="container">
        <div className="row">
          <div className="col-md-4">
          </div>
        </div>
      </div>

      <div className="container mt-4 mb-5">
        <div className="row">
          <div className="col-md-12">

            <div className="d-flex flex-row gap-2 flex-wrap">

              <ProductModal
                id="one"
                buttonName="Btn1"
                title="Laptop"
                description="High-performance laptop designed for coding, multitasking,and everyday productivity."
              />

              <ProductModal
                id="Two"
                buttonName="Btn2"
                title="Mobile Phone"
                description="Sleek and responsive smartphone equipped with a sharp camera system,smooth dispaly."
              />

              <ProductModal
                id="Three"
                buttonName="Btn3"
                title="SmartWatch"
                description="Track your daily fitness goals,heart rate,and sleep patterns effortlessly"/>

            </div>

          </div>
        </div>
      </div>

    </>
  );
}

export default App;