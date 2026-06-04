# Solidity Learning Platform dApp

A complete Truffle + Ganache + React learning platform for eight Solidity exercises. Each exercise has its own contract and React page with forms, buttons, result output, loading/error states, and transaction receipt details where relevant.

## Stack

- Solidity `^0.8.20`
- Truffle
- Ganache
- ReactJS with React Router
- Web3.js
- Plain CSS

## Project Structure

```text
project/
├── contracts/
├── migrations/
├── test/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── contracts/
│   │   ├── hooks/
│   │   └── App.js
│   └── package.json
├── truffle-config.js
└── README.md
```

## Installation

Install Truffle globally if needed:

```bash
npm install -g truffle
```

Install the React client dependencies:

```bash
cd client
npm install
cd ..
```

## Ganache Setup

1. Open Ganache.
2. Create or open a local workspace.
3. Use host `127.0.0.1`.
4. Use port `7545` for Ganache Desktop.
5. Keep the network ID flexible, or configure one and make sure Truffle uses the same network.

For Ganache CLI on port `8545`, use:

```bash
ganache --port 8545
```

Then migrate with:

```bash
truffle migrate --network ganacheCli
```

## Compile and Migrate

From the project root:

```bash
truffle compile
truffle migrate --network development
```

Truffle writes compiled artifacts into `client/src/contracts`, which the React app imports through the contract service layer.

## Run Tests

```bash
truffle test
```

## Run the React App

After compiling and migrating:

```bash
cd client
npm run dev
```

Open the URL printed by Vite, usually:

```text
http://localhost:5173
```

## Optional MetaMask Integration

The client automatically uses MetaMask when `window.ethereum` is available. To connect it to Ganache:

1. Add a custom network in MetaMask.
2. RPC URL: `http://127.0.0.1:7545`
3. Chain ID: use the Ganache network ID shown in Ganache.
4. Import a Ganache account with its private key.
5. Refresh the app and approve the connection request.

If MetaMask is not available, the app falls back to `http://127.0.0.1:7545`.

## Contracts

- `Exercise1.sol`: two state variables, `addition1()` as a view function, `addition2()` as a pure function.
- `Exercise2.sol`: `etherEnWei()` and `weiEnEther()`.
- `GestionChaines.sol`: string setter/getter, concatenation, length, and comparison.
- `Exercise4.sol`: `estPositif(int256)`.
- `Exercise5.sol`: even/odd verification.
- `Exercise6.sol`: dynamic `uint256[]` array with constructor initialization, add, get, display, sum, and `require` bounds checking.
- `Forme.sol` and `Rectangle.sol`: abstract base contract, inheritance, overrides, coordinates, dimensions, and surface.
- `Exercise8Payment.sol`: payable payment reception, recipient-only withdrawals, `msg.sender`, `msg.value`, `transfer()`, and validation.

## Frontend Architecture

- `components/BlockchainInfo.jsx`: connected account, network ID, latest block, and balance.
- `components/TransactionInfo.jsx`: transaction hash, gas used, block number, and status.
- `services/web3.js`: provider detection, MetaMask request, Ganache fallback, and formatting helpers.
- `services/contractService.js`: artifact lookup and Web3 contract creation.
- `hooks/useBlockchain.js`: account/network/block/balance state.
- `hooks/useContract.js`: deployed contract lookup.
- `hooks/useTransaction.js`: transaction loading, error, receipt, and refresh handling.
- `pages/`: one dedicated route per exercise plus the home menu.

## Notes

- Compile and migrate before starting React so contract JSON artifacts exist in `client/src/contracts`.
- Re-run `truffle migrate --reset --network development` after changing constructor arguments or contract code.
- The payment withdrawal uses the recipient configured during migration, currently `accounts[0]`.
