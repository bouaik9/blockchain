// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./Forme.sol";

contract Rectangle is Forme {
    uint256 public longueur;
    uint256 public largeur;

    constructor(
        int256 _x,
        int256 _y,
        uint256 _longueur,
        uint256 _largeur
    ) Forme(_x, _y) {
        require(_longueur > 0, "La longueur doit etre positive");
        require(_largeur > 0, "La largeur doit etre positive");
        longueur = _longueur;
        largeur = _largeur;
    }

    function surface() public view override returns (uint256) {
        return longueur * largeur;
    }

    function afficheInfos() external pure override returns (string memory) {
        return "Rectangle";
    }

    function afficheLoLa() external view returns (uint256, uint256) {
        return (longueur, largeur);
    }
}
