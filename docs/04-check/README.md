# Check Phase

This directory contains verification and quality analysis results.

## Document Types

### Gap Analysis
Compare design vs implementation.

**Template**: Create as `{feature-name}-gap-analysis.md`

Key sections:
- Match rate
- Missing implementations
- Design deviations
- Recommendations

### QA Results
Testing and quality assurance outcomes.

**Template**: Create as `{feature-name}-qa.md`

Key sections:
- Test scenarios
- Pass/Fail status
- Bug reports
- Performance results

### Code Review
Code quality and best practices check.

**Template**: Create as `{feature-name}-review.md`

Key sections:
- Code quality score
- Issues found
- Refactoring suggestions
- Security concerns

## Usage

Run gap analysis:
```bash
/pdca analyze {feature-name}
```

This will compare design documents with actual implementation.
