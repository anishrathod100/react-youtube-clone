import React, { useContext, useEffect, useState } from "react";
import { createContext } from "react";

export const allData = createContext();
import { API_KEY } from "../data";

export const DataContext = ({ children }) => {
  const [sidebar, setSidebar] = useState(true);
  const [category, setCategory] = useState(0);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState(data);

  const fetchData = async () => {
    const api = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;

    try {
      setLoading(true);
      await fetch(api)
        .then((res) => res.json())
        .then((data) => setData(data.items));
    } catch (error) {
      console.log("Youtube fetch data error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [category]);

  const value = {
    sidebar,
    setSidebar,
    category,
    setCategory,
    data,
    loading,
    search,
    setSearch,
  };
  return <allData.Provider value={value}>{children}</allData.Provider>;
};
export default DataContext;
export const useData = () => useContext(allData);
