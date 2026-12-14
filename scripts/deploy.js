const fs = require("fs");
const path = require("path");
const {
  deployFullSuiteFixture,
} = require("../test/fixtures/deploy-full-suite.fixture.ts");

/**
 * Writes the addresses the playground page needs to frontend/deployment.js.
 * It is a plain script (not JSON) so index.html can load it over file://.
 */
function writeFrontendConfig(deployment) {
  const { accounts, identities, suite } = deployment;
  const config = {
    token: suite.token.address,
    identityRegistry: suite.identityRegistry.address,
    compliance: suite.basicCompliance.address,
    agent: accounts.tokenAgent.address,
    investors: [
      {
        name: "Alice",
        wallet: accounts.aliceWallet.address,
        identity: identities.aliceIdentity.address,
      },
      {
        name: "Bob",
        wallet: accounts.bobWallet.address,
        identity: identities.bobIdentity.address,
      },
      {
        name: "Charlie",
        wallet: accounts.charlieWallet.address,
        identity: identities.charlieIdentity.address,
      },
      {
        name: "David",
        wallet: accounts.davidWallet.address,
        identity: null,
      },
    ],
  };
  const file = path.join(__dirname, "..", "frontend", "deployment.js");
  fs.writeFileSync(
    file,
    `window.DEPLOYMENT = ${JSON.stringify(config, null, 2)};\n`
  );
  return file;
}

async function main() {
  const deployment = await deployFullSuiteFixture();

  console.log(deployment);
  console.log("\n~~ Accounts ~~");
  console.log("Deployer: ", deployment.accounts.deployer.address);
  console.log("Token Issuer: ", deployment.accounts.tokenIssuer.address);
  console.log("Token Agent: ", deployment.accounts.tokenAgent.address);
  console.log("Token Admin: ", deployment.accounts.tokenAdmin.address);
  console.log("Claim Issuer: ", deployment.accounts.claimIssuer.address);
  console.log(
    "Claim Issuer Signing Key: ",
    deployment.accounts.claimIssuerSigningKey.address
  );
  console.log("Alice Action Key: ", deployment.accounts.aliceActionKey.address);
  console.log("Alice Wallet: ", deployment.accounts.aliceWallet.address);
  console.log("Bob WAllet: ", deployment.accounts.bobWallet.address);
  console.log("Charlie Wallet: ", deployment.accounts.charlieWallet.address);
  console.log("David Wallet: ", deployment.accounts.davidWallet.address);
  console.log("Another Wallet: ", deployment.accounts.anotherWallet.address);
  console.log("\n~~ Identities ~~");
  console.log("Alice Identity: ", deployment.identities.aliceIdentity.address);
  console.log("Bob Identity: ", deployment.identities.bobIdentity.address);
  console.log(
    "Charlie Identity: ",
    deployment.identities.charlieIdentity.address
  );
  console.log("\n~~ Suite ~~");
  console.log(
    "Claim Issuer Contract: ",
    deployment.suite.claimIssuerContract.address
  );
  console.log(
    "Claim Topics Registry: ",
    deployment.suite.claimTopicsRegistry.address
  );
  console.log(
    "Identity Registry Storage: ",
    deployment.suite.identityRegistryStorage.address
  );
  console.log("Basic Compliance: ", deployment.suite.basicCompliance.address);
  console.log("Identity Registry: ", deployment.suite.identityRegistry.address);
  console.log("TokenOID: ", deployment.suite.tokenOID.address);
  console.log("Token: ", deployment.suite.token.address);
  console.log("\n--- --- --- --- ---");
  console.log("Deployment completed!");
  console.log("Playground config written to", writeFrontendConfig(deployment));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
