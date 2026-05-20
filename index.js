const { Connection, clusterApiUrl } = require("@solana/web3.js");

async function main() {
  const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
  const version = await connection.getVersion();
  console.log("✅ Conectado a Solana Devnet!");
  console.log("Versión del cluster:", version);
}

main().catch(console.error);
