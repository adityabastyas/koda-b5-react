import Heading from "../components/Heading";

import Footer from "../components/Footer";
function About() {
  return (
    <>
      <Heading title={"About"} />

      <div className='flex justify-center items-center bg-amber-100 h-[120px]'>
        <p className='text-3xl'>About</p>
      </div>

      <Footer />
    </>
  );
}

export default About;
