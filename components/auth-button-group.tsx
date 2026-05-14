"use client";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button, buttonVariants } from "./ui/button";
import { User } from "@prisma/client";
import { signOut } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

interface AuthButtonGroupProps {
  currentUser: User | null;
}

const AuthButtonGroup = ({ currentUser }: AuthButtonGroupProps) => {
  const router = useRouter();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async () => {
      await signOut({ redirect: false });
      router.refresh();
    },
  });

  const handleLogOut = async () => {
    await mutateAsync()
      .then((callback) => {
        toast.success("Logged Out");
      })
      .catch((error) => {
        toast.error("Log out Failed");
      });
  };

  return (
    <div className="hidden lg:block">
      <NavigationMenu>
        <NavigationMenuList>
          {currentUser ? (
            <>
              <NavigationMenuItem>
                <Link href="/dashboard" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={navigationMenuTriggerStyle({
                      className: "bg-transparent",
                    })}
                  >
                    Dashboard
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="ml-2 flex items-center outline-none" disabled={isPending}>
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium text-white transition-opacity hover:opacity-80 ${
                          (currentUser?.name || currentUser?.email || "U").charCodeAt(0) % 2 === 0
                            ? "bg-blue-600"
                            : "bg-green-600"
                        }`}
                      >
                        {(currentUser?.name || currentUser?.email || "U").charAt(0).toUpperCase()}
                      </div>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="mt-1 w-40">
                    <DropdownMenuItem
                      onClick={handleLogOut}
                      disabled={isPending}
                      className="cursor-pointer text-rose-500 focus:text-rose-500"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      {isPending ? "Logging out..." : "Log out"}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </NavigationMenuItem>
            </>
          ) : (
            <>
              <div className="flex flex-row gap-7">
                <NavigationMenuItem>
                  <Link href="/sign-in" legacyBehavior passHref>
                    <NavigationMenuLink
                      className={navigationMenuTriggerStyle({
                        className: "bg-transparent",
                      })}
                    >
                      Log in
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/sign-up" legacyBehavior passHref>
                    <NavigationMenuLink
                      className={cn(
                        buttonVariants({
                          variant: "default",
                        }),
                      )}
                    >
                      Create Account
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </div>
            </>
          )}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};

export default AuthButtonGroup;
