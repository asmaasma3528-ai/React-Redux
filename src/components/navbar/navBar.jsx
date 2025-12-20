import { Link } from "react-router-dom";


export default function NavBar(){
    return(
        <div id = "nav-container">
           <Link to = "/">
           <h1>Utility</h1>
           </Link> 

           <ul>
            <Link to = "/todos">
            <li>Add Todos</li>
            </Link>

            <Link to = "/notes">
            <li>Todos Notes</li>
            </Link>
           </ul>
        </div>
    )
}