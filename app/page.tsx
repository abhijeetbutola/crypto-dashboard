export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <header className="w-full p-4 border border-amber-900 mb-4">
        <h1 className="border border-amber-800 w-full">Crypto Dashboard</h1>
      </header>
      <main className="container flex-1 flex items-center justify-center p-4 border border-amber-600">
        Main Section
      </main>
      <footer className="w-full p-4 border border-b-blue-800 mt-4">
        <p className="border border-blue-600 w-full">
          © 2024 Crypto Dashboard
        </p>
      </footer>
    </div>
  );
}
