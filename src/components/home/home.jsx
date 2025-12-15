import { Link } from "react-router-dom";

export default function Home(){
    return(
        <div>
            <Link to = "/todos">
             Add Todos
            </Link>

            <Link to = "/notes">
             Todos Notes
            </Link>
        </div>
    )
}