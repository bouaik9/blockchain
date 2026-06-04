// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GestionChaines {
    string private message;

    constructor(string memory _message) {
        message = _message;
    }

    function setMessage(string calldata _message) external {
        message = _message;
    }

    function getMessage() external view returns (string memory) {
        return message;
    }

    function concatener(string calldata autreMessage) external view returns (string memory) {
        return string.concat(message, autreMessage);
    }

    function concatenerAvec(string calldata a, string calldata b) external pure returns (string memory) {
        return string.concat(a, b);
    }

    function longueur() external view returns (uint256) {
        return bytes(message).length;
    }

    function comparer(string calldata autreMessage) external view returns (bool) {
        return keccak256(bytes(message)) == keccak256(bytes(autreMessage));
    }
}
