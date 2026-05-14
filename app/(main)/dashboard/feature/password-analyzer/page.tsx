import React from "react";
import Header from "@/components/header";
import AnalyzePassword from "@/components/analyze-password";
import { Separator } from "@/components/ui/separator";

function PasswordAnalyzerPage() {
  return (
    <>
      <Header
        title="Password Strength Analyzer"
        description="Analyze your password strength"
        className="mt-5"
      />
      <Separator className="my-5" />

      <div className="mx-auto max-w-lg">
        <AnalyzePassword />
      </div>
    </>
  );
}

export default PasswordAnalyzerPage;
