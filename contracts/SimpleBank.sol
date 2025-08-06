// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import "../library/Storage.sol";
import "../library/Error.sol";
import "../interface/ISimpleBank.sol";
import "../events/Events.sol";

contract SimpleBank is ISimpleBank {
    using Storage for Storage.Layout;

    // address payable public owner; 

    // constructor () {
    //     owner = payable(msg.sender); 
    // }

    receive() external payable {}

    function registerUser(string memory _name, uint8 _age, Storage.Status _status) external {
        Storage.Layout storage ds = Storage.layout(); 

        if (ds.user[msg.sender].exists) {
            revert Error.UserAlreadyExist(); 
        }

        ds.user[msg.sender] = Storage.User({
            name: _name, 
            age: _age, 
            status: _status,
            exists: true
        }); 

        ds.users.push(msg.sender); 
        emit Events.UserRegister(msg.sender, _name, _age, _status);
    }

    function deposit() external payable {
        Storage.Layout storage ds = Storage.layout(); 

        if (!ds.user[msg.sender].exists) {
            revert Error.AccountDoesNotExist(); 
        }


        if (msg.value == 0) {
            revert Error.AmountMustBeGreaterThanZero();
        }

        ds.balances[msg.sender] += msg.value; 

        emit Events.Deposit(msg.sender, msg.value);
    }

    function withdraw(uint256 _amount) external {
        Storage.Layout storage ds = Storage.layout();

        if (!ds.user[msg.sender].exists) {
            revert Error.AccountDoesNotExist(); 
        }
    
        if (_amount > ds.balances[msg.sender]) {
            revert Error.InsufficientBalance(); 
        }
        

        (bool success, ) = msg.sender.call{value: _amount}("");

        if (!success) {
            revert Error.TransferFailed();
        } 

        emit Events.Withdraw(msg.sender, _amount);
    }

    function getBalance(address payable _account) external view returns (uint256) {
        Storage.Layout storage ds = Storage.layout();

        return ds.balances[_account];
    }

    function getAllUsers() external view returns (address[] memory) {
        Storage.Layout storage ds = Storage.layout();

        return ds.users;
    }

    function getUser(address _account) external view returns (string memory, uint, Storage.Status) {
        Storage.Layout storage ds = Storage.layout();

        return (ds.user[_account].name, ds.user[_account].age, ds.user[_account].status);

    }
}
