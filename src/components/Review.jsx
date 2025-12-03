import Heading from "./Heading";
import Footer from "./Footer";
import { useEffect, useState } from "react";

function Review() {
  const [review, setReview] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const inputUser = e.target.inputUser.value;

    setReview([...review, inputUser]);

    e.target.inputUser.value = "";

    // let nilaiInput;
    // let inputUser = e.target.inputUser.value;

    // nilaiInput = [...review, inputUser];

    // setReview(nilaiInput);

    // localStorage.setItem("reviews", JSON.stringify(nilaiInput));

    // inputUser = "";
  };

  // useEffect(() => {
  //   const dariLocal = localStorage.getItem("reviews");
  //   setReview(() => {
  //     return JSON.parse(dariLocal) || [""];
  //   });
  // }, []);

  useEffect(() => {
    const data = localStorage.getItem("reviews");

    if (data && review.length === 0) {
      setReview(JSON.parse(data));
    } else {
      localStorage.setItem("reviews", JSON.stringify(review));
    }
  }, [review]);

  return (
    <>
      <Heading title={"Review"} />
      <div className='h-[50vh]'>
        <form
          onSubmit={handleSubmit}
          className='flex justify-center gap-2.5 pt-8'
        >
          <label htmlFor='inputUser'>Review</label>
          <input
            type='text'
            id='inputUser'
            name='inputUser'
            className='border'
          />
          <button className='border p-1 bg-amber-400 rounded-sm' type='submit'>
            Submit
          </button>
        </form>
      </div>
      <div className='bg-amber-400'>
        <section className='grid grid-cols-3 gap-4 p-6'>
          {review.map((item, idx) => {
            return (
              <div className='border rounded-lg p-4 bg-blue-100' key={idx}>
                {item}
              </div>
            );
          })}
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Review;
