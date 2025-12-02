import { useState } from "react";

const counter = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className='flex flex-col items-center gap-4 p-6 bg-gray-100'>
        <button
          className='bg-green-600 text-white px-5 rounded-lg hover:bg-green-700'
          onClick={() => {
            setCount((count) => {
              if (count < 10) {
                return count + 1;
              } else {
                return 10;
              }
            });
          }}
        >
          PLUS
        </button>

        <p className='block text-2xl font-bold text-gray-800 w-20'>
          count is {count}
        </p>

        <button
          className='bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700'
          onClick={() => {
            setCount((count) => {
              if (count > 0) {
                return (count = count - 1);
              } else {
                return 0;
              }
            });
          }}
        >
          MINUS
        </button>
      </div>
    </>
  );
};

export default counter;
