import useFetch from "../hook/useFetch";

function FakeProducts() {
  const url = "https://fakestoreapi.com/products";

  const { data, loading, error } = useFetch(url);

  if (loading) {
    return (
      <div className='flex justify-center pt-[100px] bg-amber-200'>
        <p className='text-[100px]'>Loading....</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className='flex justify-center pt-[100px] bg-red-500'>
        <p className='text-[100px]'>Error: {error}</p>
      </div>
    );
  }

  return (
    <>
      <div>
        <div className='grid grid-cols-4 gap-4 p-10'>
          {data.map((item) => {
            return (
              <div key={item.id}>
                <img src={item.image} alt='' />
                <p>{item.category}</p>
                <p>{item.price}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default FakeProducts;
