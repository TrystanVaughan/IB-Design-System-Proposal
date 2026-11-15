# Planning artefacts: IA maps and journey maps

Every multi-step build (more than one page, or a flow that moves a person through more than one page or screen; a single page whose states are only overlays, such as a modal, menu or dialog, does not need them) ships with an information architecture (IA) map and a journey map, generated from one JSON spec before any screens are built.

```
python3 scripts/planmaps.py plan.json out/
python3 scripts/planmaps.py --example > plan.json
```

Outputs: `ia-map.html`, `journey-map.html` (self-contained, tokens inlined, follow Light/Dark), `ia-map.mmd` (Mermaid; paste into FigJam or use generate_diagram), `planning.md` (plain text).

## Spec shape

```
{ "title": "...",
  "ia": { "nodes": [ { "id", "title", "route", "type": "page|section|modal|external|step",
                       "parent", "roles": [..], "components": [..], "note" } ] },
  "journeys": [ { "name", "persona", "goal",
      "stages": [ { "name", "goal", "actions": [..],
                    "touchpoints": [ { "label", "ref": "<node id>", "components": [..] } ],
                    "thinking", "feeling": 1-5, "pain": [..], "opportunities": [..] } ] } ] }
```

## Rules

- Plan first, build second. Every page in the build appears as an IA node; every touchpoint references a node by `ref`.
- Components named in the plan must exist in `REFERENCE.md`. A gap is a finding, not a licence to invent.
- Every desktop page has a mobile pair; do not list them separately, note it once in the IA title.
- External content (Moodle and similar) is an `external` node, and the journey names the moment the user leaves.
- Feeling is 1 (frustrated) to 5 (delighted). Any stage at 1 or 2 needs an opportunity.

Worked example: `docs/examples/northlight-plan.json` and its outputs in `docs/examples/northlight-plan/`.
