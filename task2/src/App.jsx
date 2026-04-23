import React, { useState } from "react";

import useApi from "./hooks/useApi";
import useLocalStorage from "./hooks/useLocalStorage";
import useDebounce from "./hooks/useDebounce";
import useFetch from "./hooks/useFetch";

export default function App() {
  const [name, setName, removeName] =
    useLocalStorage("username", "");

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 1000);

  const {
    data: users,
    loading: usersLoading
  } = useApi(
    async () => {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      return res.json();
    },
    []
  );

  const {
    data: posts,
    loading: postsLoading,
    cacheHit
  } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1>Lab 13.2 Custom Hooks</h1>

      <hr />

      <h2>1. useLocalStorage</h2>

      <input
        placeholder="Enter name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <button onClick={removeName}>
        Clear
      </button>

      <p>Saved Name: {name}</p>

      <hr />

      <h2>2. useDebounce</h2>

      <input
        placeholder="Type search..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <p>Typing: {search}</p>
      <p>Debounced: {debouncedSearch}</p>

      <hr />

      <h2>3. useApi</h2>

      {usersLoading ? (
        <p>Loading users...</p>
      ) : (
        users?.map((user) => (
          <p key={user.id}>
            {user.name}
          </p>
        ))
      )}

      <hr />

      <h2>4. useFetch + Cache</h2>

      <p>
        Cache Used:{" "}
        {cacheHit ? "Yes" : "No"}
      </p>

      {postsLoading ? (
        <p>Loading posts...</p>
      ) : (
        posts
          ?.slice(0, 5)
          .map((post) => (
            <p key={post.id}>
              {post.title}
            </p>
          ))
      )}
    </div>
  );
}