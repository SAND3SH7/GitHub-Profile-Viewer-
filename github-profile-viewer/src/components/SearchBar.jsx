import {useState} from "react"
import "./SearchBar.css"

export function SearchBar({setUsername}){
    const [input,setInput]=useState("");


    function handleSearch(){
        setUsername(input);
    }
    function handleKeyDown(e){
        if(e.key==="Enter"){
            handleSearch();
        }
    }

    return(
        <div>
            <input className="input-button" type="text"
            placeholder="Enter Github username"
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            />
            <button className="search-button" onClick={handleSearch}>Search</button>
        </div>
    )
}
