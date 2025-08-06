import {
  time,
  loadFixture,
} from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { anyValue } from "@nomicfoundation/hardhat-chai-matchers/withArgs";
import { expect } from "chai";
import hre from "hardhat";

describe("Simple Bank Deploy", function() {
  async function deploySimpleBank() {
    const SimpleBank = await hre.ethers.getContractFactory("SimpleBank"); 
    const simpleBank = await SimpleBank.deploy(); 

    const [owner, addr1, addr2] = await hre.ethers.getSigners(); 
    return { simpleBank, owner, addr1, addr2}
  }

  describe("Register User", function() {
    it("Should register a user", async function() {
      const { simpleBank, addr1, addr2} = await loadFixture(deploySimpleBank); 

      const _name = "Malone"; 
      const _age = 33; 
      const _status = 0; 

      await simpleBank.connect(addr1).registerUser(_name, _age, _status); 

      const [name, age, status] = await simpleBank.connect(addr1).getUser(addr1.address); 

      expect(name).to.equal(_name); 
      expect(age).to.equal(_age);
      expect(status).to.equal(_status);

      await expect(
        await simpleBank.connect(addr2).registerUser(_name, _age, _status)
      ).to.emit(simpleBank, "UserRegister").withArgs(addr2.address, _name, _age, _status)
    })
  })
  
  describe("Deposit", function() {
    it("Should deposit a token to the account", async function() {
      const { simpleBank, addr1 } = await loadFixture(deploySimpleBank); 

      const _name = "Malone"; 
      const _age = 33; 
      const _status = 0; 

      const depositedAmount = hre.ethers.parseEther("100");

      await simpleBank.connect(addr1).registerUser(_name, _age, _status); 

      await expect(
        simpleBank.connect(addr1).deposit({value: depositedAmount})
      ).to.emit(simpleBank, "Deposit").withArgs(addr1.address, depositedAmount)
    })

    it("Should reject any account does not exist", async function() {
      const { simpleBank, addr1, addr2 } = await loadFixture(deploySimpleBank); 

      const _name = "Malone"; 
      const _age = 33; 
      const _status = 0; 

      const depositedAmount = hre.ethers.parseEther("100");

      await simpleBank.connect(addr1).registerUser(_name, _age, _status); 

      await expect(
        simpleBank.connect(addr2).deposit({value: depositedAmount})
      ).to.be.revertedWithCustomError(simpleBank, "AccountDoesNotExist")
    })

    it("should reject any amount equal to zero", async function() {
      const { simpleBank, addr1 } = await loadFixture(deploySimpleBank); 

      const _name = "Malone"; 
      const _age = 33; 
      const _status = 0; 

      const depositedAmount = hre.ethers.parseEther("0");

      await simpleBank.connect(addr1).registerUser(_name, _age, _status); 

      await expect(
        simpleBank.connect(addr1).deposit({value: depositedAmount})
      ).to.be.revertedWithCustomError(simpleBank, "AmountMustBeGreaterThanZero")
    })
  })
  describe("withdraw", function() {
    it("Should withdraw any amount", async function() {
      const { simpleBank, addr1 } = await loadFixture(deploySimpleBank); 

      const _name = "Malone"; 
      const _age = 33; 
      const _status = 0; 

      const depositedAmount = hre.ethers.parseEther("20");
      const amountToWithdraw = hre.ethers.parseEther("10");

      await simpleBank.connect(addr1).registerUser(_name, _age, _status); 

      await simpleBank.connect(addr1).deposit({value: depositedAmount});

      await expect(
        simpleBank.connect(addr1).withdraw(amountToWithdraw)
      ).to.emit(simpleBank, "Withdraw").withArgs(addr1.address, amountToWithdraw)
    })
    it("Should reject any account does not exist", async function() {
      const { simpleBank, addr1, addr2 } = await loadFixture(deploySimpleBank); 

      const _name = "Malone"; 
      const _age = 33; 
      const _status = 0; 

      const depositedAmount = hre.ethers.parseEther("100");

      await simpleBank.connect(addr1).registerUser(_name, _age, _status); 

      await expect(
        simpleBank.connect(addr2).withdraw(depositedAmount)
      ).to.be.revertedWithCustomError(simpleBank, "AccountDoesNotExist")
    })
    it("should reject any amount greater than the balance", async function() {
      const { simpleBank, addr1, addr2 } = await loadFixture(deploySimpleBank); 

      const _name = "Malone"; 
      const _age = 33; 
      const _status = 0; 

      const depositedAmount = hre.ethers.parseEther("100");
      const amountToWithdraw = hre.ethers.parseEther("1000");

      await simpleBank.connect(addr1).registerUser(_name, _age, _status); 

      await simpleBank.connect(addr1).deposit({value: depositedAmount}); 
      
      await expect(
        simpleBank.connect(addr1).withdraw(amountToWithdraw)
      ).to.be.revertedWithCustomError(simpleBank, "InsufficientBalance");
    })
  })
})