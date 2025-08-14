import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsArray, IsNumber, IsEnum, IsBoolean, ValidateNested, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class PriceRangeDto {
  @ApiProperty({ description: 'Minimum price range', minimum: 0 })
  @IsNumber()
  @Min(0)
  min: number;

  @ApiProperty({ description: 'Maximum price range', minimum: 0 })
  @IsNumber()
  @Min(0)
  max: number;
}

export class PerformanceMetricsDto {
  @ApiPropertyOptional({ description: 'Conversion rate percentage', minimum: 0, maximum: 100 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  conversion_rate?: number;

  @ApiPropertyOptional({ description: 'Average response time in hours', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  average_response_time?: number;

  @ApiPropertyOptional({ description: 'Deal velocity in days', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  deal_velocity?: number;

  @ApiPropertyOptional({ description: 'ROI percentage', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  roi_percentage?: number;
}

export class CreateBuyerDto {
  @ApiProperty({ description: 'Buyer name', maxLength: 100 })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Phone number' })
  @IsString()
  phone: string;

  @ApiPropertyOptional({ description: 'Email address' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ description: 'Company name', maxLength: 100 })
  @IsOptional()
  @IsString()
  company?: string;

  @ApiPropertyOptional({ description: 'Website URL' })
  @IsOptional()
  @IsString()
  website?: string;

  @ApiPropertyOptional({ description: 'Property types interested in' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  property_types?: string[];

  @ApiPropertyOptional({ description: 'Price range', type: PriceRangeDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => PriceRangeDto)
  price_range?: PriceRangeDto;

  @ApiPropertyOptional({ description: 'Preferred locations' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  preferred_locations?: string[];

  @ApiPropertyOptional({ description: 'Investment criteria' })
  @IsOptional()
  @IsString()
  investment_criteria?: string;

  @ApiPropertyOptional({ 
    description: 'Funding type',
    enum: ['cash', 'conventional', 'hard_money', 'private_money']
  })
  @IsOptional()
  @IsEnum(['cash', 'conventional', 'hard_money', 'private_money'])
  funding_type?: string;

  @ApiPropertyOptional({ 
    description: 'Credit score',
    enum: ['excellent', 'good', 'fair', 'poor']
  })
  @IsOptional()
  @IsEnum(['excellent', 'good', 'fair', 'poor'])
  credit_score?: string;

  @ApiPropertyOptional({ 
    description: 'Experience level',
    enum: ['beginner', 'intermediate', 'advanced']
  })
  @IsOptional()
  @IsEnum(['beginner', 'intermediate', 'advanced'])
  experience_level?: string;

  @ApiPropertyOptional({ description: 'Notes about the buyer' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Total number of deals', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  total_deals?: number;

  @ApiPropertyOptional({ description: 'Total investment amount', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  total_investment?: number;

  @ApiPropertyOptional({ description: 'Average deal size', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  average_deal_size?: number;

  @ApiPropertyOptional({ description: 'Performance metrics', type: PerformanceMetricsDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => PerformanceMetricsDto)
  performance_metrics?: PerformanceMetricsDto;

  @ApiPropertyOptional({ description: 'Whether the buyer is active', default: true })
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  @ApiPropertyOptional({ description: 'Whether the buyer is verified', default: false })
  @IsOptional()
  @IsBoolean()
  is_verified?: boolean;

  @ApiPropertyOptional({ description: 'Custom fields' })
  @IsOptional()
  custom_fields?: Record<string, any>;
}
