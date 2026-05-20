import { useState } from 'react'
import './App.css'
import Footer from './Footer'
import MainPage from './MainPage/MainPage';
import Success from './Success/Success';

function App() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [showMainPage, setShowMainPage] = useState(true);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleSubscribe = (email) => {
    setSubmittedEmail(email);
    setShowMainPage(false);
    setShowSuccess(true);
  };


  return (
    <>
      <MainPage show={showMainPage} onSubmitEmail={handleSubscribe} />
      <Success show={showSuccess} email={submittedEmail} />
      <Footer />
    </>
  )
}

export default App
