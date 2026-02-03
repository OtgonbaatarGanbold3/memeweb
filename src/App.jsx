import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import Question from './components/Question'
import ResultScreen from './components/ResultScreen'
import { questions } from './data/questions'

function App() {
  const [screen, setScreen] = useState('welcome') // 'welcome', 'quiz', 'result'
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const handleStart = () => {
    setScreen('quiz')
    setCurrentQuestion(0)
    setSelectedAnswer(null)
  }

  const handleAnswer = (type) => {
    setSelectedAnswer(type)
    
    // Add delay for visual feedback before moving to next question
    setTimeout(() => {
      setSelectedAnswer(null)

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        setScreen('result')
      }
    }, 300)
  }

  const handleRestart = () => {
    setScreen('welcome')
    setCurrentQuestion(0)
    setSelectedAnswer(null)
  }

  return (
    <>
      {screen === 'welcome' && (
        <WelcomeScreen onStart={handleStart} />
      )}
      
      {screen === 'quiz' && (
        <Question
          question={questions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
          selectedAnswer={selectedAnswer}
        />
      )}
      
      {screen === 'result' && (
        <ResultScreen onRestart={handleRestart} />
      )}
    </>
  )
}

export default App
