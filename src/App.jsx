import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import CardList from "./components/CardList";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=12`
      );
      setUserData(data);
    } catch (error) {
      console.error("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  const handlePageChange = (newIndex) => {
    setUserData([]); // Trigger skeleton immediately
    setIndex(newIndex);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500/30">
      <Header index={index} />
      <CardList
        loading={loading}
        userData={userData}
        index={index}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default App;