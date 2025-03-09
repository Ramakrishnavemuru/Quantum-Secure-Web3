const Web3 = require("web3");
const contract = require("../build/contracts/QuantumSafeContract.json");
require("dotenv").config();

const web3 = new Web3(new Web3.providers.HttpProvider(process.env.BLOCKCHAIN_RPC_URL));
const deploy = async () => {
  const accounts = await web3.eth.getAccounts();
  const deployedContract = new web3.eth.Contract(contract.abi);
  deployedContract.deploy({ data: contract.bytecode })
    .send({ from: accounts[0], gas: 5000000 })
    .then((instance) => console.log("Contract deployed at:", instance.options.address));
};
deploy();
