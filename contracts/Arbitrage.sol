// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./DEX.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract Arbitrage {
    address public owner;
    uint public minProfit = 1e15; // minimum threshold

    constructor() {
        owner = msg.sender;
    }

    function executeArbitrage(
        address dex1,
        address dex2,
        address tokenA,
        address tokenB,
        uint amount
    ) external {
        require(msg.sender == owner, "Only owner");

        DEX D1 = DEX(dex1);
        DEX D2 = DEX(dex2);

        IERC20 A = IERC20(tokenA);
        IERC20 B = IERC20(tokenB);

        uint initialBalance = A.balanceOf(address(this));

        uint price1 = D1.spotPrice(tokenA);
        uint price2 = D2.spotPrice(tokenA);

        require(price1 != price2, "No arbitrage");

        if (price1 < price2) {
            // Buy B from D2, sell in D1
            A.approve(dex2, amount);
            D2.swapAforB(amount);

            uint balanceB = B.balanceOf(address(this));

            B.approve(dex1, balanceB);
            D1.swapBforA(balanceB);
        } else {
            // Buy B from D1, sell in D2
            A.approve(dex1, amount);
            D1.swapAforB(amount);

            uint balanceB = B.balanceOf(address(this));

            B.approve(dex2, balanceB);
            D2.swapBforA(balanceB);
        }

        uint finalBalance = A.balanceOf(address(this));

        require(
            finalBalance >= initialBalance + minProfit,
            "No profit"
        );

        A.transfer(owner, finalBalance);
    }
}