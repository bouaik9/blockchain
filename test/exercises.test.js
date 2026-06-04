const Exercise1 = artifacts.require("Exercise1");
const Exercise2 = artifacts.require("Exercise2");
const GestionChaines = artifacts.require("GestionChaines");
const Exercise4 = artifacts.require("Exercise4");
const Exercise5 = artifacts.require("Exercise5");
const Exercise6 = artifacts.require("Exercise6");
const Rectangle = artifacts.require("Rectangle");
const Exercise8Payment = artifacts.require("Exercise8Payment");

contract("Solidity exercises", (accounts) => {
  it("Exercise1 adds state and input values", async () => {
    const contract = await Exercise1.new(2, 3);

    assert.equal((await contract.addition1()).toString(), "5");
    assert.equal((await contract.addition2(7, 8)).toString(), "15");
  });

  it("Exercise2 converts ether and wei", async () => {
    const contract = await Exercise2.new();

    assert.equal((await contract.etherEnWei(2)).toString(), web3.utils.toWei("2", "ether"));
    assert.equal((await contract.weiEnEther(web3.utils.toWei("3", "ether"))).toString(), "3");
  });

  it("GestionChaines manages string operations", async () => {
    const contract = await GestionChaines.new("Hello");

    assert.equal(await contract.concatener(" Web3"), "Hello Web3");
    assert.equal((await contract.longueur()).toString(), "5");
    assert.equal(await contract.comparer("Hello"), true);
  });

  it("Exercise4 checks signs", async () => {
    const contract = await Exercise4.new();

    assert.equal(await contract.estPositif(0), true);
    assert.equal(await contract.estPositif(-4), false);
  });

  it("Exercise5 detects parity", async () => {
    const contract = await Exercise5.new();

    assert.equal(await contract.estPair(12), true);
    assert.equal(await contract.pairOuImpair(13), "Impair");
  });

  it("Exercise6 manages a dynamic array", async () => {
    const contract = await Exercise6.new([1, 2, 3]);
    await contract.ajouterNombre(4);

    assert.equal((await contract.getElement(3)).toString(), "4");
    assert.equal((await contract.calculerSomme()).toString(), "10");
  });

  it("Rectangle inherits Forme behavior", async () => {
    const rectangle = await Rectangle.new(1, 2, 5, 4);
    await rectangle.deplacerForme(7, 8);
    const coordinates = await rectangle.afficheXY();

    assert.equal(coordinates[0].toString(), "7");
    assert.equal(coordinates[1].toString(), "8");
    assert.equal((await rectangle.surface()).toString(), "20");
  });

  it("Exercise8Payment accepts payments and withdraws to the recipient", async () => {
    const payment = await Exercise8Payment.new(accounts[1]);
    await payment.receivePayment({ from: accounts[0], value: web3.utils.toWei("1", "ether") });

    assert.equal((await payment.getBalance()).toString(), web3.utils.toWei("1", "ether"));
    await payment.withdraw(web3.utils.toWei("0.5", "ether"), { from: accounts[1] });
    assert.equal((await payment.getBalance()).toString(), web3.utils.toWei("0.5", "ether"));
  });
});
