// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import "../library/Storage.sol";

interface ISimpleBank {
    function registerUser(address account, string memory name, uint8 age, Storage.Status status) external;
    function deposit() external payable; 
    function withdraw(uint256 amount) external; 
    function getBalance(address user) external; 
}