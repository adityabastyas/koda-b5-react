import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  // const [data, setData] = useState(() => {
  //   if (typeof url === "function") return url();
  //   return url;
  // });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) return;

    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Gagal mengambil data");
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);
  return { data, loading, error };
};

export default useFetch;
