# Buyers Service

A microservice for managing buyers in the Presidential Digs CRM system. This service provides comprehensive buyer management capabilities including CRUD operations, advanced filtering, search, and buyer-lead matching functionality.

## Features

- **CRUD Operations**: Create, read, update, and delete buyers
- **Advanced Filtering**: Filter by property types, price range, locations, funding type, credit score, experience level, and more
- **Search Functionality**: Full-text search across buyer names, companies, and emails
- **Pagination**: Efficient pagination with metadata
- **Buyer-Lead Matching**: Find buyers that match specific lead criteria
- **Statistics**: Get comprehensive buyer statistics and analytics
- **Multi-tenant Support**: Full tenant isolation for data security
- **RESTful API**: Complete REST API with Swagger documentation

## Technology Stack

- **Framework**: NestJS
- **Database**: MongoDB with Mongoose ODM
- **Documentation**: Swagger/OpenAPI
- **Validation**: Class-validator
- **TypeScript**: Full TypeScript support

## API Endpoints

### Core CRUD Operations

- `POST /api/buyers` - Create a new buyer
- `GET /api/buyers` - Get all buyers with filtering and pagination
- `GET /api/buyers/:id` - Get a specific buyer by ID
- `PATCH /api/buyers/:id` - Update a buyer
- `DELETE /api/buyers/:id` - Delete a buyer

### Search and Filtering

- `GET /api/buyers/search/phone/:phone` - Find buyer by phone number
- `GET /api/buyers/search/email/:email` - Find buyer by email address
- `POST /api/buyers/match` - Find matching buyers for a lead

### Analytics

- `GET /api/buyers/stats` - Get buyer statistics

## Query Parameters

The main GET endpoint supports the following query parameters:

- `search` - Search term for name, company, or email
- `property_types` - Array of property types to filter by
- `min_price` - Minimum price range
- `max_price` - Maximum price range
- `locations` - Array of preferred locations
- `funding_type` - Funding type (cash, conventional, hard_money, private_money)
- `credit_score` - Credit score (excellent, good, fair, poor)
- `experience_level` - Experience level (beginner, intermediate, advanced)
- `is_active` - Filter by active status
- `is_verified` - Filter by verified status
- `sort_by` - Sort field (default: created_at)
- `sort_order` - Sort order (asc, desc, default: desc)
- `page` - Page number (default: 1)
- `limit` - Page size (default: 20, max: 100)

## Buyer Schema

```typescript
{
  _id: ObjectId,
  tenant_id: ObjectId,
  name: string,
  phone: string,
  email?: string,
  company?: string,
  website?: string,
  property_types: string[],
  price_range?: {
    min: number,
    max: number
  },
  preferred_locations: string[],
  investment_criteria?: string,
  funding_type: string,
  credit_score: string,
  experience_level: string,
  notes?: string,
  total_deals: number,
  total_investment: number,
  average_deal_size: number,
  performance_metrics: {
    conversion_rate: number,
    average_response_time: number,
    deal_velocity: number,
    roi_percentage: number
  },
  is_active: boolean,
  is_verified: boolean,
  last_contacted?: Date,
  communication_count: number,
  custom_fields: Record<string, any>,
  created_at: Date,
  updated_at: Date
}
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp env.development .env.development.local
# Edit .env.development.local with your configuration
```

3. Start the service:
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## Docker

Build and run with Docker:

```bash
# Build the image
docker build -t buyers-service .

# Run with docker-compose
docker-compose up -d
```

## Environment Variables

- `NODE_ENV` - Environment (development, production)
- `PORT` - Service port (default: 3006)
- `MONGODB_URI` - MongoDB connection string
- `ALLOWED_ORIGINS` - CORS allowed origins
- `API_PREFIX` - API prefix (default: /api/buyers)
- `RATE_LIMIT_TTL` - Rate limiting time window
- `RATE_LIMIT_LIMIT` - Rate limiting request limit

## API Documentation

Once the service is running, visit `http://localhost:3006/docs` for interactive API documentation.

## Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov
```

## Health Check

The service includes a health check endpoint at `GET /health` that returns:

```json
{
  "status": "ok",
  "service": "buyers-service"
}
```

## Multi-tenant Support

All endpoints require a `tenantId` query parameter to ensure proper data isolation. The service automatically filters all queries by tenant ID.

## Performance

- Optimized MongoDB indexes for common query patterns
- Efficient pagination with skip/limit
- Text search indexes for full-text search
- Compound indexes for filtering operations

## Security

- Input validation using class-validator
- Tenant isolation for all operations
- Rate limiting to prevent abuse
- CORS configuration for cross-origin requests

## Integration

This service is designed to integrate with other microservices in the Presidential Digs CRM ecosystem:

- **Auth Service**: For authentication and authorization
- **Leads Service**: For buyer-lead matching
- **Communications Service**: For tracking buyer communications
- **Analytics Service**: For advanced reporting

## Contributing

1. Follow the existing code style and patterns
2. Add tests for new features
3. Update documentation as needed
4. Ensure all tests pass before submitting

## License

MIT License - see LICENSE file for details
