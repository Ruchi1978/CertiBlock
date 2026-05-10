import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-extrabold text-blue-400 mb-4">CertiBlock</h1>
        <p className="text-gray-400 text-lg mb-10">
          Issue and verify academic certificates on the blockchain. Tamper-proof, instant, and decentralized.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            to="/issue"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Issue Certificate
          </Link>
          <Link
            to="/verify"
            className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Verify Certificate
          </Link>
          <Link
            to="/my-certificates"
            className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            My Certificates
          </Link>
        </div>
      </div>
    </div>
  );
}