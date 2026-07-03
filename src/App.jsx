import { useState } from "react";

function App(){
    const[username, setUsername] = useState("");
    const[user, setUser] = useState(null);

    const getUser = async () =>{
         const response = await fetch(
            `https://api.github.com/users/${username}`
         );
         
         const data = await response.json();

         setUser(data);

        }

    return (
        <div style={{ textAlign: "center" }}>
            <h1>GitHub User Search</h1>

            <input
                type="text"
                placeholder="Enter GitHub username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <button onClick={getUser}>Search</button>

            {user && (
                <div>
                    <h2>{user.login}</h2>
                    <p>Followers: {user.followers}</p>
                    <img 
                    src={user.avatar_url} 
                    alt={user.login} 
                    width="200" 
                    height="200"
                    style={{ borderRadius: "50%" }} />
                </div>
            )}
        </div>
    );
}

export default App;