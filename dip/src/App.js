import { useState } from "react";
// import Todo from "./features/todo/Todo";
import Registration from "./features/todo/Registration";
import Login from "./features/todo/Login";
function App() {
  let [user, setUser] = useState([])
  let [show, setShow] = useState(false)
  let [show1, setShow1] = useState(false)

  return (
    <div >
    {
      show ?<Login user={user} setuser={setUser} show1={show1} setshow1={setShow1} />:<Registration user={user} setUser={setUser} show={show} setshow={setShow} />
    }
    </div>

  );
}

export default App;
