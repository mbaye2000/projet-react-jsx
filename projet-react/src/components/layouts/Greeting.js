import { user } from "../layouts/user";

function Greeting() {
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Hello, {user.prenom}</h2>
    </div>
  );
}

export default Greeting;
