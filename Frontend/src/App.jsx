import { RouterProvider } from "react-router";
import { router } from "./routes/routes";
import "./shared/global.scss";

import { AuthProvider } from "./features/auth/auth.context";
import { SongContextProvider } from "./features/song/song.context";

function App() {
  return (
    <AuthProvider>
      <SongContextProvider>
        <RouterProvider router={router} />;
      </SongContextProvider>
    </AuthProvider>
  );
}

export default App;
