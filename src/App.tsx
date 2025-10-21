import { useState } from "react"
// import { Button } from "@/components/ui/button"
import SearchForm from "./form/SearchForm";
import UserProfile from "./user/UserProfile";
import Guid from "./components/Guid";


export default function App() {

  const [userName, setUserName] = useState("");

  return (
    <>
    <main className="min-h-svh max-w-[1300px] m-auto overflow-hidden relative">
      <div className="flex flex-col items-center justify-center">
        <SearchForm userName={userName} setUserName={setUserName} />
        {userName.length <= 0 ? <Guid /> :<UserProfile userName={userName} />}
        
      </div>
    <div className="text-center text-gray-500 absolute bottom-5 left-1/2 -translate-x-1/2">Made By ❤ Khalid Alhadi <a target="_blank" href="https://khalid-cv.netlify.app/" className=" underline">my website</a></div>
    </main>
    </>

  )
}
