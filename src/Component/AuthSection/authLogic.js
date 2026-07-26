import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUpSchema, loginSchema } from "./authSchema.js";
import { auth } from "../../firebase/firebase-config.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";

export const AuthLogic = () => { // Function yahan start hua
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const schemaToUse = !isLogin ? signUpSchema : loginSchema;
    try {
      await schemaToUse.validate(formData, { abortEarly: false });
      setErrors({});

      if (isLogin) {
       const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
        console.log(userCredential.user.displayName)
        if(userCredential.user.displayName) {
          localStorage.setItem("userName",userCredential.user.displayName)
        } else {
           localStorage.setItem("userName","User")
        }
         navigate("/");

      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        await updateProfile(userCredential.user, { displayName: formData.name });
        await userCredential.user.reload();
        setIsLogin(true);
        setFormData({
          name:"",
          email:"",
          password:""
        })
      }
    } catch (error) {
    if (error.inner) {
        const validationErrors = {};
        error.inner.forEach((err) => {
          validationErrors[err.path] = err.message;
        });
        setErrors(validationErrors);
      } 
      // Agar error Firebase ka hai
      else {
        console.error("Firebase Error:", error.code);
        if (error.code === 'auth/email-already-in-use') {
          setErrors({ email: "This email is already registered!" });
        } else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
          setErrors({ password: "Invalid email or password!",email:"Invalid email or password" });
        } else if (error.code === 'auth/user-not-found') {
          setErrors({ email: "User not found with this email!" });
        } else {
          setErrors({ general: error.message });
        }
      }
    
    }
  }

  const changeRegister = () => {
    setIsLogin(!isLogin);
    setFormData({ name: "", email: "", password: "" });
    setErrors({});
  };

  return { isLogin, handleSubmit, handleChange, errors, changeRegister, formData };
}; 