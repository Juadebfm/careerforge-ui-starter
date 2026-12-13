// In the html file
<input id="password-demo" type="password" value="class-example" />;
<button id="toggle-demo" type="button">
  Show Or Hide
</button>;

// in the javascript file
const input = document.getElementById("password-demo");
const button = document.getElementById("toggle-demo");

button.addEventListener("click", () => {
  input.type = input.type === "password" ? "text" : "password";
});

// React ----------------------------------------------------
import { useState } from "react";

const PasswordDemo = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <input
        type={visible ? "text" : "password"}
        defaultValue="class-example"
      />

      <button type="button" onClick={() => setVisible(!visible)}>
        Show 
      </button>
    </>
  );
};

export default PasswordDemo;

