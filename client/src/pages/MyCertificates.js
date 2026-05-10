import { useState } from "react";
import { getContract } from "../utils/contract";

export default function MyCertificates() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMyCerts = async () => {
    try {
      setLoading(true);
      const contract = await getContract();
      const provider = contract.runner.provider;
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const myCerts = await contract.getCertificatesByStudent(address);
      setCerts(myCerts);
    } catch (err) {
      console.error(err);
      alert("Error fetching certificates: " + (err.reason || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-400 mb-2">My Certificates</h2>
        <p className="text-gray-400 mb-6 text-sm">View all certificates issued to your wallet.</p>

        <button
          onClick={fetchMyCerts}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-900 text-white px-6 py-3 rounded-xl font-semibold transition mb-8"
        >
          {loading ? "Loading..." : "Load My Certificates"}
        </button>

        {certs.length === 0 && !loading && (
          <p className="text-gray-500">No certificates found for your wallet.</p>
        )}

        <div className="space-y-4">
          {certs.map((cert, i) => (
            <div key={i} className="bg-gray-900 rounded-xl p-5 shadow-md space-y-1 text-sm">
              <p className="text-blue-300 font-bold text-base">Certificate #{i + 1}</p>
              <p><span className="text-gray-400">Issuer:</span> {cert.issuer}</p>
              <p><span className="text-gray-400">IPFS Hash:</span> {cert.ipfsHash}</p>
              <p><span className="text-gray-400">Issued At:</span> {new Date(Number(cert.timestamp) * 1000).toLocaleString()}</p>
              <p><span className="text-gray-400">Valid:</span> {cert.isValid ? "✅ Yes" : "❌ Revoked"}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}