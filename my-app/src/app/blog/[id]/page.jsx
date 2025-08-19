export default function BlogPostPage({ params }) {
  
  const { id } = params;

  return (
    <main style={{ padding: 100 }}>
      <h1>Blog Post ID: {id}</h1>
    </main>
  );
}
