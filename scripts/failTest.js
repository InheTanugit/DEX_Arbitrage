const { ethers } = require("hardhat");

async function main() {
  const [user] = await ethers.getSigners();

  const TokenA = await ethers.getContractFactory("TokenA");
  const TokenB = await ethers.getContractFactory("TokenB");
  const DEX = await ethers.getContractFactory("DEX");
  const Arbitrage = await ethers.getContractFactory("Arbitrage");

  // Deploy fresh contracts
  const tokenA = await TokenA.deploy();
  await tokenA.deployed();

  const tokenB = await TokenB.deploy();
  await tokenB.deployed();

  const dex1 = await DEX.deploy(tokenA.address, tokenB.address);
  await dex1.deployed();

  const dex2 = await DEX.deploy(tokenA.address, tokenB.address);
  await dex2.deployed();

  const arb = await Arbitrage.deploy();
  await arb.deployed();

  // Mint tokens
  await tokenA.mint(user.address, ethers.utils.parseUnits("3000", 18));
  await tokenB.mint(user.address, ethers.utils.parseUnits("6000", 18));

  // Approve DEXes
  await tokenA.approve(dex1.address, ethers.utils.parseUnits("1000", 18));
  await tokenB.approve(dex1.address, ethers.utils.parseUnits("2000", 18));

  await tokenA.approve(dex2.address, ethers.utils.parseUnits("1000", 18));
  await tokenB.approve(dex2.address, ethers.utils.parseUnits("2000", 18));

  // SAME liquidity on both => same price
  await dex1.addLiquidity(
    ethers.utils.parseUnits("1000", 18),
    ethers.utils.parseUnits("2000", 18)
  );

  await dex2.addLiquidity(
    ethers.utils.parseUnits("1000", 18),
    ethers.utils.parseUnits("2000", 18)
  );

  // Fund arbitrage contract
  await tokenA.transfer(
    arb.address,
    ethers.utils.parseUnits("10", 18)
  );

  try {
    await arb.executeArbitrage(
      dex1.address,
      dex2.address,
      tokenA.address,
      tokenB.address,
      ethers.utils.parseUnits("10", 18)
    );

    console.log(" ERROR: arbitrage unexpectedly succeeded");
  } catch (error) {
    console.log(" Failed arbitrage test passed");
    console.log("Revert reason:", error.reason || error.message);
  }
}

main().catch(console.error);