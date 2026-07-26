import {db,auth} from "./firebase-config.js";
import {collection,addDoc,getDocs,query,where, getDoc} from "firebase/firestore";

export const addQuizData = async(userQuiz) => {
    const user = auth.currentUser
    if(user) {

        const dataToSave = {
            ...userQuiz,
            user_id:user.uid,
            createAT:new Date()
        }
        if(!dataToSave || Object.keys(dataToSave).length===0) {
        console.log("your quiz is empty");
        return
    }
    try {
        const docRef = await addDoc(collection(db,"userQuizzes"),dataToSave)
        console.log(docRef)
    } catch(error) {
        console.error("something went wrong",error);
        throw new Error(error)
    }
}
    }
    

   

    export const getData = async(userId,choseLanguage) => {
           const data = []

        try {
            if(!userId || !choseLanguage) {
                console.log("language or id is not available")
            }
           const q = query(collection(db,"userQuizzes"),where("user_id", "==" ,userId),where("language","==",choseLanguage));
      const querySnapShoot = await getDocs(q);
    
      querySnapShoot.forEach((doc) =>{
        console.log(doc.data().question,"Qustiom")
            data.push(doc.data().question)
      })

      return data
        } catch(error) {
            console.log("error",error);
            return [];
        }
      
    }

    export const getAllData = async(userId,choseLanguage) => {
       const data = [];

       try {
        const q = query(collection(db,"userQuizzes"),where("user_id","==",userId),where("language","==",choseLanguage));
        const snapShoot = await getDocs(q);

        snapShoot.forEach((doc) => {
            data.push({id:doc.id,...doc.data()});
        })
        return data
       } catch(error) {
        console.error(error,"Something went wrong")
        throw new Error(error)
       }
    }