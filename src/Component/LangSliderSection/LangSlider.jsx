import "./LangSlider.css";
import { useContext } from "react";
import { LanguageContext } from "../../ContextApp/languageProvider";
const languageList = [
  "JavaScript", "Python", "Java", "C++", "TypeScript", 
  "C#", "PHP", "Ruby", "Go", "Rust", 
  "Swift", "Kotlin", "HTML", "CSS", "SQL", 
  "R", "Dart", "Scala", "Perl", "Haskell", 
  "MATLAB", "Objective-C", "Elixir", "Clojure", "Lua", 
  "Julia", "F#", "Erlang", "Groovy", "COBOL", 
  "Fortran", "Lisp", "Prolog", "Ada", "Apex", 
  "Solidity", "Pascal", "Delphi", "Scheme", "VBA", 
  "Bash", "PowerShell", "Crystal", "Nim", "Zig", 
  "Ballerina", "VHDL", "Verilog", "ActionScript", "CoffeeScript",
  "Ocaml",    
  "Haxe",      
  "Raku",     
  "Vlang",     
  "D",       
  "Scheme",    
  "Futhark",   
  "Pharo",      
  "PureScript",
  "APL",

  
  "React", "Angular", "Vue.js", "Next.js", "Django", 
  "Flask", "Laravel", "Spring Boot", "Ruby on Rails", "Express.js", 
  "SvelteKit", "Flutter", "React Native", "ASP.NET Core", "FastAPI", 
  "Symfony", "CodeIgniter", "Ember.js", "Nuxt.js", "Gatsby", 
  "NestJS", "Meteor", "AdonisJS", "Phoenix", "Play Framework", 
  "Grails", "Quarkus", "Micronaut", "Gin", "Echo", 
  "Fiber", "Actix-web", "Rocket", "Blazor", "Xamarin", 
  "Ionic", "Cordova", "CakePHP", "Yii", "Zend Framework", 
  "Sinatra", "Hanami", "Tornado", "Pyramid", "Sanic", 
  "Koa", "Feathers", "Fastify", 
];


export default function Slider({isVissible}) {
    const {choseLanguage} = useContext(LanguageContext);
    return(
        <>
        <div className="language-slider" style={{transform:isVissible?"translateX(2%)" :"translateX(-100%)", transition:"all 0.2s ease"}}>
            <div className="language-list">
                <ul>
                    {languageList.map((lang,index) => (
                        <li key={index} onClick={() => choseLanguage(lang)}>{lang}</li>
                    ))}
                </ul>
            </div>
        </div>
        </>
    )
}