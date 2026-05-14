import React from "react";
import Header from "@/components/header";
import GeneratePassword from "@/components/generate-password";

function PasswordGeneratorPage() {
  return (
    <>
      <Header
        title="Password Generator"
        description="Generate password easily"
        className="mt-5 mb-10"
      />

      <div className="mx-auto max-w-lg">
        <GeneratePassword />
      </div>
    </>
  );
}

export default PasswordGeneratorPage;
