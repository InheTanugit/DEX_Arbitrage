# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a Hardhat Ignition module that deploys that contract.

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat ignition deploy ./ignition/modules/Lock.js
```
# DEX Arbitrage Project

## Tech Stack

- Solidity (Smart Contracts)
- Hardhat (Development & Deployment)
- Ethers.js (Blockchain interaction)
- React + Vite (Frontend UI)
- Sepolia Testnet

---

## Frontend

```shell
cd dex-ui
npm install
npm run dev
```

- http://localhost:5173/

## Deployed Contracts

### TokenA
Address: 0x2608F89C590DE1c320c5fFa7Ea40D1a785487533  
https://sepolia.etherscan.io/address/0x2608F89C590DE1c320c5fFa7Ea40D1a785487533#code

### TokenB
Address: <0x7155D6a162f531A8F74135a4f47625221D3b3433>
https://sepolia.etherscan.io/address/0x7155D6a162f531A8F74135a4f47625221D3b3433#code

---

### DEX1
Address: 0x25c802857265ebF0d93BeC958343F9D00B646ff2  
https://sepolia.etherscan.io/address/0x25c802857265ebF0d93BeC958343F9D00B646ff2#code

### DEX2
Address: 0xc9636AD38c7ba5a57820d4e313E89375B4838854  
https://sepolia.etherscan.io/address/0xc9636AD38c7ba5a57820d4e313E89375B4838854#code

---

### Arbitrage Contract
Address: 0x452303Df940ef8001e5A1485DAd85EDb0d9a3e20  

---

## 🔗 Transaction Hashes

### Add Liquidity
TX: <0x7a13454441e5e2211075302d28dd5b9a3d439d0d3fb3b4c97ed6bf9fc932f976>
https://sepolia.etherscan.io/tx/0x7a13454441e5e2211075302d28dd5b9a3d439d0d3fb3b4c97ed6bf9fc932f976

### Remove Liquidity
TX: <0x449a509772b297916dd0ccf713d49b3d55dd8612139fb583676386a3dfb191d7>
https://sepolia.etherscan.io/tx/0x449a509772b297916dd0ccf713d49b3d55dd8612139fb583676386a3dfb191d7

### Swap A → B
TX: <0x837ca2612d2ce58dd22e29f16e57a959d3a0c77d51636af7cc0da6c8e9d0609a>
https://sepolia.etherscan.io/tx/0x837ca2612d2ce58dd22e29f16e57a959d3a0c77d51636af7cc0da6c8e9d0609a

### Swap B → A
TX: <0xabb987f8f83ffdcb9c7bb0439d15962b4142211d8182259d5816290eed9428a6>
https://sepolia.etherscan.io/tx/0xabb987f8f83ffdcb9c7bb0439d15962b4142211d8182259d5816290eed9428a6

### Arbitrage Success
TX: <TX>

### Arbitrage Failed
TX: <TX>

---

## 🧪 How to Use

### 1. Get Tokens
- Use `mint()` on TokenA and TokenB

### 2. Approve Tokens
Approve both tokens for DEX contracts

### 3. Add Liquidity
Use `addLiquidity(amountA, amountB)`

### 4. Swap Tokens
- swapAforB()
- swapBforA()

### 5. Arbitrage
Run script:

npx hardhat run scripts/arbitrageSuccess.js --network sepolia


---

## Features

- ERC20 tokens
- Liquidity pool
- LP token mint/burn
- Swap functionality
- Arbitrage execution

---

## Known Issue

- Arbitrage may fail with:

- " execution reverted "

- Reason:
- Insufficient price difference between DEX1 and DEX2
- High slippage due to low liquidity
- Trade size too large relative to reserves
- Contract safety checks reverting unprofitable trades

## Demo video

https://drive.google.com/file/d/1RtOGtfqFzafRDU0s1etxKGPTy270v_Cf/view?usp=sharing


