// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;


library Storage {

    enum Status {
        ACTIVE, 
        INACTIVE, 
        BLOCKED
    }

    struct User {
        string name; 
        uint8 age;
        Status status; 
        bool exists;
    }

    struct Layout {
        mapping(address => uint256) balances; 
        mapping(address => User) user; 
        address[] users; 
    }

    bytes32 internal constant STORAGE_SLOT = keccak256("SimpleBank.Storage"); 

    function layout() internal pure returns (Layout storage ds) {
        bytes32 slot = STORAGE_SLOT; 
        assembly {
            ds.slot := slot
        }
    }
}