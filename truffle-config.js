module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 7545,
      network_id: "*",
    },
    ganacheCli: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*",
    },
    verification: {
      host: "127.0.0.1",
      port: 9955,
      network_id: "*",
    },
  },
  contracts_directory: "./contracts",
  contracts_build_directory: "./client/src/contracts",
  migrations_directory: "./migrations",
  compilers: {
    solc: {
      version: "0.8.20",
      settings: {
        optimizer: {
          enabled: true,
          runs: 200,
        },
      },
    },
  },
};
