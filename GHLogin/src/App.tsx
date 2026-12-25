import  {useState} from "react";
import axios from "axios";
import "./App.css";
import DemoRender from "./components/defaultpage";
interface type {
  login: string;
  avatar_url: string;
  repos_url: string;
  followers: number;
  following: number;
  bio: string;
}
interface repo {
  html_url: string;
  name: string;
  id: number;
}
function App() {
  
  const [username, setUsername] = useState("");
  const [inf, setInf] = useState<type | null>(null);
  const [repoInfo, setRepoInfo] = useState<repo[]>([]);
  const [error, setError] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  // async function main() {
  //   const response = await axios.get<type>(
  //     `https://api.github.com/users/${username}`,
  //   );
  //   setInf(response.data);
  // }

  async function main() {
    const cleanUsername = username.replace(/\s+/g, "").toLowerCase();
    if (!cleanUsername) return;
    try {
      setError("");
      const res = await Promise.all([
        axios.get(`https://api.github.com/users/${cleanUsername}`),
        axios.get(`https://api.github.com/users/${cleanUsername}/repos`),
      ]);
      setInf(res[0].data);
      setRepoInfo(res[1].data);
      setUsername("");
      setSearch("");
    } catch (error) {
      setError("User not found!");
      setUsername("");
      setInf(null);
      setRepoInfo([]);
      setSearch("");
    }
  }

  return (
    <>
      <div>
        {/* input */}
        <input
          type="text"
          placeholder="username (lowercase)"
          value={username}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setUsername(e.target.value.replace(/\s+/g, "").toLowerCase())
          }
        />
        {/* button */}
        <button type="submit" onClick={main}>
          🔍
        </button>
        <div>{!inf && !error && <DemoRender />}</div>

        {inf && (
          <div>
            <img src={inf.avatar_url} alt={inf.login} />
            <h3>
              <span className="login-label">Login:</span>{" "}
              <span className="login-username">{inf?.login}</span>
            </h3>
            <div className="profile-stats">
              <div className="stat-item">
                <span className="login-label">Followers:</span>
                <span className="stat-value">{inf?.followers}</span>
              </div>
              <div className="stat-item">
                <span className="login-label">Following:</span>
                <span className="stat-value">{inf?.following}</span>
              </div>
            </div>
            {inf?.bio && (
              <div className="bio-row">
                <span className="login-label">Bio:</span>
                <span className="bio-value">{inf.bio}</span>
              </div>
            )}

            {/* search field */}
            <div>
              <div className="repos-header">
                <h4>Repositories: </h4>
                <input
                  type="text"
                  value={search.trim()}
                  placeholder="search for repo.."
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setSearch(e.target.value.toLowerCase());
                  }}
                />
              </div>
              {repoInfo
                .filter((d) => d.name.toLowerCase().includes(search))
                .map((d) => {
                  return (
                    <li key={d.id}>
                      <a href={d.html_url}>{d.name}</a>
                    </li>
                  );
                })}
            </div>
            {/* {repoInfo.map((d) => {
              return (
                <li key={d.id}>
                  <a href={d.html_url}>{d.name}</a>
                </li>
              );
            })} */}
          </div>
        )}
      </div>

      <div>{!username && error}</div>
    </>
  );
}

export default App;
