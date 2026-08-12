export function PageContent({ html }: { html: string }) {
  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}
