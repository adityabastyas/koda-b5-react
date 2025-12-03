import TableProduct from "../components/TableProduct";
import FormProduct from "../components/FormProduct";
import { useState } from "react";

function ProductData() {
  const [products, setProducts] = useState([]);

  return (
    <>
      <header className='flex pt-8 bg-amber-600'>
        <h1 className='text-5xl'>Product Data</h1>
      </header>
      <main>
        <div className='flex justify-between'>
          <TableProduct products={products} />
          <FormProduct setProducts={setProducts} />
        </div>
      </main>
    </>
  );
}

export default ProductData;
