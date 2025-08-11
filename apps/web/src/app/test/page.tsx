export default function TestPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-4">ClipForge Test Page</h1>
      <p className="text-lg">If you can see this, the Next.js server is working!</p>
      <div className="mt-8 p-4 border border-gray-700 rounded-lg">
        <h2 className="text-2xl font-semibold mb-2">Debug Info:</h2>
        <ul className="space-y-1">
          <li>• Next.js: Running</li>
          <li>• Tailwind: Working</li>
          <li>• App Router: Active</li>
        </ul>
      </div>
    </div>
  )
}