// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Exercise4 {
    function estPositif(int256 nombre) external pure returns (bool) {
        return nombre >= 0;
    }
}
