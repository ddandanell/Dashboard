# Decision Thresholds

Define what the lead agent can decide automatically versus what requires explicit approval.

## Auto-Decide
- bug fixes that do not alter architecture
- style and structure cleanup
- internal refactors without behavior change
- documentation and tracking updates
- non-breaking performance improvements

## Must Ask (Yes/No)
- framework change once selected
- auth or database model changes
- deployment platform changes
- major UX direction changes versus approved references
- new paid external services

## Fallback Rule
If repeated attempts fail, clean up the current path before proposing a new implementation path.
