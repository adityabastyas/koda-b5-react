function FormProduct({ setProducts }) {
  // const {setProducts} = this.Props

  const submitHandler = (e) => {
    e.preventDefault();

    const newProducts = {};

    Object.assign(newProducts, { name: e.target["product-name"].value });

    Object.assign(newProducts, {
      quantity: e.target["quantity-product"].value,
    });

    Object.assign(newProducts, { price: e.target["price-products"].value });

    Object.assign(newProducts, { status: e.target.status.value });

    setProducts((products) => {
      return [...products, newProducts];
    });

    e.target["product-name"].value = "";
    e.target["quantity-product"].value = "";
    e.target["price-products"].value = "";
    e.target.status.value = "";
  };
  return (
    <header className=' bg-amber-300 border-red-100'>
      <form className=' max-w-[30%]' onSubmit={submitHandler}>
        <div>
          <label htmlFor='name'>Nama Barang</label>
          <input
            name='product-name'
            className='border border-blue-100'
            type='text'
            required
          />
        </div>

        <div>
          <label htmlFor='quantity'>Quantyti</label>
          <input
            name='quantity-product'
            className='border border-blue-100'
            type='number'
            required
          />
        </div>

        <div>
          <label htmlFor='price'>Price</label>
          <input
            name='price-products'
            className='border border-blue-100'
            type='number'
            required
          />
        </div>

        <div>
          <label htmlFor='status'>Status</label>
          <select name='status' defaultValue={""} id=''>
            <option value='' disabled>
              Pilih Status
            </option>
            <option value='ada'>Ada</option>
            <option value='tidak'>Tidak</option>
          </select>
        </div>

        <div className='flex justify-end'>
          <button
            type='submit'
            className='bg-blue-500 text-white py-1 mt-2 rounded'
          >
            Submit
          </button>
        </div>
      </form>
    </header>
  );
}

export default FormProduct;
