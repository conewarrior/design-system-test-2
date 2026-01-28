# Design Phase

This directory contains design and architecture specifications.

## Document Types

### API Design
API endpoint specifications and contracts.

**Template**: Create as `{feature-name}-api.md`

Key sections:
- Endpoints
- Request/Response schemas
- Authentication
- Error handling

### Data Schema
Database models and data structures.

**Template**: Create as `{feature-name}-schema.md`

Key sections:
- Entity definitions
- Relationships
- Constraints
- Indexes

### Architecture
System architecture and component design.

**Template**: Create as `{feature-name}-architecture.md`

Key sections:
- Component diagram
- Data flow
- Technology stack
- Infrastructure

## Usage

Create design document:
```bash
/pdca design {feature-name}
```

This will generate design specifications based on the PRD.
