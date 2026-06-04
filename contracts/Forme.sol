// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

abstract contract Forme {
    int256 internal x;
    int256 internal y;

    constructor(int256 _x, int256 _y) {
        x = _x;
        y = _y;
    }

    function deplacerForme(int256 nouveauX, int256 nouveauY) external {
        x = nouveauX;
        y = nouveauY;
    }

    function afficheXY() public view returns (int256, int256) {
        return (x, y);
    }

    function afficheInfos() external view virtual returns (string memory);

    function surface() public view virtual returns (uint256);
}
