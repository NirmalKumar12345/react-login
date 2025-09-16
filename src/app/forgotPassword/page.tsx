"use client";
import { InputOTPForm } from "@/components/inputPassword";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import React from "react";

const Forgotpassword = () => {
       const router = useRouter();
  const handleSubmit = () => {
    router.push("/login");
  };
  return (
    <div className="flex justify-center items-center h-screen" style={{
      backgroundImage: "url('/image/forgot.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="font-bold text-2xl">Forgot Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Enter your registered email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Button>Send OTP</Button>
              </div>
            </div>
          </form>
          <div className="mt-5">
            <InputOTPForm />
          </div>
          <br />
          <div className="flex justify-between">
    <Button
            type="submit"
            className="cursor-pointer"
            onClick={handleSubmit}
          >
            Back
          </Button>
     <Button type="submit" className="cursor-pointer bg-blue-500 hover:bg-blue-600">Submit</Button>
</div>
        </CardContent>
      </Card>
    </div>
  );
};
export default Forgotpassword;
