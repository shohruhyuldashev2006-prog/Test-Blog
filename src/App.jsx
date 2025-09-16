import { useEffect, useState } from "react";
import "./App.css";

import Home from "./components/home/Home";
import { Route, Routes } from "react-router-dom";
import Contact from "./components/contact/Contact";
import About from "./components/blog/About";

function App() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  const filteredPosts = posts.filter((post) => {
    return post.title.toLowerCase().includes(search.toLowerCase());
  });

  const switchTheme = (e) => {
    const checked = e.target.checked;

    document
      .querySelector("body")
      .setAttribute("data-theme", checked ? "dark" : "light");
    localStorage.setItem("theme", checked ? "dark" : "light");
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.querySelector("body").setAttribute("data-theme", savedTheme);
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              posts={posts}
              switchTheme={switchTheme}
              filteredPosts={filteredPosts}
              search={search}
              setSearch={setSearch}
            />
          }
        />

        <Route
          path="/:id"
          element={<About posts={posts} switchTheme={switchTheme} />}
        />

        <Route
          path="/contact"
          element={<Contact switchTheme={switchTheme} />}
        />
      </Routes>
    </div>
  );
}

export default App;
