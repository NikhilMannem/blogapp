import React, { useState } from "react";
import axios from "axios";
import "./Send.css";

function Send() {
  const [userId, setUserId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  async function sendPost(event) {
    event.preventDefault();

    const payload = {
      userId,
      title,
      body,
    };

    try {
      const response = await axios.post("https://jsonplaceholder.typicode.com/posts", payload);
      alert(`Status: ${response.status}`);
    } catch (error) {
      alert("Could not send the post");
    }
  }

  return (
    <div className="card">
      <h2>Send Message</h2>
      <form className="cardForm" onSubmit={sendPost}>
        <label>User ID</label>
        <input
          className="field"
          type="number"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <label>Title</label>
        <input
          className="field"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Body</label>
        <textarea
          className="field"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Send;