import "./ProfileCart.css"

export function ProfileCart({ userData }) {
  return (
    <>
      {userData && (
        <div className="card">
          <div className='up'>
            <div className='image'><img src={userData.avatar_url} width="150" /></div>
            <div className="right">
              <h2>{userData.name}</h2>
              <p>Username: {userData.login}</p>
            </div>
          {userData.location}
          {userData.company}
          {userData.email}
          </div>
          <div className="down">
            <div>Followers: {userData.followers}</div>
            <div>Following: {userData.following}</div>
            <div>Public Repos: {userData.public_repos}</div>
          </div>

        </div>
      )}
    </>
  )
}