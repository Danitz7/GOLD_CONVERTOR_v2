"use client";
import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
export default function SignIn() {
  const [emailvalue, setemailvalue] = useState<string>("");
  const [passwordvalue, setpasswordvalue] = useState<string>("");
  async function onclickhandler() {
    await authClient.signIn.email(
      {
        email: emailvalue,
        password: passwordvalue,
      },
      {
        onSuccess: () => {
          toast.success("succsessfully loged in");
        },
        onError(ctx) {
          toast.dismiss(); // اول پیام لودینگ را می‌بندیم

          // ۲. استخراج پیام خطا از سرور
          const errorMessage = ctx.error.message;

          // روش الف: نمایش مستقیم خطای سرور به کاربر
          toast.error(errorMessage);
        },
      },
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-white/10 dark:bg-black/40 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-2xl shadow-dark-gold/20 flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-4xl font-heading font-bold text-bright-gold drop-shadow-md">
          Welcome Back
        </h2>
        <p className="text-sm mt-2 text-foreground/80 font-sans">
          Log in to your account
        </p>
      </div>

      <div className="flex flex-col gap-4 mt-2">
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-bold text-dark-gold ml-1 font-sans">
            Email Address
          </label>
          <Input
            value={emailvalue}
            onChange={(e) => setemailvalue(e.target.value)}
            type="email"
            placeholder="john@example.com"
            className="h-12 font-sans placeholder:text-foreground/40 border-bright-gold/50 focus-visible:border-bright-gold focus-visible:ring-bright-gold border-2 shadow-sm bg-background/60 text-foreground text-lg transition-all"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center ml-1">
            <label className="text-sm font-bold text-dark-gold font-sans">
              Password
            </label>
            <span className="text-xs text-bright-gold hover:text-dark-gold cursor-pointer transition-colors font-sans hover:underline underline-offset-2">
              Forgot password?
            </span>
          </div>
          <Input
            value={passwordvalue}
            onChange={(e) => setpasswordvalue(e.target.value)}
            type="password"
            placeholder="••••••••"
            className="h-12 font-sans placeholder:text-foreground/40 border-bright-gold/50 focus-visible:border-bright-gold focus-visible:ring-bright-gold border-2 shadow-sm bg-background/60 text-foreground text-lg transition-all"
          />
        </div>
      </div>

      <Button
        onClick={onclickhandler}
        className="w-full h-14 mt-4 bg-bright-gold hover:bg-bright-gold/80 text-black font-bold text-2xl tracking-wider shadow-lg shadow-dark-gold/50 border-2 border-dark-gold transition-all active:scale-[0.98] font-sans"
      >
        LOG IN
      </Button>

      <div className="text-center mt-2">
        <p className="text-sm text-foreground/80 font-sans">
          Don't have an account?
          <Link href={"/signup"}>
            <span className="text-bright-gold hover:text-dark-gold font-bold transition-colors cursor-pointer underline underline-offset-2">
              Sign up
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}
