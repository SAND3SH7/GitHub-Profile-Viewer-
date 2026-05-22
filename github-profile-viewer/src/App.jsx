import { useState, useEffect } from "react";
import axios from "axios";
import { SearchBar } from "./components/SearchBar"
import { ProfileCart } from "./components/ProfileCart";
import { LanguageChart } from "./components/LanguageChart";
import { RepoList } from "./components/RepoList";
import "./App.css"

function App() {
  const [userData, setUserData] = useState(null);
  const [username, setUsername] = useState("");
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    axios
      .get(`https://api.github.com/users/${username}`)
      .then((response) => {
        setUserData(response.data);


      })
      .catch((error) => {
        console.log("Error:", error);
      });

    axios
      .get(`https://api.github.com/users/${username}/repos`)
      .then((response) => {


        setRepos(response.data);



      })

  }, [username]);

  return (
    <>
      <div className="top">GitHub Profile Viewer component layout mockup</div>
      <div className="box">
        <h1>GitHub User Info</h1>
        <SearchBar setUsername={setUsername} />
        <div className="middle">

          <ProfileCart userData={userData} />
          <div className="middle-between">
            {repos.length > 0 && (
              <LanguageChart
                username={username}
                repoName={repos[4].name}
              />

            )}
            <RepoList repos={repos} />
          </div>

        </div>



      </div>
    </>
  );
}

export default App;