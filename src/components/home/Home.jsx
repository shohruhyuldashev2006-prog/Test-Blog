import "./Home.css";

import Post from "../../cards/Post";
import NavBar from "../../Layout/NavBar";
import Footer from "../../Layout/Footer";

function Home({ switchTheme, filteredPosts, search, setSearch }) {
  return (
    <div>
      <div>
        <NavBar
          switchTheme={switchTheme}
          filteredPosts={filteredPosts}
          search={search}
          setSearch={setSearch}
        />

        <div className="post-div">
          {filteredPosts.map((item) => {
            return (
              <Post
                key={item.id}
                id={item.id}
                imgUrl={item.imgUrl}
                type={item.type}
                title={item.title}
                imgAuthor={item.imgAuthor}
                author={item.author}
                date={item.date}
              />
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Home;
