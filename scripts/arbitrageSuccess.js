const { ethers } = require("hardhat");

async function main() {
  const arbAddress = "0x452303Df940ef8001e5A1485DAd85EDb0d9a3e20";

  const arb = await ethers.getContractAt("Arbitrage", arbAddress);

  const dex1 = "0x25c802857265ebF0d93BeC958343F9D00B646ff2";
  const dex2 = "0xc9636AD38c7ba5a57820d4e313E89375B4838854";
  const tokenA = "0x2608F89C590DE1c320c5fFa7Ea40D1a785487533";
  const tokenB = "0x7155D6a162f531A8F74135a4f47625221D3b3433";

  const amount = ethers.utils.parseUnits("1", 18);

  const tx = await arb.executeArbitrage(
    dex1,
    dex2,
    tokenA,
    tokenB,
    amount
  );

  console.log("Arbitrage TX:", tx.hash);

  await tx.wait();
  console.log("Arbitrage success");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});