import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = [
    { name: "Web Logins", slug: "web-logins" },
    { name: "Credit Cards", slug: "credit-cards" },
    { name: "Identity Documents", slug: "identity-documents" },
    { name: "Notes", slug: "notes" },
    { name: "Social Media Accounts", slug: "social-media-accounts" },
    { name: "Email Accounts", slug: "email-accounts" },
    { name: "WiFi Passwords", slug: "wifi-passwords" },
    { name: "Bank Accounts", slug: "bank-accounts" },
    { name: "Others", slug: "others" },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
