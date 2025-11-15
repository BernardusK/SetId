const path = require("path");

module.exports = {
  // See <http://truffleframework.com/docs/advanced/configuration>
  // to customize your Truffle configuration!
  contracts_build_directory: path.join(__dirname, "client/src/contracts"),
  networks: {
    develop: {
      // host: "10.200.57.148",
      host: "127.0.0.1",
      websockets: true,
      port: 8546,
      network_id: "*",
      from: "0x0b8211c890b2afbb2e219e91d987f67e5b438bd0",
      gas: 4000000,
    }
  }
};
