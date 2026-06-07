import { useNavigate } from "react-router-dom";
import { useRegistrationServices } from '../Common/Prelogin/registeruserservices';
import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { setLoginData } from "../../Frontendapp/redux/loginreducer";

const uselogin = () => {

const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [form, setForm] = useState({username: "",password: ""}); 
const dispatch=useDispatch();

const handleChange = (e) => 
  {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const {getUserLOginRestAPI} =useRegistrationServices();

const navigate=useNavigate();

const handleregister=()=>{
navigate("/register");
}

const handleadminlog=()=>{
    navigate("/adminlog");
}

const handleforgotpassword=()=>{
    navigate("/forgotpassword");
}

const handleSubmit = async (requestBody) => 
{
  if(!form.username || !form.password )
  {
    setError('username  and passwordis required');
  }

setLoading(true);
setError(null);
try{
      const response = await getUserLOginRestAPI(requestBody);
      console.log('fetched response but no last login',response);
const updatedresponse=
{
  ...response,
  lastLogin: new Date().toISOString()
}

  console.log("updated  after lastlogin",updatedresponse);
  console.log("Saved login time:", updatedresponse.lastLogin);
      // save tokens
    localStorage.setItem(
      "accessToken",
      response.accessToken
    );

    localStorage.setItem(
      "refreshToken",
      response.refreshToken
    );


  dispatch(setLoginData(updatedresponse));
navigate('/dashboard',{ replace: true });

  return updatedresponse;
    } catch (err) 
    {
      setError(err.message || "Login failed");
      throw err;
    } finally 
    {
      setLoading(false);
    }
  };

return {
 handleregister,
 handleadminlog,
 handleforgotpassword,
 handleSubmit,
 handleChange,
 form,
 setForm,
 error, 
 setError
  }
}

export default uselogin;
