import React from "react";

const Model = () => {
    return (
        <div className="container mt-4">
            <div className="row g-3">

                <div className="col-md-4">
                    <div className="card">
                        <img
                            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
                            className="card-img-top"
                            alt="Laptop"
                        />
                        <div className="card-body">
                            <h5 className="card-title">Laptop</h5>
                            <p className="card-text">Price: ₹55000</p>
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card">
                        <img
                            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
                            className="card-img-top"
                            alt="Mobile"
                        />
                        <div className="card-body">
                            <h5 className="card-title">Mobile</h5>
                            <p className="card-text">Price: ₹25000</p>
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card">
                        <img
                            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
                            className="card-img-top"
                            alt="Watch"
                        />
                        <div className="card-body">
                            <h5 className="card-title">Watch</h5>
                            <p className="card-text">Price: ₹5000</p>
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Model;