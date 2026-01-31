"use client";
import { useState} from "react";
import axios from "axios";

interface Joke {
  id: number;
  joke: string;
}

export default function Home() {
  const [jokes, setJokes] = useState<Joke[]>([]);

  async function Data() {
    try {
      const res = await axios.get("http://localhost:8000");
      setJokes(res.data);
    } catch (error) {
      console.log("Data not found", error);
    }
  }
  Data();


  return (
    <>
      {jokes.map((item) => (
        <div key={item.id}>
          <h1>{item.joke}</h1>
        </div>
      ))}
    </>
  );
}
