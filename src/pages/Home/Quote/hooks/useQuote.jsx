import { useState } from "react";
import { useEffect } from "react";
import { instance } from "@lib/axios";

const useQuote = () => {
  const [open, setOpen] = useState(true);
  const [quote, setQuote] = useState({});
  // \201C

  useEffect(() => {
    const currentDate = new Date().toLocaleDateString("en-us", {
      month: "numeric",
      day: "2-digit",
      year: "2-digit",
    });

    const getQuote = async () => {
      const response = await instance.get("/api/quote");

      if (response.status === 200) {
        const { data } = response;
        setQuote(data);

        localStorage.setItem("quote", JSON.stringify(data));
      } else {
        console.error(response);
      }
    };

    const checkQuote = () => {
      const quote = localStorage.getItem("quote");
      if (quote === null) {
        getQuote();
      } else {
        const quoteForTheDay = JSON.parse(quote);
        const date_expires = new Date(quoteForTheDay?.expires_at);
        const date_now = new Date(currentDate);

        if (date_expires < date_now) {
          getQuote();
          return;
        } else {
          setQuote(quoteForTheDay);
        }
      }
    };

    checkQuote();
  }, []);
  return { quote, setOpen, open };
};

export default useQuote;
