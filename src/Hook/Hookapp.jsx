import { useEffect, useState } from "react";

const useApps = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // নিশ্চিত হও ফাইলটি public ফোল্ডারের ভেতরে আছে
        const res = await fetch("/Data.json"); 
        
        if (!res.ok) {
          throw new Error("Data load korte somossa hoyeche");
        }

        const data = await res.json();

        // কৃত্রিমভাবে দেরি করানো (Loading state দেখার জন্য)
        setTimeout(() => {
          setApps(data);
          setLoading(false);
        }, 1500);
        
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { apps, loading };
};

export default useApps;