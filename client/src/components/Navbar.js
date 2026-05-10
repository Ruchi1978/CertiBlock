import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [account, setAccount] = useState(null);

  const connect = async () => {
    if (!window.ethereum) return alert("Install MetaMask first");
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    setAccount(accounts[0]);
  };

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex items-center justify-between shadow-lg">
      <div className="text-2xl font-extrabold tracking-tight text-blue-400">
        🎓 CertiBlock
      </div>
      <div className="flex gap-6 text-sm font-medium">
        <Link to="/" className="hover:text-blue-400 transition">Home</Link>
        <Link to="/issue" className="hover:text-blue-400 transition">Issue</Link>
        <Link to="/verify" className="hover:text-blue-400 transition">Verify</Link>
        <Link to="/my-certificates" className="hover:text-blue-400 transition">My Certs</Link>
      </div>
      <button
        onClick={connect}
        className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-xl transition"
      >
        {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : "Connect Wallet"}
      </button>
    </nav>
  );
}