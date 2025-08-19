export default function ProfilePage({ params }) {
  const { username } = params;

  return (
    <main style={{ padding: 100 }}>
      <h1>Profile Page: {decodeURIComponent(username)}</h1>
    </main>
  );
}
