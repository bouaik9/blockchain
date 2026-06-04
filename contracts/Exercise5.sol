// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Exercise5 {
    function estPair(uint256 nombre) external pure returns (bool) {
        return nombre % 2 == 0;
    }

    function pairOuImpair(uint256 nombre) external pure returns (string memory) {
        return nombre % 2 == 0 ? "Pair" : "Impair";
    }
}
