
import * as Yup from 'yup';


export const signUpSchema =  Yup.object({
    name:Yup.string().min(4).required("Name is required"),
    email:Yup.string().email("invalid email"),
    password:Yup.string().matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 
    "Password must contain 8+ chars, 1 uppercase, 1 lowercase, 1 number, and 1 special char")
});

export const loginSchema = Yup.object({
    email:Yup.string().email("Email is required").required("Emai; is required"),
    password:Yup.string().required("Password is required")
})