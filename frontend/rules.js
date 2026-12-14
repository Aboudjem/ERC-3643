/**
 * Your model of the ERC-3643 transfer rules.
 *
 * Before the playground sends a transfer it calls this function with a
 * snapshot of on-chain state, then compares your answer with what
 * contracts/token/Token.sol actually does. Mismatches are highlighted.
 *
 * Read Token.transfer() and Token._transfer() and replay their checks here,
 * in the same order the contract runs them: the first failing check is the
 * one whose message the contract reverts with.
 *
 * Messages the contract can revert with:
 *   "Pausable: paused"
 *   "ERC-3643: Wallet frozen"
 *   "ERC-3643: amount exceeds balance"
 *   "ERC-3643: Freezed balance"
 *   "ERC-3643: Unverified identity"
 *   "ERC-3643: Compliance failure"
 *
 * @param {object} s Snapshot taken just before the transfer.
 * @param {boolean} s.paused Token.paused()
 * @param {ethers.BigNumber} s.amount Units being sent.
 * @param {ethers.BigNumber} s.from.balance Token.balanceOf(from)
 * @param {ethers.BigNumber} s.from.frozenTokens Token.getFrozenTokens(from)
 * @param {boolean} s.from.walletFrozen Token.isFrozen(from)
 * @param {boolean} s.to.walletFrozen Token.isFrozen(to)
 * @param {boolean} s.to.verified IdentityRegistry.isVerified(to)
 * @param {boolean} s.complianceAllows Compliance.canTransfer(from, to, amount)
 * @returns {string|null} The revert message you expect, or null if you expect success.
 */
function predictTransferFailure(s) {
  // TODO(you): 5–10 lines. BigNumber helpers: a.gt(b), a.lt(b), a.sub(b)
  return null;
}
