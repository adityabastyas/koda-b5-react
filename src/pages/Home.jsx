import Heading from "../components/Heading";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <div className='flex flex-col'>
        <Heading title={"Home"} />
        <Footer />
      </div>
    </>
  );
}

export default Home;
