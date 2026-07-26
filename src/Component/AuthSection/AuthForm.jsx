import "./AuthForm.css";
import { AuthLogic } from "./authLogic.js";

export default function AuthForm() {
   const { isLogin, handleChange, errors, handleSubmit, changeRegister, formData } = AuthLogic();

   return (
      <>
         <section className="auth-sec">
            <div className="auth-container">
                        <div className="auth-title"> <h1>{isLogin ? "Login in Your Account" : "Create Your Account"}</h1></div>

               <form onSubmit={handleSubmit}>
                  <div className="input-field">
                     {!isLogin && (
                        <>
                           <input type="text" name="name" placeholder="Enter First Name" value={formData.name} onChange={handleChange} />
                           <div className="error" > {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}</div>

                        </>
                     )}

                     <input type="email" name="email" value={formData.email} placeholder="Enter Email" onChange={handleChange} />
                     <div className="error"> {errors.email && <p style={{ color: "red", display: "inline-block" }}>{errors.email}</p>}</div>

                     <input type="password" name="password" value={formData.password} placeholder="Enter Password" onChange={handleChange} />
                    <div className="error">{errors.password && <p style={{ color: "red" }}>{errors.password}</p>}</div>
                  </div>
                  <button type="submit">{isLogin? "Login":"Sign up"}</button>
               </form>
               <div className="login-sign" ><p>Do you have already an account?<span onClick={changeRegister}>{isLogin ? "Sign Up" : "Login"}</span></p></div>
            </div>


         </section>

      </>
   )
}

