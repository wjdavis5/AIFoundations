## Summary
<!-- Concise description of the curriculum, lab, visualizer, or infrastructure change -->

## Verification Checklist
- [ ] All numerical examples, problem sets, exam rubrics, or simulator equations are verified programmatically (`scripts/verify-math.py` / `scripts/verify-simulators.mjs`)
- [ ] Built site cleanly with `npm run build` and passed `npm run verify` (`verify-dist.mjs`, `verify-simulators.mjs`, `verify-math.py`, `verify-sync.py`)
- [ ] Reference lab suite passes (`AI201_IMPL=solution uv run --with pytest --with numpy pytest labs/ -v`) if any lab files changed
- [ ] Zero bare root-relative asset/route links (all routes respect `/AIFoundations/` base path)
- [ ] Tested in both Light and Dark mode with keyboard navigation
- [ ] Original synthesis only — no copyrighted prose, figures, or verbatim exercises copied from AIMA 4th ed.
