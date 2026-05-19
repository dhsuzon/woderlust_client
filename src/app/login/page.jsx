"use client";

import { signIn } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Card,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";


const signInpage = () => {
  const onSubmit = async(e) =>{
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userInfo = Object.fromEntries(formData.entries());
    
    const {data,error} = await signIn.email({
      email:userInfo.email,
      password:userInfo.password,

    })

    if(data) {
      redirect("/destinations")
    }
    if(error) {
      alert(error)
    }

  }
  return (
    <div className="max-w-7xl mx-auto my-4">
      <div className="text-center my-4">
        <h1 className="text-2xl font-bold">Login</h1>
        <p>Start your adventure with Wonderlust</p>
      </div>
      <Card className="border rounded-none">
        <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }
              return null;
            }}
          >
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
          <TextField
            isRequired
            minLength={8}
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }
              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter";
              }
              if (!/[0-9]/.test(value)) {
                return "Password must contain at least one number";
              }
              return null;
            }}
          >
            <Label>Password</Label>
            <Input placeholder="Enter your password" />
            <Description>
              SignIn password must be match created account password
            </Description>
            <FieldError />
          </TextField>
          <div className="flex justify-center gap-2">
            <Button type="submit" className="w-full rounded-none bg-cyan-400">
              SignIn
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default signInpage;
