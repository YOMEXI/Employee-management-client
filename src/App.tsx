import { Outlet } from "react-router-dom";
import "./App.css";
import Header from "./components/shared/Header";
function App() {
  return (
    <>
      <div className="app">
        <Header />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default App;
