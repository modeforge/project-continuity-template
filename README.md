# Project Continuity System Templates

This directory contains templates for setting up AI-driven project continuity across sessions.

## 🎯 What This System Does

Ensures AI agents stay on track with your project plan across multiple sessions by:
- **CLAUDE.md** - Persistent AI instructions (automatically read at session start)
- **STATUS.md** - Real-time progress tracker (AI updates after each task)
- **check-project-health.js** - Automated health verification script

## 📁 Files in This Template

```
templates/
├── CLAUDE.md                    # AI instruction template
├── STATUS.md                    # Progress tracker template
├── scripts/
│   └── check-project-health.js  # Health check script
└── docs/
    └── phase-reports/          # Phase completion reports
```

## 🚀 How to Use

### 1. Copy Templates to Your Project

```bash
# From your project root
cp /path/to/templates/CLAUDE.md .
cp /path/to/templates/STATUS.md .
cp /path/to/templates/scripts/check-project-health.js scripts/
mkdir -p docs/phase-reports
```

### 2. Customize for Your Project

**In CLAUDE.md:**
- Replace `[Project Name]` with your actual project name
- Replace `[Project Goal]` with 1-2 sentence description
- Customize phases and tasks
- Update critical constraints (budget, timeline, tech stack)
- Update documentation links

**In STATUS.md:**
- Fill in current phase and progress
- Add your completed tasks
- List upcoming work
- Customize health indicators
- Update quick links

**In check-project-health.js:**
- Update test command (line 56: `npm test`)
- Add your design documents to check (line 75)

### 3. Start Using

Once customized, AI agents can pick up work by simply saying:

**Universal Prompts:**
- "Continue"
- "Continue with the project"
- "What's next?"

The AI will:
1. Read CLAUDE.md (automatic)
2. Read STATUS.md to check progress
3. Verify current state
4. Start work on next task

## 🔄 How It Works

### Starting a Session

```
User: "Continue"

AI: "Let me check STATUS.md first..."
    *Reads STATUS.md*
    "I see X is in progress. Next step: Y"

    *Checks relevant files*
    "I can see Y was already done"

    *Updates STATUS.md*
    "Moving to next step: Z"
```

### After Completing Work

AI automatically:
1. Updates STATUS.md
2. Commits with STATUS.md included
3. Announces completion with progress percentage

**User never needs to manually update STATUS.md.**

## 📊 Health Checks

Run health check anytime:

```bash
node scripts/check-project-health.js
```

This verifies:
- ✅ STATUS.md exists and is recent
- ✅ Progress is tracked
- ✅ CLAUDE.md exists with workflow
- ✅ Tests are passing
- ✅ STATUS.md is committed
- ✅ Design docs are present

## 🎯 Phase Transitions

When completing a phase, the AI will:
1. Create phase completion report
2. Update CLAUDE.md for next phase
3. Update STATUS.md for next phase
4. Commit transition
5. **Ask for your sign-off** before proceeding

## ✨ Key Benefits

1. **Session Continuity** - AIs know exactly where you left off
2. **No Manual Tracking** - AI maintains STATUS.md automatically
3. **Phase-Agnostic** - Same prompts work across all phases
4. **Automated Verification** - Health check catches issues early
5. **User Control** - Explicit sign-off required for phase transitions

## 📚 Documentation

For full details on the pattern, see:
- `project-continuity-pattern.md` in auto memory
- Example: `emergency-monitor` project (where this template came from)

## 🤝 Sharing With Team

This template can be:
1. Put in a GitHub repository for your team
2. Referenced as a template when starting new projects
3. Customized per-project as needed

## 💡 Tips

**For AI:**
When user says "set up project continuity", use these templates and customize for their project.

**For Humans:**
- Commit CLAUDE.md and STATUS.md to your repo
- Run health check weekly
- Review phase completion reports before approving transitions
- Trust the AI to maintain STATUS.md (don't edit it manually)

## 📦 Creating a Template Repo

To make this reusable on GitHub:

```bash
# Create a new repo
gh repo create project-continuity-template --public

# Copy templates
cp -r templates/* .

# Commit and push
git add .
git commit -m "Initial template"
git push
```

Then use "Use this template" button on GitHub for new projects.

---

**Created by:** Emergency Monitor team
**Last Updated:** 2026-02-12
**Pattern Version:** 1.0
