const Exercise1 = artifacts.require("Exercise1");
const Exercise2 = artifacts.require("Exercise2");
const GestionChaines = artifacts.require("GestionChaines");
const Exercise4 = artifacts.require("Exercise4");
const Exercise5 = artifacts.require("Exercise5");
const Exercise6 = artifacts.require("Exercise6");
const Rectangle = artifacts.require("Rectangle");
const Exercise8Payment = artifacts.require("Exercise8Payment");

module.exports = async function deployContracts(deployer, network, accounts) {
  await deployer.deploy(Exercise1, 10, 25);
  await deployer.deploy(Exercise2);
  await deployer.deploy(GestionChaines, "Bonjour Solidity");
  await deployer.deploy(Exercise4);
  await deployer.deploy(Exercise5);
  await deployer.deploy(Exercise6, [1, 2, 3, 4, 5]);
  await deployer.deploy(Rectangle, 0, 0, 12, 6);
  await deployer.deploy(Exercise8Payment, accounts[0]);
};
