import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});
  useEffect(() => {
    try {
      async function fetchData() {
        let res = await fetch(`https://open.er-api.com/v6/latest/${currency}`);
        let response = await res.json();
        setData(response.rates);
        console.log(data);
      }
      fetchData();
    } catch (error) {
      console.log("Error :", error);
    }
  }, [currency]);
  console.log(data);
  return data;
}

export default useCurrencyInfo;
