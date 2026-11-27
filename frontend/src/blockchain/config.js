import addresses from "./addresses.json";

// Which chain the app talks to. Default is Avalanche Fuji testnet.
// For a local Hardhat chain, set REACT_APP_CHAIN_ID=31337 in frontend/.env.local
const CHAINS = {
  43113: {
    chainId: 43113,
    hexChainId: "0xa869",
    name: "Avalanche Fuji Testnet",
    rpcUrl: "https://api.avax-test.network/ext/bc/C/rpc",
    explorer: "https://subnets-test.avax.network/c-chain",
    currency: { name: "Avalanche", symbol: "AVAX", decimals: 18 },
  },
  31337: {
    chainId: 31337,
    hexChainId: "0x7a69",
    name: "Hardhat Local",
    rpcUrl: "http://127.0.0.1:8545",
    explorer: "",
    currency: { name: "Ether", symbol: "AVAX", decimals: 18 },
  },
};

const chainId = Number(process.env.REACT_APP_CHAIN_ID || 43113);

export const CHAIN = CHAINS[chainId] || CHAINS[43113];
// Address can also come from frontend/.env (REACT_APP_CONTRACT_ADDRESS) without editing code.
export const CONTRACT_ADDRESS = (process.env.REACT_APP_CONTRACT_ADDRESS || addresses[String(CHAIN.chainId)] || "").trim();
export const IS_DEPLOYED = /^0x[0-9a-fA-F]{40}$/.test(CONTRACT_ADDRESS);

export const explorerTx = (hash) => (CHAIN.explorer && hash ? `${CHAIN.explorer}/tx/${hash}` : "");
export const explorerAddress = (addr) => (CHAIN.explorer && addr ? `${CHAIN.explorer}/address/${addr}` : "");

export const CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Peshawar",
  "Faisalabad",
  "Multan",
  "Quetta",
];

// Rough city centres for the map on the property page.
export const CITY_COORDS = {
  Lahore: [31.5204, 74.3587],
  Karachi: [24.8607, 67.0011],
  Islamabad: [33.6844, 73.0479],
  Rawalpindi: [33.5651, 73.0169],
  Peshawar: [34.0151, 71.5249],
  Faisalabad: [31.4504, 73.135],
  Multan: [30.1575, 71.5249],
  Quetta: [30.1798, 66.975],
};
