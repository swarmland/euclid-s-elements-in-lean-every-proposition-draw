import Euclid
import Lean.Util.CollectAxioms
import Lean.Elab.Command

open Lean in
run_cmd do
  let env ← getEnv
  let allowed := #[`propext, `Classical.choice, `Quot.sound]
  let mut count := 0
  -- Share the visited set because many proofs use the same mathlib declarations.
  let mut state : CollectAxioms.State := {}
  for mod in env.header.moduleNames, data in env.header.moduleData do
    unless (`Euclid).isPrefixOf mod do continue
    for decl in data.constNames do
      let (_, next) := ((CollectAxioms.collect decl).run env).run state
      state := next
      let unexpected := state.axioms.filter (!allowed.contains ·)
      unless unexpected.isEmpty do
        throwError "{mod}: {decl} depends on unexpected axioms {unexpected}"
      count := count + 1
  if count == 0 then throwError "No Euclid declarations found"
  logInfo m!"Checked {count} Euclid declarations. Axioms used: {state.axioms}"
