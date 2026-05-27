import React, { useState } from "react";
import axios from "axios";
import "./Send.css";

function Delete() {
  const [postId, setPostId] = useState("");

  async function deletePost(event) {
    event.preventDefault();

    try {
      const response = await axios.delete(`https://jsonplaceholder.typicode.com/posts/${postId}`);
      alert(`Status: ${response.status}`);
    } catch (error) {
      alert("Could not delete it");
    }
  }

  return (
    <div className="card">
      <h2>Delete Post</h2>
      <form className="cardForm" onSubmit={deletePost}>
        <label>Post ID</label>
        <input
          className="field"
          type="number"
          value={postId}
          onChange={(e) => setPostId(e.target.value)}
        />
        <button type="submit">Delete</button>
      </form>
    </div>
  );
}

export default Delete;