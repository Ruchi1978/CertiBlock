import { useState } from "react";
import { getContract } from "../utils/contract";

export default function IssueCertificate() {
  const [student, setStudent] = useState("");
  const [ipfsHash, setIpfsHash] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const issue = async () => {
    if (!student || !ipfsHash) return alert("Fill in all fields");
    try {
      setLoading(true);
      const contract = await getContract();
      const tx = await contract.issueCertificate(student, ipfsHash);
      await tx.wait();
      setSuccess(true);
    } catch (err) {
      console.error(err);
      alert("Error: " + (err.reason || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-lg shadow-xl">
        <h2 className="text-3xl font-bold text-blue-400 mb-2">Issue Certificate</h2>
        <p className="text-gray-400 mb-6 text-sm">Only authorized institutions can issue certificates.</p>

        {success && (
          <div className="bg-green-800 text-green-200 px-4 py-3 rounded-lg mb-4">
            ✅ Certificate issued successfully!
          </div>
        )}

        <label className="block text-sm text-gray-400 mb-1">Student Wallet Address</label>
        <input
          className="bg-gray-800 border border-gray-700 text-white p-3 w-full rounded-lg mb-4 focus:outline-none focus:border-blue-500"
          placeholder="0x..."
          onChange={(e) => setStudent(e.target.value)}
        />

        <label className="block text-sm text-gray-400 mb-1">IPFS Hash (Certificate File)</label>
        <input
          className="bg-gray-800 border border-gray-700 text-white p-3 w-full rounded-lg mb-6 focus:outline-none focus:border-blue-500"
          placeholder="Qm..."
          onChange={(e) => setIpfsHash(e.target.value)}
        />

        <button
          onClick={issue}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-900 text-white py-3 rounded-xl font-semibold transition"
        >
          {loading ? "Issuing..." : "Issue Certificate"}
        </button>
      </div>
    </div>
  );
}