import AppRoutes from "./AppRoutes";
import "./shared/style.scss";
import { AuthProvider } from "./features/auth/auth.context.jsx";
import { PostContextProvider } from "./features/posts/post.context.jsx";

function App() {
  return (
    <>
      <AuthProvider>
        <PostContextProvider>
          <AppRoutes />
        </PostContextProvider>
      </AuthProvider>
    </>
  );
}

export default App;
