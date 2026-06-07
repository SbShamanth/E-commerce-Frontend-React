import uselogin from "../../app-ext/Hooks/uselogin";
import "../Designs/Login.css"

function Login() {

    const {handleregister,handleadminlog,handleforgotpassword,handleSubmit,form,setForm,error, setError,handleChange}=uselogin();


  return (
    <div className="login-page">
      <div className="login-card">

        <h2 className="login-title">Login</h2>

        {/* Email */}
        <div className="input-group">
          <label>Username</label>
          <input
            type="text"
            name='username'
            value={form.username}
            onChange={handleChange}
            placeholder="Enter email or username"
              onCopy={(e) => e.preventDefault()}
  onPaste={(e) => e.preventDefault()}
          />
        </div>
        {error}

        {/* Password */}
        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            name='password'
            value={form.password}
            onChange={handleChange}
            placeholder="Enter password"

          />
        </div>

        {/* Button */}
        <button className="login-btn" onClick={(e)=>handleSubmit(form)}>Login</button>

        {/* Options */}
        <div className="extra-options">
          <button className="link-btn" onClick={handleforgotpassword}>
            Forgot Password
          </button>

        <button className="secondary-btn" onClick={handleregister}>
            Register User
        </button>

          <button className="admin-btn" onClick={handleadminlog}>
            Login as Admin
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;