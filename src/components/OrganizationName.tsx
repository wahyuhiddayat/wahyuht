/** Shows an organization's name, linked to its website when it has one. */
export default function OrganizationName({ name, url }: { name: string; url?: string }) {
  if (!url) return name;

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-link">
      {name}
    </a>
  );
}
