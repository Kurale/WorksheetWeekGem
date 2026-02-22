# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A standalone HTML/JavaScript web application for generating printable math worksheets for 3rd grade students. The app generates A4-formatted weekly worksheets (6 days: Monday-Saturday) with 3 tasks per day.

## Running the Application

Simply open [index.html](index.html) in a web browser. No build process, dependencies, or server required.

## Architecture

### Single-File Application
The entire application is contained in [index.html](index.html):
- CSS styles (print-optimized A4 layout)
- Generator functions (lines 312-676)
- UI controls for toggling task types
- Worksheet rendering logic

### Task Generator Pattern
Each task type follows this pattern:
```javascript
function generateTaskType() {
    // Returns: { type, html, answer }
}
```

All generators are registered in `generatorConfig` (line 678) with:
- `id`: Checkbox element ID
- `func`: Generator function
- `weight`: Probability weight (higher = more frequent)

### Generator Functions (index.html)

| Function | Lines | Purpose |
|----------|-------|---------|
| `generateColumnMath` | 346-378 | Addition/subtraction in vertical format |
| `generateComparison` | 381-411 | Compare expressions or units (cm, dm, m) |
| `generateEquation` | 414-449 | Simple equations (y + a = b) |
| `generateWordProblem` | 452-468 | Text-based math problems |
| `generateFraction` | 471-499 | Fraction visualization with SVG pie charts |
| `generateCompoundExpression` | 502-622 | Multi-step expressions (a × b + c) |
| `generateMentalMath` | 625-675 | Quick multiplication/division |

### Helper Functions

| Function | Purpose |
|----------|---------|
| `getGrade3Number()` | Generates 2-digit (60%) or 3-digit round numbers (40%) |
| `safeMultiply(a, maxB)` | Returns b such that a × b ≤ 1000 |
| `getEnabledGenerators()` | Builds weighted array of active generators |

### TemplateGen.js

Contains additional modular generators that may be intended for integration:
- `generateGeometry()` - Perimeter/area of grid shapes
- `generateWordProblem()` - Text problems with templates
- `generateTime()` - Clock reading problems with SVG
- `geometrySvg()` - Renders grid-based shapes
- `clockSvg()` - Renders clock faces

Uses different patterns: `buildMultiExampleTask()`, `state.rng()`, `pick()`, `randInt()`.

### Key Design Constraints

- All math results ≤ 1000 (grade 3 appropriate)
- Division always produces integers
- Subtraction always yields positive results
- Print-optimized CSS with `@media print` rules
- Russian language UI and content

### State Management

- `currentWorksheetData` - Stores generated tasks for JSON export
- Answer visibility toggled via `body.show-answers` CSS class
- Checkbox state determines which generators are active
