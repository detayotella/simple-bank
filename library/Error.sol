// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

library Error {
    error InsufficientBalance();
    error AccountNotAvailable();
    error UserAlreadyExist();
    error AccountDoesNotExist();
    error TransferFailed();
    error AmountMustBeGreaterThanZero();
}