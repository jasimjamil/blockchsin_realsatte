require("@nomicfoundation/hardhat-toolbox");
const { subtask, vars } = require("hardhat/config");
const { TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD } = require("hardhat/builtin-tasks/task-names");

// If the native compiler can't be downloaded (offline / blocked network),
// fall back to the solcjs build that ships in the `solc` npm package.
subtask(TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD, async (args, hre, runSuper) => {
  try {
    return await runSuper();
  } catch (err) {
    if (args.solcVersion !== "0.8.24") throw err;
    return {
      compilerPath: require.resolve("solc/soljson.js"),
      isSolcJs: true,
      version: args.solcVersion,
      longVersion: "0.8.24+commit.e11b9ed9",
    };
  }
});

// Fuji deploy key: stored with Hardhat's configuration variables on YOUR
// laptop (npx hardhat vars set FUJI_PRIVATE_KEY), never in this project or Git.
// Use a new test wallet that only holds faucet AVAX. See ../DEPLOY.md.
const FUJI_KEY = vars.has("FUJI_PRIVATE_KEY") ? vars.get("FUJI_PRIVATE_KEY").trim() : "";

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: { enabled: true, runs: 200 },
      evmVersion: "cancun",
    },
  },
  networks: {
    hardhat: { chainId: 31337 },
    localhost: { url: "http://127.0.0.1:8545", chainId: 31337 },
    fuji: {
      url: "https://api.avax-test.network/ext/bc/C/rpc",
      chainId: 43113,
      accounts: FUJI_KEY ? [FUJI_KEY.startsWith("0x") ? FUJI_KEY : "0x" + FUJI_KEY] : [],
    },
  },
};
