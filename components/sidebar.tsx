"use client";

import { User } from "@prisma/client";
import { Account } from "./account";
import CategoriesMenu from "./categories-menu";
import DashboardsMenu from "./dashboards-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import Brand from "./brand";
import { usePathname } from "next/navigation";
import { LucideLockKeyhole } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";

interface SidebarProps {
  currentUser: User | null;
}

const Sidebar = ({ currentUser }: SidebarProps) => {
  const pathname = usePathname();
  const isActive = pathname === "/dashboard";

  return (
    <ScrollArea>
      <aside className="flex max-h-screen px-4 py-3">
        <div className="w-full space-y-5">
          <div className="hidden md:flex justify-center mb-2">
            <Link href="/">
              <Brand />
            </Link>
          </div>
          <Account currentUser={currentUser} />
          <Accordion type="single" collapsible defaultValue="passwords">
            <AccordionItem value="passwords" className="border-b-0">
              <AccordionTrigger
                className={cn(
                  buttonVariants({
                    variant: isActive ? "default" : "ghost",
                    className: "w-full justify-between hover:no-underline py-2",
                  })
                )}
              >
                <div className="flex items-center">
                  <LucideLockKeyhole className="mr-2 h-4 w-4 flex-none" />
                  Your Passwords
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <div className="mt-2 space-y-2.5 pl-4">
                  <h2 className="mb-2 text-sm text-muted-foreground">Categories:</h2>
                  <CategoriesMenu variant="DESKTOP" />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="pt-2">
            <DashboardsMenu variant="DESKTOP" />
          </div>
        </div>
      </aside>
    </ScrollArea>
  );
};

export default Sidebar;
