import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  BadRequestException,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { BuyersService } from './services/buyers.service';
import { CreateBuyerDto } from './dto/create-buyer.dto';
import { UpdateBuyerDto } from './dto/update-buyer.dto';
import { QueryBuyersDto } from './dto/query-buyers.dto';
import { BuyerResponseDto, PaginatedBuyersResponseDto } from './dto/buyer-response.dto';

@ApiTags('Buyers')
@ApiBearerAuth()
@Controller('buyers')
export class BuyersController {
  constructor(private readonly buyersService: BuyersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new buyer' })
  @ApiResponse({ status: 201, description: 'Buyer created successfully', type: BuyerResponseDto })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async create(
    @Body() createBuyerDto: CreateBuyerDto,
    @Query('tenantId') tenantId: string,
  ): Promise<BuyerResponseDto> {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.create(createBuyerDto, tenantId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all buyers with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'Buyers retrieved successfully', type: PaginatedBuyersResponseDto })
  @ApiQuery({ name: 'search', required: false, description: 'Search term for name, company, or email' })
  @ApiQuery({ name: 'property_types', required: false, description: 'Property types to filter by' })
  @ApiQuery({ name: 'min_price', required: false, description: 'Minimum price range' })
  @ApiQuery({ name: 'max_price', required: false, description: 'Maximum price range' })
  @ApiQuery({ name: 'locations', required: false, description: 'Preferred locations to filter by' })
  @ApiQuery({ name: 'funding_type', required: false, description: 'Funding type filter' })
  @ApiQuery({ name: 'credit_score', required: false, description: 'Credit score filter' })
  @ApiQuery({ name: 'experience_level', required: false, description: 'Experience level filter' })
  @ApiQuery({ name: 'is_active', required: false, description: 'Filter by active status' })
  @ApiQuery({ name: 'is_verified', required: false, description: 'Filter by verified status' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field', default: 'created_at' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', default: 'desc' })
  @ApiQuery({ name: 'page', required: false, description: 'Page number', default: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Page size', default: 20 })
  async findAll(
    @Query() queryDto: QueryBuyersDto,
    @Query('tenantId') tenantId: string,
  ): Promise<PaginatedBuyersResponseDto> {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.findAll(queryDto, tenantId);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get buyers statistics' })
  @ApiResponse({ status: 200, description: 'Buyers statistics retrieved successfully' })
  async getStats(@Query('tenantId') tenantId: string) {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.getBuyersStats(tenantId);
  }

  @Get('search/phone/:phone')
  @ApiOperation({ summary: 'Find buyer by phone number' })
  @ApiResponse({ status: 200, description: 'Buyer found', type: BuyerResponseDto })
  @ApiResponse({ status: 404, description: 'Buyer not found' })
  async findByPhone(
    @Param('phone') phone: string,
    @Query('tenantId') tenantId: string,
  ): Promise<BuyerResponseDto | null> {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.findByPhone(phone, tenantId);
  }

  @Get('search/email/:email')
  @ApiOperation({ summary: 'Find buyer by email address' })
  @ApiResponse({ status: 200, description: 'Buyer found', type: BuyerResponseDto })
  @ApiResponse({ status: 404, description: 'Buyer not found' })
  async findByEmail(
    @Param('email') email: string,
    @Query('tenantId') tenantId: string,
  ): Promise<BuyerResponseDto | null> {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.findByEmail(email, tenantId);
  }

  @Post('match')
  @ApiOperation({ summary: 'Find matching buyers for a lead' })
  @ApiResponse({ status: 200, description: 'Matching buyers found', type: [BuyerResponseDto] })
  async findMatchingBuyers(
    @Body() leadData: any,
    @Query('tenantId') tenantId: string,
  ): Promise<BuyerResponseDto[]> {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.findMatchingBuyers(leadData, tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a buyer by ID' })
  @ApiResponse({ status: 200, description: 'Buyer found', type: BuyerResponseDto })
  @ApiResponse({ status: 404, description: 'Buyer not found' })
  async findOne(
    @Param('id') id: string,
    @Query('tenantId') tenantId: string,
  ): Promise<BuyerResponseDto> {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.findOne(id, tenantId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a buyer' })
  @ApiResponse({ status: 200, description: 'Buyer updated successfully', type: BuyerResponseDto })
  @ApiResponse({ status: 404, description: 'Buyer not found' })
  async update(
    @Param('id') id: string,
    @Body() updateBuyerDto: UpdateBuyerDto,
    @Query('tenantId') tenantId: string,
  ): Promise<BuyerResponseDto> {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.update(id, updateBuyerDto, tenantId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a buyer' })
  @ApiResponse({ status: 200, description: 'Buyer deleted successfully' })
  @ApiResponse({ status: 404, description: 'Buyer not found' })
  async remove(
    @Param('id') id: string,
    @Query('tenantId') tenantId: string,
  ): Promise<void> {
    if (!tenantId) {
      throw new BadRequestException('tenantId is required');
    }

    return this.buyersService.remove(id, tenantId);
  }
}
