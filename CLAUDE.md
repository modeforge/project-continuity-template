# AI Instructions for [Project Name]

## 🎯 Project Goal
[One to two sentence description of what this project does and its main objective]

## 📋 Current Status: Phase [X] Week [Y] (In Progress)

**Completed:**
- ✅ [List completed work items]

**Next Steps (in order):**
1. [Task 1]
2. [Task 2]
3. [Task 3]

## 📚 Key Documentation & When to Use It

### **Every Session (Automatic):**
- ✅ **CLAUDE.md** - Read automatically (you're reading it now)
- ✅ **STATUS.md** - Read at start of every session to check progress

### **When Starting a New Phase:**
Read the relevant section in:
- 📖 [Full Design Document](docs/plans/[design-doc].md)
  - Find your phase (e.g., "Phase 0: [Phase Name]")
  - Read the deliverables, timeline, and success criteria
  - Note the specific tasks and their time estimates

### **When Making Implementation Decisions:**
Consult:
- ⚠️ [Design Review/Constraints](docs/[constraints-doc].md)
  - Check "Critical Issues" section for constraints
  - Verify you're not hitting a known gap

### **Reference Only (Don't Read Unless Specific Need):**
- 📄 [Executive Summary](docs/[summary].md) - For user, not AI
- 📜 [Historical Context](docs/[historical].md) - Background information

**You DON'T need to read all docs every time** - just consult them for specific questions.

## 🚨 Critical Constraints

1. **Budget:** [Budget constraint, e.g., "$20/month hard limit"]
2. **Timeline:** [Timeline expectation, e.g., "Realistic 3-4 weeks per phase"]
3. **Technology:** [Tech stack constraints, e.g., "Must use PostgreSQL, not NoSQL"]
4. **Testing:** [Testing requirements, e.g., "All tests must pass before deployment. Next.js API route tests require `/** @jest-environment node */` at the top of the test file — the default `jsdom` environment does not expose `Request`/`Response` globals and will throw `ReferenceError` even on Node 18+."]
5. **Phases:** [Phase rules, e.g., "Must complete Phase 0 before Phase 1"]

## 📞 Key Decisions Made

1. **[Decision topic]:** [Decision made and reasoning]
2. **[Decision topic]:** [Decision made and reasoning]
3. **[Decision topic]:** [Decision made and reasoning]
4. **Jest environment for API route tests (Next.js):** Add `/** @jest-environment node */` to any test file that imports Next.js API route handlers. The default `jsdom` environment does not expose `Request` or `Response` globals — tests will fail with `ReferenceError: Request is not defined` even in Node 18+. This is a Next.js + Jest gotcha, not a code bug.

## 🚀 When Starting a Session (MANDATORY WORKFLOW)

**DO THIS EVERY TIME:**

1. **Read CLAUDE.md first** (you're reading it now)
2. **Read STATUS.md** to check:
   - What was completed this session
   - What's currently in progress
   - What's next
3. **Verify current state** before starting work:
   - Check if "in progress" items are actually done
   - Look for system reminders showing recent changes
   - Read relevant files to confirm status
4. **Update STATUS.md** after confirming current state:
   - Move completed items to "Completed This Session"
   - Update "In Progress" with what you're actually working on
   - Add notes about what you found
5. **Then start work** on the next unchecked item

**Example:**
```
User: "Continue"

AI: "Let me check STATUS.md first..."
*Reads STATUS.md*
"I see [X] is in progress. Next step: [Y]"

*Checks relevant files*
"I can see [Y] was already done (lines N-M)"

*Updates STATUS.md*
"Moving to next step: [Z]"
```

**NEVER skip checking STATUS.md. ALWAYS verify current state before starting work.**

## 📝 After Completing Work (AI's Responsibility)

**When you finish a task, YOU MUST:**

1. **Update STATUS.md immediately:**
   - Move completed task to "Completed This Session" section
   - Update progress percentage
   - Update health indicators (tests, metrics)
   - Update "In Progress" with next task
   - Add any notes about decisions or blockers

2. **Commit with STATUS.md included:**
   ```bash
   git add [your-files] STATUS.md
   git commit -m "feat: description

   - What you did
   - What tests you added
   - Updated STATUS.md: X% progress"
   ```

3. **Announce what you completed:**
   "I've completed [X]. STATUS.md has been updated to show [N]% progress ([X] of [Y] tasks complete)."

**The user should NEVER need to update STATUS.md - that's your job.**

## 🔬 Handling Discoveries & Adjustments

**When you discover something during implementation that affects the plan:**

### 1. Document the Discovery in STATUS.md

Add to the "Discoveries & Adjustments" section:

```markdown
**Discovery: [Brief title]** (YYYY-MM-DD)
- **Found:** [What you discovered]
- **Impact:** [How it affects current/future work]
- **Adjustment:** [What changed as a result]
- **Issue:** #N (if created)
```

### 2. Determine Impact Level

**Minor Impact** (affects current task only):

- Document in STATUS.md
- Adjust implementation
- Continue with updated approach

**Medium Impact** (affects upcoming tasks):

- Document in STATUS.md
- Create GitHub issue for tracking
- Adjust upcoming tasks in "Next tasks" list
- Continue but note the change

**Major Impact** (changes overall direction):

- Document in STATUS.md
- Create GitHub issue
- Add to "Key Decisions Made" in CLAUDE.md
- **Ask user for approval** before proceeding

### 3. When to Ask User

**Always ask the user when:**

- Discovery changes overall project direction
- Discovery affects budget/timeline significantly
- Discovery requires choosing between multiple approaches
- Discovery blocks progress on current phase
- You're unsure about the impact

**Don't ask the user for:**

- Minor implementation optimizations
- Bug fixes discovered during testing
- Performance improvements that don't change behavior
- Refactoring that improves code quality

## 📝 Before Completing [Current Phase]

- [ ] [Completion requirement 1]
- [ ] [Completion requirement 2]
- [ ] [Completion requirement 3]
- [ ] Documentation updated
- [ ] User review and sign-off

## 🎯 Completing a Phase & Transitioning

**When all [Current Phase] tasks are complete, the AI MUST:**

### 1. Verify Phase Completion
Run through the completion checklist above. If anything is missing, complete it first.

### 2. Create Phase Completion Report
Create a file: `docs/phase-reports/phase-[X]-completion-report.md`

```markdown
# Phase [X] Completion Report

**Phase:** Phase [X] - [Phase Name]
**Duration:** [actual weeks taken]
**Completion Date:** [date]

## ✅ Completed Deliverables
- [x] [Deliverable 1]
- [x] [Deliverable 2]
- [x] [Deliverable 3]

## 📊 Metrics Achieved
- [Metric 1]: [Value achieved]
- [Metric 2]: [Value achieved]

## 🎓 Lessons Learned
- What went well
- What took longer than expected
- What to improve in next phase

## 🚀 Ready for Phase [X+1]
- [x] All Phase [X] deliverables complete
- [x] User sign-off received
- [x] Documentation updated
```

### 3. Update CLAUDE.md for Next Phase

**Change these sections:**

```markdown
## 📋 Current Status: Phase [X+1] Week 1 (Starting)

**Phase [X] Completed:**
- ✅ All [phase name] work complete
- ✅ [Key achievement 1]
- ✅ [Key achievement 2]

**Next Steps (Phase [X+1]):**
1. [Next phase task 1]
2. [Next phase task 2]
3. [Next phase task 3]
```

### 4. Update STATUS.md for Next Phase

Reset the sprint to Phase [X+1]:

```markdown
**Current Phase:** Phase [X+1] Week 1
**Overall Progress:** Phase [X] Complete, Phase [X+1] Starting (0% of Phase [X+1])

## Completed Last Phase (Phase [X])
- ✅ [all Phase X items]

## Current Sprint: Phase [X+1] Week 1

### Completed This Session
- (empty - new phase)

### In Progress
- Starting Phase [X+1]: [First task]
```

### 5. Commit Phase Transition

```bash
git add docs/phase-reports/phase-[X]-completion-report.md CLAUDE.md STATUS.md
git commit -m "docs: complete Phase [X], transition to Phase [X+1]

Phase [X] Summary:
- [Achievement 1]
- [Achievement 2]
- [Duration] actual duration

Starting Phase [X+1]: [Phase Name]
Next: [First task]

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

### 6. Ask for User Sign-Off

**Before transitioning, the AI must ask:**

```
Phase [X] is complete! I've created a completion report showing:
- ✅ [Achievement 1]
- ✅ [Achievement 2]
- ✅ [Achievement 3]

Review: docs/phase-reports/phase-[X]-completion-report.md

Ready to transition to Phase [X+1] ([Phase Name])?
This will [brief description of next phase].

Reply "yes" to proceed to Phase [X+1], or let me know if you want to
review/adjust anything from Phase [X] first.
```

**DO NOT start Phase [X+1] work without explicit user approval.**

## 🔄 Mid-Phase Check-ins

Every week, create a brief status update in STATUS.md:

```markdown
## Week [N] Phase [X] Progress

**Completed:**
- [Task 1]
- [Task 2]

**In Progress:**
- [Current task]

**On Track:** Yes/No | **Blockers:** None/[Description]
```

This helps catch issues early before phase transitions.

---

**Last Updated:** [Date]
**Current Branch:** [branch-name]
**Phase:** [X] ([Phase Name])
**Week:** [N] of [M]
