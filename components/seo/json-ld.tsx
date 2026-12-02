import { company } from "@/data/company";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: company.name,
        email: company.email,
        description: company.description,
      },
      {
        "@type": "WebSite",
        name: company.name,
        description: company.description,
        publisher: { "@type": "Organization", name: company.name },
        potentialAction: {
          "@type": "SearchAction",
          target: "/shop?search={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
