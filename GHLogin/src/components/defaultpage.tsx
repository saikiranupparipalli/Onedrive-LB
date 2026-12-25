import React, { useEffect } from "react";
import axios from "axios";

interface type {
  login: string;
  avatar_url: string;
  repos_url: string;
}
interface repo {
  html_url: string;
  name: string;
  id: number;
}
function DemoRender() {
  const [inf, setInf] = React.useState<type | null>(null);
  const [repoInfo, setRepoInfo] = React.useState<repo[]>([]);
  const [search, setSearch] = React.useState<string>("");
  useEffect(() => {
    const cached = localStorage.getItem("defaultProfile");
    if (cached) {
      const { user, repos } = JSON.parse(cached);
      setInf(user);
      setRepoInfo(repos);
      return;
    }
    fetchData();
    async function fetchData() {
      const response = await Promise.all([
        axios.get("https://api.github.com/users/saikiranupparipalli"),
        axios.get("https://api.github.com/users/saikiranupparipalli/repos"),
      ]);
      setInf(response[0].data);
      setRepoInfo(response[1].data);
      localStorage.setItem(
        "defaultProfile",
        JSON.stringify({
          user: response[0].data,
          repos: response[1].data,
        }),
      );
    }
  }, []);

  return (
    <>
      <div>
        <img src={inf?.avatar_url}></img>
        <h3>
          <span className="login-label">Login:</span>{" "}
          <span className="login-username">{inf?.login}</span>
        </h3>
        <div className="bio-row">
          <span className="login-label">Bio:</span>
          <span className="bio-value">
            Hey there! I'm sai kiran, currently im on learning backend dev.
          </span>
        </div>

        <div className="repos-header">
          <h4>Repositories: </h4>
          <input
            type="text"
            placeholder="search for repo.."
            value={search.trim()}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearch(e.target.value.toLowerCase())
            }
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
    </>
  );
}
export default DemoRender;
