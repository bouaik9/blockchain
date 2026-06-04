// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Exercise2 {
    function etherEnWei(uint256 montantEther) external pure returns (uint256) {
        return montantEther * 1 ether;
    }

    function weiEnEther(uint256 montantWei) external pure returns (uint256) {
        return montantWei / 1 ether;
    }
}
