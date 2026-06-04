// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Exercise6 {
    uint256[] private nombres;

    constructor(uint256[] memory valeursInitiales) {
        nombres = valeursInitiales;
    }

    function ajouterNombre(uint256 nombre) external {
        nombres.push(nombre);
    }

    function getElement(uint256 index) external view returns (uint256) {
        require(index < nombres.length, "Index hors limites");
        return nombres[index];
    }

    function afficheTableau() external view returns (uint256[] memory) {
        return nombres;
    }

    function calculerSomme() external view returns (uint256) {
        uint256 somme = 0;

        for (uint256 i = 0; i < nombres.length; i++) {
            somme += nombres[i];
        }

        return somme;
    }
}
