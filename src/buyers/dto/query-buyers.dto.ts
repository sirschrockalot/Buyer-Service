import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber, IsBoolean, IsArray, Min, Max, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';

export class QueryBuyersDto {
  @ApiPropertyOptional({ description: 'Search term for name, company, or email' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Property types to filter by' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  property_types?: string[];

  @ApiPropertyOptional({ description: 'Minimum price range' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  min_price?: number;

  @ApiPropertyOptional({ description: 'Maximum price range' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  max_price?: number;

  @ApiPropertyOptional({ description: 'Preferred locations to filter by' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  locations?: string[];

  @ApiPropertyOptional({ 
    description: 'Funding type filter',
    enum: ['cash', 'conventional', 'hard_money', 'private_money']
  })
  @IsOptional()
  @IsEnum(['cash', 'conventional', 'hard_money', 'private_money'])
  funding_type?: string;

  @ApiPropertyOptional({ 
    description: 'Credit score filter',
    enum: ['excellent', 'good', 'fair', 'poor']
  })
  @IsOptional()
  @IsEnum(['excellent', 'good', 'fair', 'poor'])
  credit_score?: string;

  @ApiPropertyOptional({ 
    description: 'Experience level filter',
    enum: ['beginner', 'intermediate', 'advanced']
  })
  @IsOptional()
  @IsEnum(['beginner', 'intermediate', 'advanced'])
  experience_level?: string;

  @ApiPropertyOptional({ description: 'Filter by active status' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  is_active?: boolean;

  @ApiPropertyOptional({ description: 'Filter by verified status' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  is_verified?: boolean;

  @ApiPropertyOptional({ description: 'Sort field', default: 'created_at' })
  @IsOptional()
  @IsString()
  sort_by?: string;

  @ApiPropertyOptional({ description: 'Sort order', enum: ['asc', 'desc'], default: 'desc' })
  @IsOptional()
  @IsEnum(['asc', 'desc'])
  sort_order?: 'asc' | 'desc';

  @ApiPropertyOptional({ description: 'Page number', minimum: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ 
    description: 'Page size', 
    minimum: 1, 
    maximum: 100, 
    default: 20 
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number;
}
