// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Exercise1 {
    uint256 public nombre1;
    uint256 public nombre2;

    constructor(uint256 _nombre1, uint256 _nombre2) {
        nombre1 = _nombre1;
        nombre2 = _nombre2;
    }

    function addition1() external view returns (uint256) {
        return nombre1 + nombre2;
    }

    function addition2(uint256 a, uint256 b) external pure returns (uint256) {
        return a + b;
    }
}
