import Header from "./Components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Footer from "./Components/Footer";
import Sidebar from "./Components/Sidebar";
import CreatePost from "./Components/CreatePost";
import Postlist from "./Components/PostList";
import { useState } from "react";
import PostListProvider from "./Store/Post-List-Store";
import WelcomeMessage from "./Components/WelcomeMessage";
import { Outlet } from "react-router-dom";
function App() {
  const [selectedTab, setselectedTab] = useState("Home");

  return (
    <>
      <PostListProvider>
        <section className="workspace">
          <Sidebar
            selectedTab={selectedTab}
            setselectedTab={setselectedTab}
          ></Sidebar>
          <div className="content">
            <Header></Header>
            <Outlet />
            <Footer></Footer>
          </div>
        </section>
      </PostListProvider>
    </>
  );
}

export default App;
