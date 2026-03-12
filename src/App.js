import './App.css';
import {BrowserRouter as Router,Routes,Route,Navigate} from "react-router-dom";
import Layout from './Components/layout';
import Home from './Components/Home/Home';
import ChatGrid from './Components/Chat/ChatGrid';
import Feed from './Components/Feed/Feed';
import Users from './Components/Users/Users';
import SubscriptionPlan from './Pages/SubscriptionPlan';
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route
            path={"/"}
            element={<Layout name="Dashboard"><Home/></Layout>}
          />
        </Routes>
        <Routes>
          <Route
            path={'/feed'}
            element={<Layout name="Feed"><Feed/></Layout>}
          />
        </Routes>
        <Routes>
          <Route
            path={"/chat"}
            element={<Layout name="Agentic AI"><ChatGrid baseUrl="http://127.0.0.1:8000/api/" roles="user"/></Layout>}
          />
        </Routes>
        <Routes>
          <Route
            path={"/users"}
            element={<Layout name="User Management"><Users/></Layout>}
          />
        </Routes>
        
        <Routes>
          <Route
            path={"/subscription-plans"}
            element={<Layout name="Subscription Plans"><SubscriptionPlan/></Layout>}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;