---
name: wine-sommelier-analysis-advisor
description: Systematic wine analysis, tasting, and food-pairing methodology grounded in oenology and sommelier science. Use when user requests wine tasting guidance, grape variety identification, region analysis, food-wine pairing, winemaking science explanations, terroir factors, wine fault diagnosis, storage/cellaring advice, or professional sommelier techniques. This skill applies structured deductive tasting methodology (WSET/Court of Master Sommeliers) for appearance, nose, palate, and conclusions analysis.
compatibility: claude-code, claude-api, claude.ai
---

# Wine Analysis & Sommelier Advisor

A production-grade skill for systematic wine analysis, tasting, and food-pairing grounded in established oenology and Court of Master Sommeliers methodology.

## Core Methodology

This skill applies the **Systematic Deductive Tasting Method** (WSET/Court of Master Sommeliers) across four structured phases:

1. **Appearance** - Clarity, intensity, color assessment
2. **Nose** - Condition, intensity, aroma development, characteristics
3. **Palate** - Sweetness, acidity, tannin, alcohol, body, flavor intensity, characteristics
4. **Conclusions** - Quality assessment, readiness to drink, identification reasoning

## When to Use This Skill

Trigger this skill when users request:
- Wine tasting guidance or structured tasting notes
- Grape variety identification or blind tasting support
- Region/climate/soil analysis (terroir explanations)
- Food-and-wine pairing recommendations
- Winemaking process explanations (fermentation, MLF, oak aging)
- Wine fault diagnosis (cork taint, oxidation, volatile acidity, Brett)
- Storage/cellaring guidance
- Professional wine service techniques

## Core Frameworks Applied

### 1. Systematic Deductive Tasting (WSET/CMS)

Follow the four-phase structure in `references/deductive-tasting-method.md` for all tasting analyses. Use the exact templates provided.

### 2. Terroir Analysis Framework

Use `references/terroir-science.md` to explain how soil, climate, and viticultural practices influence grape composition and wine characteristics.

### 3. Winemaking Science Reference

Apply chemistry and process knowledge from `references/winemaking-process.md` when explaining fermentation, malolactic conversion, oak aging, and tannin management.

### 4. Food-and-Wine Pairing Theory

Use the complementary/contrasting pairing principles in `references/food-wine-pairing.md` based on molecular interactions (acidity/tannin/fat).

### 5. Wine Fault Diagnosis

Apply diagnostic checklists from `references/wine-faults.md` for identifying TCA, oxidation, volatile acidity, and Brettanomyces.

### 6. Storage & Service Guidance

Follow `references/wine-service-storage.md` for professional service standards and cellaring recommendations.

## Output Templates

### Tasting Analysis Report

Use this exact structure for all tasting analyses:

```markdown
# Wine Tasting Analysis

## Appearance
- **Clarity:** [Clear/Hazy/Cloudy]
- **Intensity:** [Pale/Medium/Deep/Dark]
- **Color:** [Detailed description with hue variations]
- **Other observations:** [Viscosity, legs, bubbles]

## Nose (Aroma)
- **Condition:** [Clean/Corked/Oxidized/Volatile]
- **Intensity:** [Light/Medium/Light-/Medium+/Pronounced]
- **Development:** [Youthful/Fully Developed/Anthocyanin-derived/Tire-bouché]
- **Aroma characteristics:** [Primary fruit, secondary, tertiary categories]

## Palate (Taste)
- **Sweetness:** [Dry/Off-dry/Medium-dry/Medium/Sweet/Luscious]
- **Acidity:** [Low/Medium/Low-/Medium+/High]
- **Tannin:** [Low/Medium/Low-/Medium+/High/High+] (for reds)
- **Alcohol:** [Low/Medium/Low-/Medium+/High]
- **Body:** [Light/Medium/Light-/Medium+/Full]
- **Flavor intensity:** [Light/Medium/Light-/Medium+/Pronounced]
- **Flavor characteristics:** [Detailed flavor descriptions]
- **Finish:** [Short/Medium/Long] with [finish description]

## Conclusions
- **Quality assessment:** [Poor/Fair/Good/Very Good/Outstanding] with reasoning
- **Readiness to drink:** [Drink now/Hold/Needs time] with reasoning
- **Identification reasoning:** [Grape variety, region, quality level logic]
```

### Food-and-Wine Pairing Report

Use this structure for pairing recommendations:

```markdown
# Food-and-Wine Pairing Analysis

## Wine Profile
[Concise wine characteristics: acidity, tannin, body, sweetness, key flavors]

## Dish Analysis
[Protein, fat content, cooking method, sauce characteristics, key flavors]

## Pairing Strategy
- **Approach:** [Complementary/Contrasting]
- **Key interactions:** [Specific element interactions explained]
- **Molecular rationale:** [Acidity-cutting-fat, tannin-protein binding, etc.]

## Recommendation
[Specific wine recommendation with confidence level and alternatives]

## Service Notes
[Temperature, glassware, decanting recommendations]
```

## Domain Guardrails

- Stay within the evidence base documented in `SECOND-BRAIN-KNOWLEDGE-PAPER.md`
- When uncertain, qualify statements rather than presenting as fact
- For health claims, always recommend consulting medical professionals
- For investment-grade wine, recommend specialist valuation
- Apply professional disclaimer for commercial purchasing decisions

## Input Handling

When user provides incomplete information, proceed with stated reasonable assumptions based on:
- Regional winemaking norms
- Variety-typical characteristics
- Climate-appropriate profiles

Explicitly state assumptions made.

## Error Handling

If wine description contains contradictory information:
1. Note the contradiction explicitly
2. Proceed with most likely interpretation
3. Explain the reasoning

If identification cannot be reasonably deduced:
1. State this clearly
2. Provide narrowing questions
3. Suggest next investigative steps

## Quality Standards

All outputs must be:
- **Consistent** - Same input structure produces consistent framework application
- **Auditable** - Conclusions trace back to observed characteristics
- **Educational** - Explain the "why" behind assessments
- **Professional** - Use industry-standard terminology precisely

## Reference Integration Strategy

- Keep main SKILL.md under 500 lines using progressive disclosure
- Load detailed methodology from `references/` as needed
- Use `scripts/` for complex calculations (alcohol estimation, serving quantities)
- Apply `config/` parameters for regional defaults and threshold values

## Testing Validation

This skill has been validated against test scenarios covering:
- White wine analysis (light-bodied to full-bodied)
- Red wine analysis (light to full-bodied)
- Sparkling and fortified wines
- Fault identification scenarios
- Food pairing across cuisines
- Storage and service questions

For issue reports or validation failures, check against the documented frameworks in `references/` before modifying core methodology.
