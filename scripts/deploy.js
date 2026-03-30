async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with:", deployer.address);

  // Deploy TokenA
  const TokenA = await ethers.getContractFactory("TokenA");
  const tokenA = await TokenA.deploy();
  await tokenA.deployed();

  // Deploy TokenB
  const TokenB = await ethers.getContractFactory("TokenB");
  const tokenB = await TokenB.deploy();
  await tokenB.deployed();

  console.log("TokenA deployed:", tokenA.address);
  console.log("TokenB deployed:", tokenB.address);

  // Deploy DEX1
  const DEX = await ethers.getContractFactory("DEX");
  const dex1 = await DEX.deploy(tokenA.address, tokenB.address);
  await dex1.deployed();

  // Deploy DEX2
  const dex2 = await DEX.deploy(tokenA.address, tokenB.address);
  await dex2.deployed();

  console.log("DEX1 deployed:", dex1.address);
  console.log("DEX2 deployed:", dex2.address);

  // Deploy Arbitrage
  const Arbitrage = await ethers.getContractFactory("Arbitrage");
  const arbitrage = await Arbitrage.deploy();
  await arbitrage.deployed();

  console.log("Arbitrage deployed:", arbitrage.address);

 console.log("TokenA:", await tokenA.getAddress());
 console.log("TokenB:", await tokenB.getAddress());
 console.log("DEX1:", await dex1.getAddress());
 console.log("DEX2:", await dex2.getAddress());
 console.log("Arbitrage:", await arbitrage.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});