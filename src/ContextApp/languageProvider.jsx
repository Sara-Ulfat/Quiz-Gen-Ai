import {  createContext, useState } from "react";

export const LanguageContext = createContext()


export function LanguagePrivider({children}) {
    const [lang,setLang] = useState(null)
   
    const choseLanguage = (newLang) => {
         setLang(newLang)
         
    }
   return(
    <>
    <LanguageContext.Provider value={{lang,choseLanguage}}>
        {children}
    </LanguageContext.Provider>
    </>
   )
}