import { useState, useEffect } from "react";

const RickAndMorty = () => {
  const [allRick, setAllRiks] = useState([]);

  // const [search, setSearch] = useState([]);
  const [result, setResult] = useState([]);

  const [select, setSelect] = useState("");

  const url = "https://rickandmortyapi.com/api/character";
  useEffect(() => {
    (async function () {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.statusText}`);
        }
        const datas = await response.json();

        const rickMap = datas.results.slice(0, 20).map((item) => {
          return {
            id: item.id,
            img: item.image,
            name: item.name,
            species: item.species,
            status: item.status,
            gender: item.gender,
          };
        });

        setAllRiks(rickMap);
        setResult(rickMap);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const inInput = e.target.masukInput.value.toLowerCase();

    const filtered = allRick.filter((item) => {
      const searchItem = item.name.toLowerCase().includes(inInput);

      const selectFilter =
        select === "" ||
        item.species.toLowerCase() === select.toLocaleLowerCase();

      return searchItem && selectFilter;
    });

    setResult(filtered);

    e.target.masukInput.value = "";
  };

  return (
    <>
      {/* FORM SEARCH */}
      <form onSubmit={handleSubmit} className='mb-5 flex gap-3'>
        <input
          type='text'
          placeholder='Search by name...'
          id='masukInput'
          name='masukInput'
          // value={keyword}
          // onChange={handleChange}
          className='border px-3 py-1 rounded w-64'
        />

        <button
          type='submit'
          className='bg-blue-600 text-white px-4 py-1 rounded'
        >
          Search
        </button>
        <select
          onChange={(e) => {
            setSelect(e.target.value);
          }}
          value={select}
          name='selectItem'
          id='selectItem'
        >
          <option value='' disabled>
            Choose Species to Filter
          </option>
          <option value='human'>Human</option>
          <option value='alien'>Alien</option>
        </select>
        <button
          className='border bg-amber-300 rounded-3xl'
          onClick={() => {
            setResult(allRick);
            setSelect("");
          }}
          type='button'
        >
          Reset Filter
        </button>
      </form>

      {/* GRID DATA */}
      <div className='grid grid-cols-4'>
        {result.map((item) => (
          <div
            className='bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden'
            key={item.id}
          >
            <img src={item.img} alt={item.name} />
            <p>Name : {item.name}</p>
            <p>species : {item.species}</p>
            <p>status : {item.status}</p>
            <p>Gender : {item.gender}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default RickAndMorty;
