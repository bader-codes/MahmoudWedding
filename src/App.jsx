import Countdown from './Components/Count/CountDown';
import Journey from './Components/Journey/Journey';
import Profile from './Components/Profile/Profile';
import Wedding from './Components/Wedding/Wedding';
import Footer from './Components/Footer/Footer';
import Date from './Components/Date/Date';
import './App.css';

export default function App() {

  return (
    <>
      <div className="flex min-h-max overflow-hidden flex-col justify-between items-center container mx-auto px-4 sm:px-8 py-5 border rounded-md mt-4 border-gray-200 w-[95%] md:w-[85%] xl:w-[50%] max-w-full">
        <Wedding />
        <Date />
        <Countdown />
        <Profile />
        <Journey />
        <Footer />
      </div>
    </>
  )
}