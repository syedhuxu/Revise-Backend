const CreatePost = () => {
  return (
    <main className="create-post-page">
      <div className="form-container">
        <h1>Create Post</h1>
        <form>
          <label htmlFor="postImgage">Select Image</label>
          <input type="file" name="postImgage" id="postImgage" hidden />
          <input type="text" name="caption" id="caption" />
          <button className="button">Create</button>
        </form>
      </div>
    </main>
  );
};

export default CreatePost;
