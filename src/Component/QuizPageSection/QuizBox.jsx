import "./QuizBox.css";
import { QuizLogic } from "./QuizLogic.js";
import { LeafyGreen, Bolt, FlameKindling, ArrowRight } from "lucide-react";
import "react-datepicker/dist/react-datepicker.css";
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';


export default function Quiz() {
  const { addData, quiz, updateField, fetchQuiz, displayQuiz, selectedUserAnswer, correctAns, loading, userAns, adminName } = QuizLogic();

  return (
    <>
      <div className="quiz-container">
        <div className="wel-admin-premium"><h1>Welcome to QuizGen Ai Practice <span>{adminName}</span></h1></div>
        <div className="select-level">
          <h1>Select Your Level</h1>
          <div className="level-list">
            <div className={addData.level === "Easy" ? "active-level" : ""} onClick={() => updateField("level", "Easy")}><LeafyGreen color="#00803e" size={40} /><p>Easy</p></div>
            <div className={addData.level === "Medium" ? "active-level" : ""} onClick={() => updateField("level", "Medium")}><Bolt color="#e05a00" size={40} /><p>Medium</p></div>
            <div className={addData.level === "Hard" ? "active-level" : ""} onClick={() => updateField("level", "Hard")}><FlameKindling color="#ff3856" size={40} /><p>Hard</p></div>
          </div>
        </div>
        <div className="select-date">
          <h5>Select Quiz Data</h5>
          <input type="date" onChange={(e) => updateField("date", e.target.value)} />
        </div>
        <div className="gen-question-box">
          {loading ? (
                  <div style={{ width: '100%', height:"100%", padding: '20px', borderRadius: '10px', display: "flex", justifyContent: "center", alignItems: "center", background: '#ffffff' }}>
  <div style={{ height: "95%", width: "100%" }}>
    <Skeleton 
      height={40} 
      width="80%" 
      baseColor="#e0e0e0" 
      highlightColor="#f5f5f5" 
      style={{ marginBottom: '20px' }} 
    />
    <Skeleton 
      height={30} 
      count={4} 
      baseColor="#ebebeb" 
      highlightColor="#f5f5f5" 
      style={{ marginBottom: '15px' }} 
    />
  </div>
  </div>
          ) : quiz && quiz.length > 0 ? (
            <div className="quiz-question">
              <h3><span>{addData.language}</span> Learning Quiz</h3>
              <div className="question"><p>{quiz[0].question}</p></div>
              <ul>
                {quiz[0].options.map((option, index) => (
                  <li onClick={() => selectedUserAnswer(option)} key={index} style={{ border: userAns === option ? "1px solid purple" : "none", boxShadow: userAns === option ? "  0 1px 10px #5d19d226,0 4px 8px #3306811a" : "" }}><p>{index + 1}: </p>{option}</li>
                ))}
              </ul>
              <div className="quiz-btn" style={{ display: userAns ? "flex" : "none" }}><button onClick={displayQuiz}>Next<ArrowRight className="next" /></button></div>
            </div>
          ) : (
            <button className="gen-quiz" onClick={fetchQuiz} >Generate Quiz</button>


          )}

        </div>
      </div>
    </>
  )
}
