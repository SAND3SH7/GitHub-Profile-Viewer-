import axios from 'axios'
import { useEffect, useState } from 'react'
import "./LanguageChart.css"

export function LanguageChart({ username, repoName }) {

  const [languages, setLanguages] = useState(null)

  useEffect(() => {
    axios
      .get(`https://api.github.com/repos/${username}/${repoName}/languages`)
      .then((response) => {
        setLanguages(response.data)
      })

  }, [username, repoName])


  const total = languages
    ? Object.values(languages).reduce((sum, bytes) => sum + bytes, 0)
    : 0


  const colors = [
    "#1E4D8C",
    "#2E9E83",
    "#E46A3A",
    "#7565E3",
    "#F4B400"
  ]


  const languageList = languages
    ? Object.entries(languages).map(([lang, bytes], index) => ({
        name: lang,
        percentage: ((bytes / total) * 100).toFixed(1),
        color: colors[index % colors.length]
      }))
    : []


  return (
    <div className="chart-container">

      <h3>Top Languages</h3>

      
      <div className="progress-bar">
        {languageList.map((lang, index) => (
          <div
            key={index}
            className="segment"
            style={{
              width: `${lang.percentage}%`,
              backgroundColor: lang.color
            }}
          ></div>
        ))}
      </div>


      
      <div className="labels">
        {languageList.map((lang, index) => (
          <div key={index} className="label-item">

            <span
              className="dot"
              style={{
                backgroundColor: lang.color
              }}
            ></span>

            {lang.name} {lang.percentage}%

          </div>
        ))}
      </div>

    </div>
  )
}