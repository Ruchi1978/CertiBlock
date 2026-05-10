

```markdown
# 🎓 CertiBlock — Blockchain Certificate Verification System

A decentralized application (DApp) built on Ethereum that allows institutions to issue tamper-proof academic certificates and enables anyone to verify their authenticity on-chain.

---

## 🚀 Features

- **Issue Certificates** — Authorized institutions can issue certificates stored on blockchain
- **Verify Certificates** — Anyone can verify a certificate's authenticity using its ID
- **My Certificates** — Students can view all certificates issued to their wallet
- **MetaMask Integration** — Secure wallet connection for all transactions
- **Tamper-proof** — All certificates are stored on-chain and cannot be altered

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Tailwind CSS |
| Blockchain | Solidity, Ethereum |
| Development Network | Hardhat (local) |
| Wallet | MetaMask |
| Library | Ethers.js v6 |

---

## 📁 Project Structure

```
CertiBlock/
├── client/                  
│   ├── src/
│   │   ├── abi/             
│   │   ├── components/      
│   │   ├── pages/           
│   │   └── utils/           
│   └── package.json
├── smart-contracts/         
│   ├── contracts/           
│   ├── scripts/             
│   └── hardhat.config.js
└── README.md
```

---

## ⚙️ Setup & Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/CertiBlock.git
cd CertiBlock
```

### 2. Install smart contract dependencies
```bash
cd smart-contracts
npm install
```

### 3. Start local blockchain
```bash
npx hardhat node
```

### 4. Deploy contract (new terminal)
```bash
npx hardhat run scripts/deploy.js --network localhost
```
Copy the deployed contract address and update it in:
```
client/src/utils/contract.js → CONTRACT_ADDRESS
```

### 5. Copy ABI to frontend
Copy:
```
smart-contracts/artifacts/contracts/CertiBlock.sol/CertiBlock.json
```
To:
```
client/src/abi/CertiBlock.json
```

### 6. Install frontend dependencies
```bash
cd ../client
npm install
```

### 7. Start frontend
```bash
npm start
```

---

## 🦊 MetaMask Setup

1. Install [MetaMask](https://metamask.io/)
2. Add custom network:
   - Network Name: `Hardhat Local`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency: `ETH`
3. Import a test account using private keys from `npx hardhat node` output

---

## 📝 How to Use

### Issue a Certificate
1. Connect MetaMask (must be issuer/institution wallet)
2. Go to **Issue Certificate**
3. Enter student wallet address and IPFS hash
4. Confirm transaction in MetaMask

### Verify a Certificate
1. Go to **Verify Certificate**
2. Enter certificate ID (starts from 0)
3. View full certificate details

### View My Certificates
1. Connect MetaMask with student wallet
2. Go to **My Certificates**
3. Click **Load My Certificates**

---

## 👨‍💻 Developed By

Ratnamala Sasane  — Abhinav Education Society's Institute of Management and Research , Pune — 2026
```
