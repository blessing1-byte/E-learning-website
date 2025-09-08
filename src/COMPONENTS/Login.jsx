import React from "react";
import Cookies from "js-cookie";
import "./SignUpComp";
const Login = () => {
  const [loggedInDetails, setLoggedInDetails] = React.useState({
    name: "",
    email: "",
    password: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    let cookieUser = Cookies.get("user");
    const user = cookieUser ? JSON.parse(cookieUser) : null;
    if (
      user &&
      user.email == loggedInUser.email &&
      user.name == loggedInUser.name &&
      user.password == loggedInUser.password
    ) {
      alert("Successful Login");
      console.log("Successful Login");
    } else {
      alert("User Not Registered");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoggedInDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const inputFields = [
    {
      type: "text",
      name: "name",
      placeholder: "Enter Full Name",
    },
    {
      type: "email",
      name: "email",
      placeholder: "Enter valid Email",
    },
    {
      type: "password",
      name: "password",
      placeholder: "Enter Password",
    },
  ];
  const loggedInUser = {
    name: loggedInDetails.name,
    email: loggedInDetails.email,
    password: loggedInDetails.password,
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        {inputFields.map(({ name, type, placeholder }) => (
          <input
            key={name}
            type={type}
            name={name}
            placeholder={placeholder}
            value={loggedInDetails[name]}
            onChange={handleChange}
          />
        ))}
        <button type="submit">submit</button>
      </form>
    </div>
  );
};

export default Login;
