async function main() {

  const [user] = await ethers.getSigners();

  const tokenA = await ethers.getContractFactory("TokenA");
  const tokenB = await ethers.getContractFactory("TokenB");
  const DEX = await ethers.getContractFactory("DEX");
  const Arbitrage = await ethers.getContractFactory("Arbitrage");

  // Attach deployed contracts (your addresses)
  const tokenAContract = tokenA.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");
  const tokenBContract = tokenB.attach("0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512");
  const dex1 = DEX.attach("0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0");
  const dex2 = DEX.attach("0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9");
  const arb = Arbitrage.attach("0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9");

  // ---------------------------
  // 1. Mint Tokens
  // ---------------------------
  await tokenAContract.mint(user.address, ethers.utils.parseUnits("3000", 18));
  await tokenBContract.mint(user.address, ethers.utils.parseUnits("5000", 18));
  // ---------------------------
  // 2. Approve Tokens
  // ---------------------------

  // DEX1 approvals
  await tokenAContract.approve(
    dex1.address,
    ethers.utils.parseUnits("1000", 18)
  );
  await tokenBContract.approve(
    dex1.address,
    ethers.utils.parseUnits("2000", 18)
  );

  // DEX2 approvals
  await tokenAContract.approve(
    dex2.address,
    ethers.utils.parseUnits("1000", 18)
  );
  await tokenBContract.approve(
    dex2.address,
    ethers.utils.parseUnits("3000", 18)
  );

  // ---------------------------
  // 3. Add Liquidity
  // ---------------------------

  // DEX1 (price 2.0 B/A)
  await dex1.addLiquidity(
    ethers.utils.parseUnits("1000", 18),
    ethers.utils.parseUnits("2000", 18)
  );

  // DEX2 (price 2.1 B/A)
  await dex2.addLiquidity(
  ethers.utils.parseUnits("1000", 18),
  ethers.utils.parseUnits("3000", 18)
  );

  // ---------------------------
  // 4. Fund Arbitrage Contract
  // ---------------------------

  await tokenAContract.transfer(
    arb.address,
    ethers.utils.parseUnits("10", 18)
  );

  // ---------------------------
  // 5. Execute Arbitrage
  // ---------------------------

  await arb.executeArbitrage(
    dex1.address,
    dex2.address,
    tokenAContract.address,
    tokenBContract.address,
    ethers.utils.parseUnits("10", 18)
  );

  console.log("✅ Arbitrage executed successfully");
}

main().catch(console.error);