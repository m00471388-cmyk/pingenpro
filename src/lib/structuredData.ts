// JSON-LD structured data helpers for SEO

export const buildOrganization = (name: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name,
  url,
  logo: `${url}/favicon.svg`,
});

export const buildWebApplication = (opts: {
  name: string;
  description: string;
  url: string;
  price?: string;
  category?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: opts.name,
  description: opts.description,
  url: opts.url,
  applicationCategory: opts.category || "DesignApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: opts.price || "0",
    priceCurrency: "USD",
  },
});

export const buildFAQPage = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export const buildArticle = (opts: {
  headline: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  description?: string;
  url: string;
  publisherName: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: opts.headline,
  author: { "@type": "Person", name: opts.author },
  datePublished: opts.datePublished,
  dateModified: opts.dateModified || opts.datePublished,
  image: opts.image,
  description: opts.description,
  url: opts.url,
  publisher: {
    "@type": "Organization",
    name: opts.publisherName,
  },
});

export const buildBreadcrumbList = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
});

export const buildCollectionPage = (opts: {
  name: string;
  description: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: opts.name,
  description: opts.description,
  url: opts.url,
});
