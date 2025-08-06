import logo from "./logo.svg";
import "./App.css";
import {
  createBrowserRouter,
  createHashRouter,
  RouterProvider,
} from "react-router-dom";
import { IndexRoute } from "./Routes/IndexRoute";
import Header from "./components/Header";
import Footer from "./components/Footer";

const route = createHashRouter(IndexRoute);

function App() {
  return (
    <>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <RouterProvider router={route} />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
