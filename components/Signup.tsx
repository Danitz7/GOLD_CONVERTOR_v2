"use client";
import { useRouter } from "next/navigation";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import Link from "next/link";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function Signup() {
  const [namevalue, setnamevalue] = useState<string>("");
  const [passwordvalue, setpasswordvalue] = useState<string>("");
  const [emailvalue, setemailvalue] = useState<string>("");
  const router = useRouter();

  async function buttonOnclickHandler() {
    try {
      if (!namevalue || !passwordvalue || !emailvalue) {
        alert("fill the form");
        return; // این خط باعث می‌شود اگر فرم ناقص بود، ادامه کد اجرا نشود
      }
      const {} = await authClient.signUp.email(
        {
          email: emailvalue,
          name: namevalue,
          password: passwordvalue,
        },
        {
          onRequest: () => {
            console.log("request sendeit");
          },
          onSuccess: () => {
            console.log("singup succesful");
            router.push("/");
            toast.success("succsesful sign in");
          },
        },
      );
    } catch (error) {
      throw error;
    }
  }
  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-white/10 dark:bg-black/40 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-2xl shadow-dark-gold/20 flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-4xl font-heading font-bold text-bright-gold drop-shadow-md">
          Join Us
        </h2>
        <p className="text-sm mt-2 text-foreground/80 font-sans">
          Create an account to start converting
        </p>
      </div>

      <div className="flex flex-col gap-4 mt-2">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-bold text-dark-gold ml-1 font-sans">
            Full Name
          </label>
          <Input
            onChange={(e) => setnamevalue(e.target.value)}
            value={namevalue}
            type="text"
            placeholder="John Doek"
            className="h-12 font-sans placeholder:text-foreground/40 border-bright-gold/50 focus-visible:border-bright-gold focus-visible:ring-bright-gold border-2 shadow-sm bg-background/60 text-foreground text-lg transition-all"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-bold text-dark-gold ml-1 font-sans">
            Email Address
          </label>
          <Input
            onChange={(e) => setemailvalue(e.target.value)}
            value={emailvalue}
            type="email"
            placeholder="john@example.com"
            className="h-12 font-sans placeholder:text-foreground/40 border-bright-gold/50 focus-visible:border-bright-gold focus-visible:ring-bright-gold border-2 shadow-sm bg-background/60 text-foreground text-lg transition-all"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-bold text-dark-gold ml-1 font-sans">
            Password
          </label>
          <Input
            onChange={(e) => setpasswordvalue(e.target.value)}
            value={passwordvalue}
            type="password"
            placeholder="••••••••"
            className="h-12 font-sans placeholder:text-foreground/40 border-bright-gold/50 focus-visible:border-bright-gold focus-visible:ring-bright-gold border-2 shadow-sm bg-background/60 text-foreground text-lg transition-all"
          />
        </div>
      </div>

      <Button
        onClick={buttonOnclickHandler}
        className="w-full h-14 mt-4 bg-bright-gold hover:bg-bright-gold/80 text-black font-bold text-2xl tracking-wider shadow-lg shadow-dark-gold/50 border-2 border-dark-gold transition-all active:scale-[0.98] font-sans"
      >
        SIGN UP
      </Button>

      <div className="text-center mt-2">
        <p className="text-sm text-foreground/80 font-sans">
          Already have an account?{" "}
          <Link
            href={"/signin"}
            className="text-bright-gold hover:text-dark-gold font-bold transition-colors cursor-pointer underline underline-offset-2"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
