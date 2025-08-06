// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import "../library/Storage.sol";

interface Events {
    event Deposit(address indexed user, uint256 amount); 
    event Withdraw(address indexed user, uint256 amount);
    event UserRegister(address indexed user, string name, uint8 age, Storage.Status status);
}
