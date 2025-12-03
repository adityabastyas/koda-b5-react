import { Link } from "react-router";

function Heading({ title }) {
  return (
    <>
      <header className='flex justify-between text-2xl p-[20px] bg-amber-100'>
        <h1>{title}</h1>
        <ul className='flex gap-[15px]'>
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/about"}>About</Link>
          </li>
          <li>
            <Link to={"/contact"}>Contact</Link>
          </li>
          <li>
            <Link to={"/review"}>Review</Link>
          </li>
        </ul>
      </header>
    </>
  );
}

export default Heading;
