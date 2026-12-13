import React from "react";
import Field from "./Field";

const NewSection = () => {
  return (
    <div>
      <Field label="Email Address" type="email" />
      <Field label="Password" type="password" />
    </div>
  );
};

export default NewSection;
