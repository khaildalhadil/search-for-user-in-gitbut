import { useState, type FormEvent } from "react"
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { toast } from "sonner"



type SearchFormProps = {
  userName: string,
  setUserName: React.Dispatch<React.SetStateAction<string>>
}

export default function SearchForm({userName, setUserName}: SearchFormProps) {

  const [text, setText] = useState(userName);
  


  const handelSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text == "") {
      toast("Please enter a valid user")
      return;
    };
    setUserName(text.trim());
  }

  return <form onSubmit={handelSearch} className="flex flex-col gap-3 w-full md:w-2/3 self-start p-10">
    <Label htmlFor="search" >GitHub Name</Label>
    <Input type="text" id="serach" value={text} onChange={(e) =>setText(e.target.value)} className="w-full md:w-1/2 mr-10" placeholder="type your name in gitbut" />
    <Button className="cursor-pointer w-full md:w-1/2">Search</Button>
  </form>
}
