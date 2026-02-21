import react from 'react';

function ProductModal({close, productData,setIsClose}) {

    return (
        <>
        {close &&
        <div style={{position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", backgroundColor: "white", padding: "20px", border: "1px solid black"}}>
            <h2>Product Details</h2>
            <img src={productData?.image} alt={productData?.title} style={{ width: "200px", height: "200px" }} />
            <p>Product Name: {productData?.title}</p>
            <p>Price: {productData?.price}</p>
            <p>{productData?.description}</p>
            <button onClick={() => setIsClose(false)}>Close</button>
        </div>
        }
        </>
    )   
}

export default ProductModal;