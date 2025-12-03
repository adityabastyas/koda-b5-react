import CardProduct from "./CardProduct";

function TableProduct({ products }) {
  return (
    <header className='flex  max-w-[80%] border-b-black'>
      <table className='border-separate border-spacing-2 border'>
        <caption>Table Product</caption>
        <thead>
          <tr>
            <th className='border border-gray-500'>Product Name</th>
            <th className='border border-gray-500'>Quantity</th>
            <th className='border border-gray-500'>Price</th>
            <th className='border border-gray-500'>Status</th>
          </tr>
        </thead>
        <tbody>
          {products.map((data, idx) => {
            return (
              <CardProduct
                key={idx}
                name={data.name}
                quantity={data.quantity}
                price={data.price}
                status={data.status}
              />
            );
          })}
        </tbody>
      </table>
    </header>
  );
}

export default TableProduct;
