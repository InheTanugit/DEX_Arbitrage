const { ethers } = require("hardhat");

async function main() {
  const arbAddress = "0x452303Df940ef8001e5A1485DAd85EDb0d9a3e20";

  const arb = await ethers.getContractAt("Arbitrage", arbAddress);

  const amount = ethers.parseUnits("10", 18); // big amount → fail

  try {
    const tx = await arb.executeArbitrage(amount);
    console.log("TX:", tx.hash);
    await tx.wait();
  } catch (err) {
    console.log("Arbitrage failed as expected");
  }
}

main();