"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
   const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let newErrors: { email?: string; password?: string } = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    toast.success("Login successful!");
    router.push("/dashboard");
  };
  const handleGoogleLogin = () => {
    const params = new URLSearchParams({
      client_id: "YOUR_GOOGLE_CLIENT_ID",
      redirect_uri: "YOUR_REDIRECT_URI",
      response_type: "token",
      scope: "openid email profile",
      include_granted_scopes: "true",
      state: "pass-through-value",
    });
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  };
  return (
    <div
      className="flex justify-center items-center h-screen"
      style={{
        backgroundImage: "url('/image/bg1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="font-bold text-2xl">
            Login to your account
          </CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
          <CardAction></CardAction>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email*</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                   value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                 {errors.email && (
                  <span className="text-red-500 text-xs">{errors.email}</span>
                )}
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password*</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter Password"
                  required
                    value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {errors.password && (
                  <span className="text-red-500 text-xs">{errors.password}</span>
                )}
                <a
                  href="/forgotPassword"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button
            type="submit"
            className="w-full cursor-pointer bg-blue-500 hover:bg-blue-600"
            onClick={handleLogin}
          >
            Login
          </Button>
          <div className="flex items-center w-full my-2">
            <div className="flex-1 border-t border-black"></div>
            <span className="mx-2 text-gray-700">or</span>
            <div className="flex-1 border-t border-black"></div>
          </div>
          <div className="flex justify-center items-center gap-2 w-full">
            <Button
              variant="outline"
              className="w-full cursor-pointer"
              onClick={handleGoogleLogin}
            >
              <img
                src="/image/google.png"
                alt="Google Logo"
                className="w-7 h-7"
              />
              Login with Google
            </Button>
          </div>
          <div className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <a
              href="/signUp"
              className="ml-1 inline-block font-bold text-blue-400 hover:underline"
            >
              Sign Up
            </a>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
