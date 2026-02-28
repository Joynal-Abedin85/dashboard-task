import { Routes,Route } from "react-router-dom";
import Login from "./pages/login";
import PrivateRoute from "./routes/privateroute";
import Dashboard from "./pages/dashboard";


function App(){

  return(

    <Routes>

      <Route path="/" element={<Login/>} />

      <Route
        path="/dashboard"
        element={
          // <PrivateRoute>
            <Dashboard/>
          /* </PrivateRoute> */
        }
      />

    </Routes>

  )

}

export default App;