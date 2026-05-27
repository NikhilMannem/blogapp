import React, { useEffect, useState } from "react";
import axios from "axios";
import './Home.css';

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
        setPosts(response.data);
      } catch (error) {
        console.error("Unable to load posts", error);
      }
    }

    fetchPosts();
  }, []);

  return (
    <section className="postPanel">
      {posts.map((entry) => (
        <article className="postCard" key={entry.id}>
          <h2>{entry.title}</h2>
          <p>{entry.body}</p>
        </article>
      ))}
    </section>
  );
}

export default Home;