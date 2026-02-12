#!/usr/bin/env node

/**
 * Project Health Check - Verifies project is on track
 * Run this to ensure AIs are following the plan
 *
 * Usage: node scripts/check-project-health.js
 */

import { readFileSync } from 'fs';
import { execSync } from 'child_process';
import { existsSync } from 'fs';

console.log('🔍 Project Health Check\\n');

let warnings = 0;
let errors = 0;

// 1. Check STATUS.md exists and was recently updated
try {
  const status = readFileSync('STATUS.md', 'utf-8');
  const lastUpdated = status.match(/\\*\\*Last Updated:\\*\\* (.+)/)?.[1];
  console.log(`✅ STATUS.md exists (last updated: ${lastUpdated})`);

  // Check if progress is being tracked
  const progressMatch = status.match(/\\*\\*Overall Progress:\\*\\* (\\d+)%/);
  if (progressMatch) {
    console.log(`✅ Progress tracked: ${progressMatch[1]}%`);
  } else {
    console.log('⚠️  No progress percentage found in STATUS.md');
    warnings++;
  }

  // Check if there are completed items
  const completedSection = status.match(/### Completed This Session\\n([\\s\\S]*?)\\n###/)?.[1];
  if (completedSection && completedSection.includes('✅')) {
    const completedCount = (completedSection.match(/✅/g) || []).length;
    console.log(`✅ ${completedCount} completed items tracked this session`);
  } else {
    console.log('⚠️  No completed items in current session (maybe just started?)');
    warnings++;
  }

  // Check current phase
  const currentPhase = status.match(/\\*\\*Current Phase:\\*\\* (.+)/)?.[1];
  console.log(`✅ Current phase: ${currentPhase}`);
} catch (err) {
  console.log('❌ STATUS.md not found or unreadable');
  errors++;
}

console.log('');

// 2. Check CLAUDE.md exists
try {
  const claude = readFileSync('CLAUDE.md', 'utf-8');
  const currentPhase = claude.match(/\\*\\*Phase:\\*\\* (.+)/)?.[1] ||
                       claude.match(/## 📋 Current Status: (.+)/)?.[1];
  console.log(`✅ CLAUDE.md exists (phase: ${currentPhase})`);

  // Check if mandatory workflow exists
  if (claude.includes('## 🚀 When Starting a Session (MANDATORY WORKFLOW)')) {
    console.log(`✅ Mandatory workflow section present`);
  } else {
    console.log(`⚠️  No mandatory workflow section found`);
    warnings++;
  }
} catch (err) {
  console.log('❌ CLAUDE.md not found');
  errors++;
}

console.log('');

// 3. Check if tests are passing (optional - adjust for your test command)
console.log('🧪 Running tests...');
try {
  // Adjust this command to match your project's test command
  const testOutput = execSync('npm test 2>&1', { encoding: 'utf-8' });
  const passMatch = testOutput.match(/pass (\\d+)/);
  const failMatch = testOutput.match(/fail (\\d+)/);

  if (failMatch && parseInt(failMatch[1]) > 0) {
    console.log(`❌ ${failMatch[1]} tests failing`);
    errors++;
  } else if (passMatch) {
    console.log(`✅ All ${passMatch[1]} tests passing`);
  } else {
    console.log('✅ Tests completed successfully');
  }
} catch (err) {
  console.log('⚠️  Tests failed to run or have failures');
  console.log('   Run your test command for details');
  warnings++;
}

console.log('');

// 4. Check for uncommitted changes to STATUS.md
try {
  const gitStatus = execSync('git status --porcelain STATUS.md', { encoding: 'utf-8' });
  if (gitStatus.trim()) {
    console.log(`⚠️  STATUS.md has uncommitted changes`);
    console.log('   AI should commit STATUS.md with each task completion');
    warnings++;
  } else {
    console.log(`✅ STATUS.md is committed (up to date)`);
  }
} catch (err) {
  console.log('\\n⚠️  Could not check git status');
  warnings++;
}

console.log('');

// 5. Check for design documents (customize this list for your project)
const docs = [
  'docs/README.md',
  // Add your project-specific docs here
  // 'docs/design.md',
  // 'docs/architecture.md',
];

let docsFound = 0;
for (const doc of docs) {
  if (existsSync(doc)) {
    docsFound++;
  }
}

if (docsFound === docs.length) {
  console.log(`✅ All ${docs.length} design documents present`);
} else if (docs.length > 0) {
  console.log(`⚠️  Only ${docsFound}/${docs.length} design documents found`);
  warnings++;
} else {
  console.log(`ℹ️  No design documents configured to check`);
}

// 6. Summary
console.log('\\n' + '='.repeat(60));
console.log('📊 HEALTH CHECK SUMMARY\\n');

if (errors === 0 && warnings === 0) {
  console.log('✅ PROJECT IS HEALTHY');
  console.log('   • All documentation present and up to date');
  console.log('   • Tests passing');
  console.log('   • Progress tracked properly');
  console.log('\\n👉 Next: Check STATUS.md \"In Progress\" section for current task\\n');
  process.exit(0);
} else {
  console.log(`⚠️  PROJECT NEEDS ATTENTION`);
  console.log(`   • ${errors} error(s)`);
  console.log(`   • ${warnings} warning(s)`);

  if (errors > 0) {
    console.log('\\n❌ Critical issues found. Review errors above.');
    process.exit(1);
  } else {
    console.log('\\n⚠️  Minor issues found. Review warnings above.');
    console.log('   Project can continue, but check if AI is following workflow.\\n');
    process.exit(0);
  }
}
