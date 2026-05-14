"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useReducer } from "react";
import CategoriesMenu from "./categories-menu";
import DashboardsMenu from "./dashboards-menu";
import { ThemeSwitcher } from "./theme-switcher";
import { Button } from "./ui/button";
import { AlignLeft } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePathname } from "next/navigation";
import { LucideLockKeyhole } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";

const DashboardNavigation = () => {
  const [isOpen, toggleIsOpen] = useReducer((state) => !state, false);
  const pathname = usePathname();
  const isActive = pathname === "/dashboard";

  return (
    <nav className="border-b px-5 py-1.5 shadow-sm md:hidden">
      <div className="flex items-center justify-between">
        <Sheet open={isOpen} onOpenChange={toggleIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <AlignLeft className="h-5 w-5" />
            </Button>
          </SheetTrigger>

          <SheetContent side="left" className="overflow-y-auto">
            <aside className="space-y-3.5 mt-2">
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
                      <CategoriesMenu variant="MOBILE" toggleIsOpen={toggleIsOpen} />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div className="pt-2">
                <DashboardsMenu variant="MOBILE" toggleIsOpen={toggleIsOpen} />
              </div>
            </aside>
          </SheetContent>
        </Sheet>

        <ThemeSwitcher />
      </div>
    </nav>
  );
};

export default DashboardNavigation;
