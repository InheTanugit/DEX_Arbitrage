import { useState } from "react";
import { ethers } from "ethers";

const DEX1_ADDRESS = "0x25c802857265ebF0d93BeC958343F9D00B646ff2";   //DEX1
const DEX2_ADDRESS = "0xc9636AD38c7ba5a57820d4e313E89375B4838854";  //DEX2
const TOKENA = "0x2608F89C590DE1c320c5fFa7Ea40D1a785487533";
const TOKENB = "0x7155D6a162f531A8F74135a4f47625221D3b3433";
const ARB_ADDRESS = "0xEfa48de1e440153Ed96A50C979172D6B1Aa52248";

const DEX_ABI = [
  "function addLiquidity(uint,uint)",
  "function removeLiquidity(uint)",
  "function swapAforB(uint)",
  "function swapBforA(uint)"
];

const ARB_ABI = [
  "function executeArbitrage(address,address,address,address,uint)"
];

const ERC20_ABI = [
  "function approve(address,uint)"
];

function App() {
  const [amountA, setAmountA] = useState("");
  const [amountB, setAmountB] = useState("");
  const [arbAmount, setArbAmount] = useState("");

  async function getSigner() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    return provider.getSigner();
  }

  async function approveTokens() {
  try {
    const signer = await getSigner();

    const tokenA = new ethers.Contract(TOKENA, ERC20_ABI, signer);
    const tokenB = new ethers.Contract(TOKENB, ERC20_ABI, signer);

    const amtA = ethers.utils.parseUnits(amountA, 18);
    const amtB = ethers.utils.parseUnits(amountB, 18);

    await (await tokenA.approve(DEX1_ADDRESS, amtA)).wait();
    await (await tokenB.approve(DEX1_ADDRESS, amtB)).wait();

    alert(" Tokens Approved!");
  } catch (err) {
    console.error(err);
    alert(" Error: " + (err.reason || err.message));
  }
}

  async function addLiquidity() {
  try {
    const signer = await getSigner();
    const dex = new ethers.Contract(DEX1_ADDRESS, DEX_ABI, signer);

    const amtA = ethers.utils.parseUnits(amountA, 18);
    const amtB = ethers.utils.parseUnits(amountB, 18);

    const tx = await dex.addLiquidity(amtA, amtB);
    console.log("TX:", tx.hash);

    await tx.wait();

    alert(" Liquidity Added!");
  } catch (err) {
    console.error(err);
    alert(" Error: " + (err.reason || err.message));
  }
}

  async function removeLiquidity() {
  try {
    const signer = await getSigner();
    const dex = new ethers.Contract(DEX1_ADDRESS, DEX_ABI, signer);

    const amt = ethers.utils.parseUnits(amountA, 18);

    const tx = await dex.removeLiquidity(amt);
    console.log("TX:", tx.hash);

    await tx.wait();

    alert(" Liquidity Removed!");
  } catch (err) {
    console.error(err);
    alert(" Error: " + (err.reason || err.message));
  }
}

  async function swapAtoB() {
    try {
      const signer = await getSigner();
      const dex = new ethers.Contract(DEX1_ADDRESS, DEX_ABI, signer);

      const amt = ethers.utils.parseUnits(amountA, 18);

      const tx = await dex.swapAforB(amt);
      console.log("TX:", tx.hash);

      await tx.wait();

      alert(" Swap A → B done!");
    } catch (err) {
      console.error(err);
      alert(" Error: " + (err.reason || err.message || "Transaction failed"));
      console.log("Full Error:", err);
    }
  }

  async function swapBtoA() {
    try {
      const signer = await getSigner();
      const dex = new ethers.Contract(DEX1_ADDRESS, DEX_ABI, signer);

      const amt = ethers.utils.parseUnits(amountA, 18);
      if (!amountA || amountA <= 0) {
      alert("Enter valid amount");
      return;
      }

      const tx = await dex.swapBforA(amt);
      console.log("TX:", tx.hash);

      await tx.wait();

      alert(" Swap B → A done!");
    } catch (err) {
      console.error(err);
      alert(" Error: " + (err.reason || err.message || "Transaction failed"));
      console.log("Full Error:", err);
    }
  }

  async function runArbitrage() {
  try {
    const signer = await getSigner();

    const arb = new ethers.Contract(ARB_ADDRESS, ARB_ABI, signer);

    const amt = ethers.utils.parseUnits(arbAmount, 18); 

    const tx = await arb.executeArbitrage(
      DEX1_ADDRESS,
      DEX2_ADDRESS,
      TOKENA,
      TOKENB,
      amt
    );

    console.log("TX:", tx.hash);

    await tx.wait();

    alert(" Arbitrage Success!");
  } catch (err) {
    console.error(err);
    alert(" Arbitrage Failed: " + (err.reason || err.message));
  }
}

  return (
    <div style={{ padding: "40px" }}>
      <h1> DEX UI (Sepolia)</h1>

      <input
        placeholder="Amount Token A"
        onChange={(e) => setAmountA(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Amount Token B"
        onChange={(e) => setAmountB(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Arbitrage Amount (e.g. 0.1)"
        onChange={(e) => setArbAmount(e.target.value)}
      />

      <br /><br />

      <button onClick={approveTokens}>Approve Tokens</button>
      <button onClick={addLiquidity}>Add Liquidity</button>
      <button onClick={removeLiquidity}>Remove Liquidity</button>

      <br /><br />

      <button onClick={swapAtoB}>Swap A → B</button>
      <button onClick={swapBtoA}>Swap B → A</button>
      <button onClick={runArbitrage}>Run Arbitrage</button>
    </div>
  );
}

export default App;