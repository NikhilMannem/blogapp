import React, { useState } from "react";
import axios from "axios";
import "./Send.css";

function Update() {
  const [userId, setUserId] = useState("");
  const [postId, setPostId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  async function updatePost(event) {
    event.preventDefault();

    const payload = {
      userId,
      title,
      body,
    };

    try {
      const response = await axios.put(`https://jsonplaceholder.typicode.com/posts/${postId}`, payload);
      alert(`Status: ${response.status}`);
    } catch (error) {
      alert("Try again later");
    }
  }

  return (
    <div className="card">
      <h2>Update Message</h2>
      <form className="cardForm" onSubmit={updatePost}>
        <label>User ID</label>
        <input
          className="field"
          type="number"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <label>Post ID</label>
        <input
          className="field"
          type="number"
          value={postId}
          onChange={(e) => setPostId(e.target.value)}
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

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default Update;