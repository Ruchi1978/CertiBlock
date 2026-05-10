import hre from "hardhat";

async function main() {
  const CertiBlock = await hre.ethers.getContractFactory("CertiBlock");

  const certiBlock = await CertiBlock.deploy();

  await certiBlock.deployed();

  console.log("Contract deployed to:", certiBlock.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});