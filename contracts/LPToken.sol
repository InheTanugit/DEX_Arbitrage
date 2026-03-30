// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract LPToken is ERC20 {

    address public dex;

    constructor() ERC20("LPToken", "LPT") {
        dex = msg.sender;
    }

    function mint(address to, uint amount) external {
        require(msg.sender == dex, "Only DEX can mint");
        _mint(to, amount);
    }

    function burn(address from, uint amount) external {
        require(msg.sender == dex, "Only DEX can burn");
        _burn(from, amount);
    }
}