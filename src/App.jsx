import Login from "./Frontendapp/Login/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Registeruser from "./Frontendapp/Login/Registeruser/Registernewuser";
import Adminlog from "./Frontendapp/Login/Admin/Adminlog";
import Forgotpassword from "./Frontendapp/Login/Forgotpassword/Forgotpassword";
import Dashboard from "./Frontendapp/Postlogin/Dashboard";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import Products from "./Frontendapp/Postlogin/Products";
import { Cart } from "./Frontendapp/Postlogin/Cart";
// import SessionModal from "./Frontendapp/Reusablecomponnets/SessionModal";

function App() {
  return (
    <BrowserRouter>
    {/* <SessionModal /> */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Registeruser />} />
        <Route path="/adminlog" element={<Adminlog/>}/>
        <Route path="/forgotpassword" element={<Forgotpassword/>}/>
        <Route path="/Cart" element={<Cart/>}/>

       <Route
    path="/products"
    element={
      <ProtectedRoute>
        <Products />
      </ProtectedRoute>
    }
  />      
    <Route 
        path="/dashboard" 
        element=
        {
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
         }        
        />
  
      </Routes>
    </BrowserRouter>
  );
}

export default App;
// function App() {
//   return <h1>App Working</h1>;
// }

// export default App;