import { useState } from "react";
import { getContract } from "../utils/contract";

export default function VerifyCertificate() {
  const [certId, setCertId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const verify = async () => {
    if (!certId) return alert("Enter a certificate ID");
    try {
      setLoading(true);
      const contract = await getContract();
      const cert = await contract.getCertificate(certId);
      setResult(cert);
    } catch (err) {
      console.error(err);
      setResult(null);
      alert("Certificate not found or error: " + (err.reason || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-lg shadow-xl">
        <h2 className="text-3xl font-bold text-blue-400 mb-2">Verify Certificate</h2>
        <p className="text-gray-400 mb-6 text-sm">Enter a certificate ID to check its authenticity on-chain.</p>

        <label className="block text-sm text-gray-400 mb-1">Certificate ID</label>
        <input
          className="bg-gray-800 border border-gray-700 text-white p-3 w-full rounded-lg mb-6 focus:outline-none focus:border-blue-500"
          placeholder="Enter certificate ID (number)"
          onChange={(e) => setCertId(e.target.value)}
        />

        <button
          onClick={verify}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-900 text-white py-3 rounded-xl font-semibold transition"
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        {result && (
          <div className="mt-6 bg-gray-800 rounded-xl p-5 space-y-2 text-sm">
            <p className="text-green-400 font-bold text-base">✅ Certificate Found</p>
            <p><span className="text-gray-400">Student:</span> {result.student}</p>
            <p><span className="text-gray-400">Issuer:</span> {result.issuer}</p>
            <p><span className="text-gray-400">IPFS Hash:</span> {result.ipfsHash}</p>
            <p><span className="text-gray-400">Issued At:</span> {new Date(Number(result.timestamp) * 1000).toLocaleString()}</p>
            <p><span className="text-gray-400">Valid:</span> {result.isValid ? "✅ Yes" : "❌ Revoked"}</p>
          </div>
        )}
      </div>
    </div>
  );
}