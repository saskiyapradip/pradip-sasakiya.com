const PersonSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pradip Sasakiya",
    url: "https://pradip-sasakiyacom.vercel.app/",
    jobTitle: "Backend Developer",
    description:
      "Backend Developer specializing in Node.js and scalable backend applications.",
    knowsAbout: [
      "Node.js",
      "JavaScript",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "REST APIs",
      "Backend Development"
    ],
    sameAs: [
      "https://www.linkedin.com/in/pradip-sasakiya-70195a268/"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  );
};

export default PersonSchema;
