const ProductCard = ({ image, productName, price, available }) => {
  return (
    <div className="card h-100 shadow-sm">
      {image && (
        <div className="bg-light p-2 d-flex align-items-center justify-content-center">
          <img
            src={image}
            className="card-img-top"
            alt={productName}
            style={{ height: "220px", width: "100%", objectFit: "contain" }}
          />
        </div>
      )}
      <div className="card-body">
        <h5 className="card-title">{productName}</h5>
        <p className="card-text fw-bold text-success">₹{price}</p>
        <span
          className={`badge ${available === "Yes" ? "bg-success" : "bg-danger"}`}
        >
          {available === "Yes" ? "Available" : "Not Available"}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;