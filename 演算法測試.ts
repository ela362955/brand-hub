
import { calculateQuizResult, QUESTIONS, RoleId } from './client/src/lib/soulData';

// Helper to create an answer array
// 1 = Strongly Disagree, 5 = Strongly Agree
function createAnswers(targetRole: RoleId, oppositeRole: RoleId): number[] {
  return QUESTIONS.map(q => {
    if (q.primaryRole === targetRole) return 5; // Strongly agree with target
    if (q.primaryRole === oppositeRole) return 1; // Strongly disagree with opposite
    return 3; // Neutral for others
  });
}

// Test Case 1: Pure King of Action
// Should pick King of Action because we agree with it and disagree with Stabilizer
console.log("--- Test Case 1: King of Action vs Stabilizer ---");
const answers1 = createAnswers('king_of_action', 'stabilizer');
const result1 = calculateQuizResult(answers1);
console.log(`Winner: ${result1.roleName} (${result1.roleId})`);
console.log(`King Score: ${result1.roleScores?.king_of_action}`);
console.log(`Stabilizer Score: ${result1.roleScores?.stabilizer}`);

// Test Case 2: The "Rejection" Test
// User rejects "Challenger" (Score 1) -> Should boost "Protector"
console.log("\n--- Test Case 2: Rejection Boost (Reject Challenger) ---");
// We simulate a user who hates risk (Challenger=1) but is otherwise neutral
const answers2 = QUESTIONS.map(q => {
  if (q.primaryRole === 'challenger') return 1;
  return 3;
});
const result2 = calculateQuizResult(answers2);
console.log(`Winner: ${result2.roleName} (${result2.roleId})`);
console.log(`Challenger Score: ${result2.roleScores?.challenger}`);
console.log(`Protector Score: ${result2.roleScores?.protector}`);

// Test Case 3: Mixed Bag
// High Innovation (Inventor) but also High Empathy (Emotional Soother)
// This tests the conflict resolution. Inventor vs Emotional Soother are opposites.
// If I like BOTH, they might cancel out or one wins by margin.
console.log("\n--- Test Case 3: Conflict (Like Both Opposites) ---");
const answers3 = QUESTIONS.map(q => {
  if (q.primaryRole === 'inventor') return 5;
  if (q.primaryRole === 'emotional_soother') return 5;
  return 3;
});
const result3 = calculateQuizResult(answers3);
console.log(`Winner: ${result3.roleName} (${result3.roleId})`);
console.log(`Inventor Score: ${result3.roleScores?.inventor}`);
console.log(`Soother Score: ${result3.roleScores?.emotional_soother}`);
