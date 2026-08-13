# PROJECT-detail.md — Wine Analysis & Sommelier Advisor

## 1. Problem Statement

A skill supporting wine enthusiasts and aspiring sommeliers in systematic wine analysis and tasting, grounded in established oenology (winemaking science) and Court of Master Sommeliers-style structured tasting methodology, and evidence-informed food-and-wine pairing principles.

## 2. Target Users

Describe the primary user personas for this skill (fill in based on real usage once built): e.g., students, professionals, hobbyists, or practitioners in the relevant domain.

## 3. Functional Specification

### 3.1 Core Capabilities

- Apply a structured deductive-tasting methodology (appearance, nose, palate, conclusions)
- Explain terroir factors (soil, climate, aspect) and their influence on grape/wine characteristics
- Explain winemaking-process science (fermentation, malolactic conversion, oak aging, tannin management)
- Support blind-tasting grape-variety and region identification reasoning
- Apply food-and-wine pairing principles (complementary/contrasting pairing, acidity/tannin/fat interactions)
- Explain wine-fault diagnosis (cork taint/TCA, oxidation, volatile acidity, Brettanomyces)
- Support structured wine-service and storage/cellaring guidance

### 3.2 Key Methodologies & Frameworks Applied

- **Court of Master Sommeliers / WSET deductive-tasting methodology**
- **Terroir theory (soil, mesoclimate, viticultural-practice influence on grape composition)**
- **Winemaking chemistry (alcoholic and malolactic fermentation, tannin/oak-extraction science)**
- **Food-and-wine pairing theory (contrast/complement, molecular-interaction principles)**
- **Wine-fault diagnostic chemistry (TCA, oxidation, VA, Brettanomyces)**

Each framework above should be operationalized as a concrete step, checklist, or template inside the skill's SKILL.md and reference files once this scaffold is turned into a runnable skill (see `DEVELOPMENT-TASK-BY-PHASES.md`).

### 3.3 Expected Input

Typical user requests this skill should handle (fill in with real example prompts during development and testing).

### 3.4 Expected Output Format

Define the structured output format(s) this skill should produce (e.g., structured report, checklist, scored recommendation, memo). Align with the methodologies above so outputs are consistent and auditable.

## 4. Out of Scope / Guardrails

General guardrails apply — remain factual, avoid unsupported certainty, and encourage professional consultation where the topic genuinely warrants it.

## 5. Knowledge Base Dependency

This skill's reasoning quality depends on the research foundations catalogued in `SECOND-BRAIN-KNOWLEDGE-PAPER.md`. When building the actual skill (SKILL.md + references/), extract the operational principles from each paper into concrete reference files rather than leaving them as a flat reading list.

## 6. Success Criteria

- Output correctly applies the named methodologies rather than generic reasoning.
- Output is well-structured and consistent across repeated runs on similar inputs.
- Domain-appropriate guardrails/disclaimers are respected in every response.
- Test prompts (see `DEVELOPMENT-TASK-BY-PHASES.md`, Phase 5) produce outputs a subject-matter-competent reviewer would rate as sound.
