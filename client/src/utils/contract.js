import { ethers } from "ethers";
import CertiBlockFile from "../abi/CertiBlock.json";

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export async function getContract() {
  if (!window.ethereum) {
    alert("MetaMask not found. Please install it.");
    return;
  }
  await window.ethereum.request({ method: "eth_requestAccounts" });
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CertiBlockFile.abi, signer);
  return contract;
}