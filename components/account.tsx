"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User } from "@prisma/client";
import { HomeIcon, LogOut } from "lucide-react";
import RadixIconsCaretSort from "./icons/RadixIconsCaretSort";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useTransition } from "react";
import { toast } from "sonner";

interface AccountProps {
  currentUser: User | null;
}

export function Account({ currentUser }: AccountProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleLogOut = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    event.preventDefault();
    startTransition(() => {
      signOut({ redirect: false })
        .then(() => {
          toast.success("logged out");
          router.push("/");
        })
        .catch((error) => {
          toast.error("Error white logged out");
        });
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full justify-start">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center overflow-hidden">
              <div
                className={`mr-2 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white ${
                  (currentUser?.name || currentUser?.email || "U").charCodeAt(0) % 2 === 0
                    ? "bg-blue-600"
                    : "bg-green-600"
                }`}
              >
                {(currentUser?.name || currentUser?.email || "U").charAt(0).toUpperCase()}
              </div>
              <span className="truncate">{currentUser?.email}</span>
            </div>

            <RadixIconsCaretSort className="bg-background" />
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-[15dvw]">
        <DropdownMenuItem onClick={() => router.push("/")} disabled={isPending}>
          <HomeIcon className="mr-2 h-5 w-5" />
          Back To Home
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogOut} disabled={isPending}>
          <LogOut className="mr-2 h-5 w-5" />
          {isPending ? "Logged Out..." : "Log Out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
