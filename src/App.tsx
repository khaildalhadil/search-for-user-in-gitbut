import { useState } from "react"
// import { Button } from "@/components/ui/button"
import SearchForm from "./form/SearchForm";
import UserProfile from "./user/UserProfile";


export default function App() {

  const [userName, setUserName] = useState("rahmaAlmamari");

  return (
    <main className="flex min-h-svh flex-col items-center justify-center max-w-[1300px] m-auto my-10 md:my-2">
      <SearchForm userName={userName} setUserName={setUserName} />
      <UserProfile userName={userName} />
    </main>
  )
}
