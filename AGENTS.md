# Workspace Agent Instructions

## Mandatory Skill Lookup (Every Task)

1. **Read before acting:** Whenever a task involves strategy, research, assets, design, blueprints, components, motion, shaders, copywriting, accessibility, or testing, look up the matching skill(s) in `.agent/skills/` and call `read_file` on their `SKILL.md` and relevant `references/*.md` files **before** editing code or writing deliverables.
2. **Never code from skill memory:** Knowing a skill's name is not the same as reading it. Read every triggered substep skill (`frontend-design`, `design-spells`, `animaxxing`, `animaxxing-webgl`, `style-animaxxing`, `antislop*`, `webapp-testing`, etc.) before implementing.
3. **Follow the 7-step workflow (`web-01-strategy` → `web-07-engineering`):**
   - Step 01: `.agent/skills/web-01-strategy/SKILL.md`
   - Step 02: `.agent/skills/web-02-research/SKILL.md`
   - Step 03: `.agent/skills/web-03-assets/SKILL.md`
   - Step 04: `.agent/skills/web-04-design/SKILL.md` + `.agent/skills/web-04a-site-blueprint/SKILL.md`
   - Step 05: `.agent/skills/web-05-components/SKILL.md`
   - Step 06: `.agent/skills/web-06-motion/SKILL.md`
   - Step 07: `.agent/skills/web-07-engineering/SKILL.md`
4. **Confirm what was read:** State the exact skill/reference files you read before making changes.
