import { Link } from "react-router-dom";
import "./home.css";

export default function Home(){
    return(
        <div id = "home-container">
            <Link to = "/todos" style = {{textDecoration:"none"}}>
             Add Todos
            </Link>
           <br />
           <br />
            <Link to = "/notes" style = {{textDecoration:"none"}}>
             Todos Notes
            </Link>
        </div>
    )
}