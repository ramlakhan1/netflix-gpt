import { AuthProvider } from "./authProvider/AuthProvider";
import Body from "./components/Body";

function App() {
  return (
    <AuthProvider>
      <Body />
    </AuthProvider>
  );
}

export default App;
