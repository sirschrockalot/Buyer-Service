import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PriceRangeResponseDto {
  @ApiProperty({ description: 'Minimum price range' })
  min: number;

  @ApiProperty({ description: 'Maximum price range' })
  max: number;
}

export class PerformanceMetricsResponseDto {
  @ApiProperty({ description: 'Conversion rate percentage' })
  conversion_rate: number;

  @ApiProperty({ description: 'Average response time in hours' })
  average_response_time: number;

  @ApiProperty({ description: 'Deal velocity in days' })
  deal_velocity: number;

  @ApiProperty({ description: 'ROI percentage' })
  roi_percentage: number;
}

export class BuyerResponseDto {
  @ApiProperty({ description: 'Buyer ID' })
  _id: string;

  @ApiProperty({ description: 'Tenant ID' })
  tenant_id: string;

  @ApiProperty({ description: 'Buyer name' })
  name: string;

  @ApiProperty({ description: 'Phone number' })
  phone: string;

  @ApiPropertyOptional({ description: 'Email address' })
  email?: string;

  @ApiPropertyOptional({ description: 'Company name' })
  company?: string;

  @ApiPropertyOptional({ description: 'Website URL' })
  website?: string;

  @ApiProperty({ description: 'Property types interested in' })
  property_types: string[];

  @ApiPropertyOptional({ description: 'Price range' })
  price_range?: PriceRangeResponseDto;

  @ApiProperty({ description: 'Preferred locations' })
  preferred_locations: string[];

  @ApiPropertyOptional({ description: 'Investment criteria' })
  investment_criteria?: string;

  @ApiProperty({ description: 'Funding type' })
  funding_type: string;

  @ApiProperty({ description: 'Credit score' })
  credit_score: string;

  @ApiProperty({ description: 'Experience level' })
  experience_level: string;

  @ApiPropertyOptional({ description: 'Notes about the buyer' })
  notes?: string;

  @ApiProperty({ description: 'Total number of deals' })
  total_deals: number;

  @ApiProperty({ description: 'Total investment amount' })
  total_investment: number;

  @ApiProperty({ description: 'Average deal size' })
  average_deal_size: number;

  @ApiProperty({ description: 'Performance metrics' })
  performance_metrics: PerformanceMetricsResponseDto;

  @ApiProperty({ description: 'Whether the buyer is active' })
  is_active: boolean;

  @ApiProperty({ description: 'Whether the buyer is verified' })
  is_verified: boolean;

  @ApiPropertyOptional({ description: 'Last contacted date' })
  last_contacted?: Date;

  @ApiProperty({ description: 'Communication count' })
  communication_count: number;

  @ApiProperty({ description: 'Custom fields' })
  custom_fields: Record<string, any>;

  @ApiProperty({ description: 'Creation date' })
  created_at: Date;

  @ApiProperty({ description: 'Last update date' })
  updated_at: Date;
}

export class PaginatedBuyersResponseDto {
  @ApiProperty({ description: 'Array of buyers', type: [BuyerResponseDto] })
  data: BuyerResponseDto[];

  @ApiProperty({ description: 'Total number of buyers' })
  total: number;

  @ApiProperty({ description: 'Current page number' })
  page: number;

  @ApiProperty({ description: 'Number of items per page' })
  limit: number;

  @ApiProperty({ description: 'Total number of pages' })
  totalPages: number;

  @ApiProperty({ description: 'Whether there is a next page' })
  hasNextPage: boolean;

  @ApiProperty({ description: 'Whether there is a previous page' })
  hasPrevPage: boolean;
}
