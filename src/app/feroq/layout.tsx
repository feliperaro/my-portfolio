import type { Metadata } from "next";

// A separate layout purely so /feroq gets its own metadata: page.tsx is a client
// component (it reads the language provider) and client components cannot export
// metadata themselves.
export const metadata: Metadata = {
  // Absolute, so the root layout's "%s — Felipe Ramos Roque" template does not
  // append a second dash-clause to a title that already names the business.
  title: { absolute: "FEROQ — AI & Automation Consultancy" },
  description:
    "FEROQ builds AI agents, intelligent process automation and custom software for businesses, delivered end to end, from discovery to production support.",
  alternates: { canonical: "/feroq" },
  openGraph: {
    title: "FEROQ — AI & Automation Consultancy",
    description:
      "AI agents, intelligent process automation and custom software, built to run in production and owned end to end.",
    url: "https://feliperamosroque.vercel.app/feroq",
    type: "website",
  },
};

export default function FeroqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
