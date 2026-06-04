// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Exercise8Payment {
    address payable public recipient;

    event PaymentReceived(address indexed sender, uint256 amount);
    event Withdrawal(address indexed recipient, uint256 amount);

    constructor(address payable _recipient) {
        require(_recipient != address(0), "Destinataire invalide");
        recipient = _recipient;
    }

    function receivePayment() external payable {
        require(msg.value > 0, "Le montant doit etre superieur a zero");
        emit PaymentReceived(msg.sender, msg.value);
    }

    function withdraw(uint256 amount) external {
        require(msg.sender == recipient, "Seul le destinataire peut retirer");
        require(amount > 0, "Le montant doit etre superieur a zero");
        require(amount <= address(this).balance, "Solde insuffisant");

        recipient.transfer(amount);
        emit Withdrawal(recipient, amount);
    }

    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
