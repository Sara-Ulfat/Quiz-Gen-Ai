

import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "../../ContextApp/languageProvider.jsx";
import { generateQuiz } from "../../Services/api.js";
import { toast } from 'sonner';
import { addQuizData, getData } from "../../firebase/firebaseServices.js";
import { auth } from "../../firebase/firebase-config.js";


export const QuizLogic = () => {
    const [loading, setLoading] = useState(false)

    const { lang } = useContext(LanguageContext);
    const [quiz, setQuiz] = useState([]);
    const [userAns, setuserAns] = useState(null);
    const [correctAns, setCorrectAns] = useState(null);

    // State to manage quiz parameters and status
    const [addData, setAddData] = useState({
        level: "",
        date: "",
        language: "",
        correctAnswer: "",
        status: "",
        question: ""
    });
    const [adminName, setAdminName] = useState("username")

    useEffect(() => {
        const storedName = localStorage.getItem("userName");
        setAdminName(storedName)

    }, [])

    // Update language in state whenever context changes
    useEffect(() => {
        if (lang) {
            setAddData(prev => ({
                ...prev,
                language: lang,
            }));
        }
        setQuiz([]); // Reset quiz when language changes
    }, [lang]);

    // Generic function to update any field in the addData state
    const updateField = (field, value) => {
        setAddData(prev => ({
            ...prev,
            [field]: value,
        }));
        setQuiz([]);
    };

    // Fetches a new quiz from the API based on current state
    const fetchQuiz = async () => {

        // Validation checks
        if (!addData.level || !addData.date || !addData.language) {
            toast.info("Please select level, date, and language first.", {
                style: { fontSize: "1rem", width: "400px", padding: "10px", color: "#fff", backgroundColor: "#B331F1", marginTop: "7vh" }
            });
            return;
        }
        if (!navigator.onLine) {
            toast.error("Failed to generate quiz. Please check your internet.", {
                style: { fontSize: "1rem", width: "400px", padding: "10px", color: "#fff", backgroundColor: "red", marginTop: "7vh" }
            });
            return; // Yahin se function wapas chala jayega aur aage stuck nahi hoga
        }
        setLoading(true)

        try {
            const data = await recieveData();
            await new Promise(resolve => setTimeout(resolve, 3000));

            const quizs = await generateQuiz(addData.language, addData.level, data);
            if (quizs && quizs.length > 0) {
                setQuiz(quizs);
                setCorrectAns(quizs[0].correctAnswer);
                setuserAns(null);
            } else {
                toast.error("no question received from api", {
                    style: { fontSize: "1rem", width: "400px", padding: "10px", color: "#fff", backgroundColor: "red", marginTop: "7vh" }
                });
            }



            toast.success("Quiz generated successfully!");
        } catch (error) {
            toast.error("Failed to generate quiz. Please check your internet.");
        } finally {
            setLoading(false)
        }
    };

    // Saves the current result to Firebase and fetches the next question
    const displayQuiz = async () => {
        const finalData = {
            level: addData.level,
            language: addData.language,
            date: addData.date,
            status: addData.status,
            question: addData.question
        };


        try {
            await addQuizData(finalData);

        } catch (error) {
            toast.error("something went wrong");
            return
        }

        // Reset status, clear user answer, and get next quiz
        setAddData(prev => ({ ...prev, status: "" }));
        fetchQuiz();
        setuserAns(null);
    };

    // Handles user answer selection and updates status
    const selectedUserAnswer = (answer) => {
        setuserAns(answer);

        if (answer === correctAns) {
            setAddData(prev => ({ ...prev, status: "correct", question: quiz[0].question }));
        } else {
            setAddData(prev => ({ ...prev, status: "wrong", question: quiz[0].question }));
        }
    };

    const recieveData = async () => {
        const user = auth.currentUser

        try {
            if (user) {
                const quizData = await getData(user.uid, lang)
                return quizData

            }
            return null

        } catch (error) {
            toast.error("something went wrong")
        }
    }

    return { addData, quiz, updateField, fetchQuiz, displayQuiz, correctAns, userAns, selectedUserAnswer, recieveData, adminName, loading };
};
