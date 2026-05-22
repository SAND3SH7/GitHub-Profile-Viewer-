import "./RepoList.css"


export function RepoList({ repos }) {
    console.log(repos)
  return (

    <div className="repositories">
      <h2>Repositories</h2>
     <div className="repo-container">
      {repos.slice(0, 4).map((repo) => (
        
        <div
        className="Repo-Box"
         key={repo.id}>
          <h3>{repo.name}</h3>
          <p>{repo.description}</p>
        </div>
      ))}
      </div>
    </div>
  )
}