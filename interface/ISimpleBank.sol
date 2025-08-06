// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import "../library/Storage.sol";

interface ISimpleBank {
    function registerUser(string memory name, uint8 age, Storage.Status status) external;
    function deposit() external payable; 
    function withdraw(uint256 amount) external; 
    function getBalance(address payable user) external view returns (uint256); 
    function getAllUsers() external view returns (address[] memory);
    function getUser(address _account) external view returns (string memory, uint, Storage.Status);

}