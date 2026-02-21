import react, { useState, useEffect } from "react";
import axios from "axios";
import ProductModal from "./productModal.jsx";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [isClose, setIsClose] = useState(false);
  const [selectedProductData, setSelectedProductData] = useState(null);

  useEffect(() => {
    FetchData();
  }, []);

  const FetchData = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res?.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const HandleChange = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredProducts = products.filter((product) =>
      product.title.toLowerCase().includes(searchTerm),
    );
    setProducts(filteredProducts);
  };

  const HandleClick = (val) => {
    console.log(val);
    setSelectedProductData(val);
    setIsClose(true);
  };

  const SortData = () => {
    const sortedProducts = [...products].sort((a, b) => a.price - b.price);
    setProducts(sortedProducts);
  };

  const SortHighToLow = () => {
    const sortedProducts = [...products].sort((a, b) => b.price - a.price);
    setProducts(sortedProducts);
  };

  return (
    <>
      <input
        type="text"
        onChange={HandleChange}
        placeholder="Search..."
        style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
      />
      <button style={{ cursor: "pointer" }} onClick={SortData}>
        Sort by Price (Low to High )
      </button>
      <button style={{ cursor: "pointer" }} onClick={SortHighToLow}>
        Sort by Price (High to low )
      </button>

      <div
        style={{
          border: "1px solid black",
          padding: "10px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        {products.map((val, ind) => {
          return (
            <div
              key={ind}
              onClick={() => HandleClick(val)}
              style={{
                cursor: "pointer",
                border: "1px solid black",
                padding: "10px",
                width: "200px",
                height: "300px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={val.image}
                alt={val.title}
                style={{
                  width: "40%",
                  height: "40%",
                  objectFit: "contain",
                  marginTop: "20px",
                }}
              />

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <h5>{val.title}</h5>

                <h6 style={{ fontWeight: "bold" }}>{val?.price}</h6>

                <p>{val?.category}</p>
              </div>
            </div>
          );
        })}
      </div>
      <ProductModal
        close={isClose}
        setIsClose={setIsClose}
        productData={selectedProductData}
      />
    </>
  );
}

export default Dashboard;
