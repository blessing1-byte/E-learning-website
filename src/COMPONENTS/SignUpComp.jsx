import React from "react";
import cookies from "js-cookie";

const SignUpComp = () => {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    tel: "",
    password: "",
    confirmPassword: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      //[name] is in a square bracket because we intend to get the key word, name from the input fields.
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submitted", form);
    const userData = {
      name: form.name,
      email: form.email,
      password: form.password,
    };
    cookies.set("user", JSON.stringify(userData), { expires: 30 });
    console.log("SAVED", userData);
    const User = cookies.get("user");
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
      type: "tel",
      name: "tel",
      placeholder: "Enter phone Number",
    },
    {
      type: "password",
      name: "password",
      placeholder: "Enter password",
    },
    {
      type: "password",
      name: "confirmPassword",
      placeholder: "Confirm Password",
    },
  ];
  return (
    <form onSubmit={handleSubmit}>
      {inputFields.map(({ type, name, placeholder }) => (
        <input
          key={name}
          type={type}
          name={name}
          placeholder={placeholder}
          onChange={handleChange}
          value={form[name]}
        />
      ))}
      <button type="submit">Submit</button>
    </form>
  );
};

export default SignUpComp;
