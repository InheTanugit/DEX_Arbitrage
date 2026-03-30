// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./LPToken.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract DEX {

    IERC20 public tokenA;
    IERC20 public tokenB;
    LPToken public lpToken;

    uint public reserveA;
    uint public reserveB;

    constructor(address _tokenA, address _tokenB) {
        tokenA = IERC20(_tokenA);
        tokenB = IERC20(_tokenB);
        lpToken = new LPToken();
    }

    // Add Liquidity
    function addLiquidity(uint amountA, uint amountB) external {
        tokenA.transferFrom(msg.sender, address(this), amountA);
        tokenB.transferFrom(msg.sender, address(this), amountB);

        reserveA += amountA;
        reserveB += amountB;

        uint liquidity = amountA; // simple logic
        lpToken.mint(msg.sender, liquidity);
    }

    // Remove Liquidity
    function removeLiquidity(uint lpAmount) external {
        uint amountA = (lpAmount * reserveA) / lpToken.totalSupply();
        uint amountB = (lpAmount * reserveB) / lpToken.totalSupply();

        lpToken.burn(msg.sender, lpAmount);

        reserveA -= amountA;
        reserveB -= amountB;

        tokenA.transfer(msg.sender, amountA);
        tokenB.transfer(msg.sender, amountB);
    }

    // Swap A -> B
    function swapAforB(uint amountA) external {
        uint amountAWithFee = (amountA * 997) / 1000; // 0.3% fee

        uint amountB = (reserveB * amountAWithFee) / (reserveA + amountAWithFee);

        tokenA.transferFrom(msg.sender, address(this), amountA);
        tokenB.transfer(msg.sender, amountB);

        reserveA += amountA;
        reserveB -= amountB;
    }

    // Swap B -> A
    function swapBforA(uint amountB) external {
        uint amountBWithFee = (amountB * 997) / 1000;

        uint amountA = (reserveA * amountBWithFee) / (reserveB + amountBWithFee);

        tokenB.transferFrom(msg.sender, address(this), amountB);
        tokenA.transfer(msg.sender, amountA);

        reserveB += amountB;
        reserveA -= amountA;
    }

    // Spot Price (required)
    function spotPrice(address tokenIn) external view returns (uint) {
    if (tokenIn == address(tokenA)) {
        return (reserveB * 1e18) / reserveA;
    } else if (tokenIn == address(tokenB)) {
        return (reserveA * 1e18) / reserveB;
    } else {
        revert("Invalid token");
    }
}
}