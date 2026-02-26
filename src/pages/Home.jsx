import { loadCountries } from "../shared/api/loadCountries";
import { useEffect, useState } from "react";
import CountryCard from "../entities/country/CountryCard";
import SearchInput from "../features/SearchInput";

const Home = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);     
  const [error, setError] = useState(null);        

  useEffect(() => {
 
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await loadCountries();
        setCountries(data);      
      } catch (err) {
        setError(err.message || "Не удалось загрузить список стран");
        console.error("Ошибка загрузки стран:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

  }, []); 


  return (
    <div className="container">
    <div className="mt-40">
    <SearchInput />
    </div>
    <div className="
  flex flex-wrap justify-center gap-10
  min-[376px]:gap-[72px]
  mt-20
">
        {countries.map((country) => (
          <CountryCard key={country.name} flag={country.flag.svg} name={country.name} population={country.population} region={country.region} capital={country.capital} />
        ))}
    </div>
    </div>
  );
};

export default Home;