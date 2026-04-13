"use client";
import { Coins, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { data: session, error } = authClient.useSession();
  const router = useRouter();
  async function logout() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("the sign out its susesfull");
          router.push("signin");
        },
        onError: () => {
          toast.error("something went wrong");
        },
      },
    });
  }
  return (
    <nav className="w-full h-[10dvh] bg-linear-to-b from-black/90 to-black/70 backdrop-blur-md border-b-2 border-dark-gold/30 flex items-center justify-between px-4 sticky top-0 z-50 shadow-lg shadow-bright-gold/10">
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-linear-to-tr from-dark-gold to-bright-gold rounded-full shadow-md shadow-bright-gold/20">
          <Coins className="text-black w-6 h-6" />
        </div>
        <span className="font-extrabold text-xl font-heading bg-linear-to-r from-bright-gold to-dark-gold bg-clip-text text-transparent tracking-widest pl-1">
          GOLD<span className="text-pure-white/90">CALC</span>
        </span>
      </div>

      <div className="proiflecon h-full w-3/7 mr-0 flex items-center justify-center">
        {/* دراپ‌دان منو اینجا دور پروفایل قرار می‌گیرد */}
        {session?.user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="prolfile h-2/3 w-full border rounded-lg items-center flex justify-around cursor-pointer hover:bg-white/5 transition-colors outline-none">
                <span className="text-white text-md">welcome</span>
                <span className="text-rose-600">{session?.user.name}</span>
              </button>
            </DropdownMenuTrigger>

            {/* محتوای منو که بعد از کلیک باز می‌شود */}
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuLabel>حساب کاربری من</DropdownMenuLabel>
              <DropdownMenuSeparator />{" "}
              <DropdownMenuItem>داشبورد طلا</DropdownMenuItem>
              <DropdownMenuItem>تنظیمات</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={logout}
                className="text-red-500 focus:text-red-500 focus:bg-red-50"
              >
                <LogOut />
                SignOut
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <></>
        )}
      </div>
    </nav>
  );
}
