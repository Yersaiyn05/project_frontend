import Header from "./components/Header";
import Nav from "./components/nav";
import "./App.css";
import Aside from "./components/aside";
import Main from "./components/Main";
import Footer from "./components/footer";
function App() {
  return (
    <div id="root">
      <Header />
      <Nav />
      <div className="content-wrapper">
        <Aside />
        <Main />
      </div>
      <Footer />
    </div>
  );
}

export default App;