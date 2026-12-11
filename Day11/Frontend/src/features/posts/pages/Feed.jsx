import "../style/feed.scss";

const Feed = () => {
  return (
    <main className="feed-page">
      <div className="feed">
        <div className="posts">
          <div className="user">
            <img
              src="https://i.pinimg.com/736x/84/06/7b/84067b2a206629b598a46f5ba8d68687.jpg"
              alt="profile"
            />
            <p>Username</p>
          </div>
          <img
            src="https://i.pinimg.com/736x/b1/6e/d7/b16ed7786ce5bd090fb9f7638554a4ff.jpg"
            alt="post"
          />
          <div className="icons">
            <div className="left">
              <button></button>
              <button></button>
              <button></button>
            </div>
            <div className="right"></div>
          </div>
          <div className="bottom">
            <p className="caption">Test:Caption</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Feed;
