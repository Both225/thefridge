"use client";

import { useState } from "react";
import AuthForm from "../../_components/AuthForm";
import AuthInput from "../../_components/AuthInput";

import SignUpButton from "./SignUpButton";
import { signup } from "@/app/_services/auth/signupService";

function SignUpFormContainer() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    await signup({ email, password, fullName: name, phoneNumber, address });
  }

  return (
    <div className="space-y-3 flex flex-col">
      <AuthForm onSubmit={handleSubmit}>
        <AuthInput
          value={email}
          placeholder={"Email address"}
          onChange={setEmail}
        />
        <AuthInput
          value={password}
          placeholder={"Password"}
          type="password"
          onChange={setPassword}
        />
        <AuthInput value={name} placeholder={"Name"} onChange={setName} />
        <AuthInput
          value={phoneNumber}
          placeholder={"Phone number"}
          onChange={setPhoneNumber}
        />
        <AuthInput
          value={address}
          placeholder={"Address"}
          onChange={setAddress}
        />
        <SignUpButton text={"Sign up"} />
      </AuthForm>
      <p className="text-weak text-[1.4rem] text-center">OR</p>
      <SignUpButton text={"Login with Google"} primary={false} />
    </div>
  );
}

export default SignUpFormContainer;
