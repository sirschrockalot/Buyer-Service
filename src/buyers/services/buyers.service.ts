import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Buyer, BuyerDocument } from '../schemas/buyer.schema';
import { CreateBuyerDto } from '../dto/create-buyer.dto';
import { UpdateBuyerDto } from '../dto/update-buyer.dto';
import { QueryBuyersDto } from '../dto/query-buyers.dto';
import { BuyerResponseDto, PaginatedBuyersResponseDto } from '../dto/buyer-response.dto';

@Injectable()
export class BuyersService {
  constructor(
    @InjectModel(Buyer.name) private buyerModel: Model<BuyerDocument>,
  ) {}

  async create(createBuyerDto: CreateBuyerDto, tenantId: string): Promise<BuyerResponseDto> {
    const buyer = new this.buyerModel({
      ...createBuyerDto,
      tenant_id: new Types.ObjectId(tenantId),
    });

    const savedBuyer = await buyer.save();
    return this.mapToResponseDto(savedBuyer);
  }

  async findAll(queryDto: QueryBuyersDto, tenantId: string): Promise<PaginatedBuyersResponseDto> {
    const {
      search,
      property_types,
      min_price,
      max_price,
      locations,
      funding_type,
      credit_score,
      experience_level,
      is_active,
      is_verified,
      sort_by = 'created_at',
      sort_order = 'desc',
      page = 1,
      limit = 20,
    } = queryDto;

    // Build filter query
    const filter: any = { tenant_id: new Types.ObjectId(tenantId) };

    // Search filter
    if (search) {
      filter.$text = { $search: search };
    }

    // Property types filter
    if (property_types && property_types.length > 0) {
      filter.property_types = { $in: property_types };
    }

    // Price range filter
    if (min_price !== undefined || max_price !== undefined) {
      filter.price_range = {};
      if (min_price !== undefined) {
        filter.price_range.min = { $gte: min_price };
      }
      if (max_price !== undefined) {
        filter.price_range.max = { $lte: max_price };
      }
    }

    // Locations filter
    if (locations && locations.length > 0) {
      filter.preferred_locations = { $in: locations };
    }

    // Funding type filter
    if (funding_type) {
      filter.funding_type = funding_type;
    }

    // Credit score filter
    if (credit_score) {
      filter.credit_score = credit_score;
    }

    // Experience level filter
    if (experience_level) {
      filter.experience_level = experience_level;
    }

    // Active status filter
    if (is_active !== undefined) {
      filter.is_active = is_active;
    }

    // Verified status filter
    if (is_verified !== undefined) {
      filter.is_verified = is_verified;
    }

    // Build sort object
    const sort: any = {};
    sort[sort_by] = sort_order === 'desc' ? -1 : 1;

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Execute queries
    const [buyers, total] = await Promise.all([
      this.buyerModel
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .exec(),
      this.buyerModel.countDocuments(filter).exec(),
    ]);

    // Calculate pagination metadata
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return {
      data: buyers.map(buyer => this.mapToResponseDto(buyer)),
      total,
      page,
      limit,
      totalPages,
      hasNextPage,
      hasPrevPage,
    };
  }

  async findOne(id: string, tenantId: string): Promise<BuyerResponseDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid buyer ID');
    }

    const buyer = await this.buyerModel.findOne({
      _id: new Types.ObjectId(id),
      tenant_id: new Types.ObjectId(tenantId),
    }).exec();

    if (!buyer) {
      throw new NotFoundException('Buyer not found');
    }

    return this.mapToResponseDto(buyer);
  }

  async update(id: string, updateBuyerDto: UpdateBuyerDto, tenantId: string): Promise<BuyerResponseDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid buyer ID');
    }

    const buyer = await this.buyerModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(id),
        tenant_id: new Types.ObjectId(tenantId),
      },
      { $set: updateBuyerDto },
      { new: true, runValidators: true }
    ).exec();

    if (!buyer) {
      throw new NotFoundException('Buyer not found');
    }

    return this.mapToResponseDto(buyer);
  }

  async remove(id: string, tenantId: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid buyer ID');
    }

    const result = await this.buyerModel.deleteOne({
      _id: new Types.ObjectId(id),
      tenant_id: new Types.ObjectId(tenantId),
    }).exec();

    if (result.deletedCount === 0) {
      throw new NotFoundException('Buyer not found');
    }
  }

  async findByPhone(phone: string, tenantId: string): Promise<BuyerResponseDto | null> {
    const buyer = await this.buyerModel.findOne({
      phone,
      tenant_id: new Types.ObjectId(tenantId),
    }).exec();

    return buyer ? this.mapToResponseDto(buyer) : null;
  }

  async findByEmail(email: string, tenantId: string): Promise<BuyerResponseDto | null> {
    const buyer = await this.buyerModel.findOne({
      email,
      tenant_id: new Types.ObjectId(tenantId),
    }).exec();

    return buyer ? this.mapToResponseDto(buyer) : null;
  }

  async getBuyersStats(tenantId: string): Promise<any> {
    const stats = await this.buyerModel.aggregate([
      { $match: { tenant_id: new Types.ObjectId(tenantId) } },
      {
        $group: {
          _id: null,
          totalBuyers: { $sum: 1 },
          activeBuyers: { $sum: { $cond: ['$is_active', 1, 0] } },
          verifiedBuyers: { $sum: { $cond: ['$is_verified', 1, 0] } },
          totalInvestment: { $sum: '$total_investment' },
          totalDeals: { $sum: '$total_deals' },
          avgDealSize: { $avg: '$average_deal_size' },
        },
      },
    ]);

    const fundingTypeStats = await this.buyerModel.aggregate([
      { $match: { tenant_id: new Types.ObjectId(tenantId) } },
      {
        $group: {
          _id: '$funding_type',
          count: { $sum: 1 },
        },
      },
    ]);

    const experienceLevelStats = await this.buyerModel.aggregate([
      { $match: { tenant_id: new Types.ObjectId(tenantId) } },
      {
        $group: {
          _id: '$experience_level',
          count: { $sum: 1 },
        },
      },
    ]);

    return {
      overview: stats[0] || {
        totalBuyers: 0,
        activeBuyers: 0,
        verifiedBuyers: 0,
        totalInvestment: 0,
        totalDeals: 0,
        avgDealSize: 0,
      },
      fundingTypes: fundingTypeStats,
      experienceLevels: experienceLevelStats,
    };
  }

  async findMatchingBuyers(leadData: any, tenantId: string): Promise<BuyerResponseDto[]> {
    const { property_type, estimated_value, address } = leadData;

    const filter: any = {
      tenant_id: new Types.ObjectId(tenantId),
      is_active: true,
    };

    // Match property type
    if (property_type) {
      filter.property_types = { $in: [property_type] };
    }

    // Match price range
    if (estimated_value) {
      filter.$or = [
        { 'price_range.min': { $lte: estimated_value } },
        { 'price_range.max': { $gte: estimated_value } },
        { price_range: { $exists: false } },
      ];
    }

    // Match location (if address is provided)
    if (address?.state) {
      filter.$or = [
        { preferred_locations: { $in: [address.state] } },
        { preferred_locations: { $size: 0 } }, // Buyers with no location preference
      ];
    }

    const buyers = await this.buyerModel
      .find(filter)
      .sort({ total_deals: -1, 'performance_metrics.conversion_rate': -1 })
      .limit(10)
      .exec();

    return buyers.map(buyer => this.mapToResponseDto(buyer));
  }

  private mapToResponseDto(buyer: BuyerDocument): BuyerResponseDto {
    return {
      _id: buyer._id.toString(),
      tenant_id: buyer.tenant_id.toString(),
      name: buyer.name,
      phone: buyer.phone,
      email: buyer.email,
      company: buyer.company,
      website: buyer.website,
      property_types: buyer.property_types,
      price_range: buyer.price_range,
      preferred_locations: buyer.preferred_locations,
      investment_criteria: buyer.investment_criteria,
      funding_type: buyer.funding_type,
      credit_score: buyer.credit_score,
      experience_level: buyer.experience_level,
      notes: buyer.notes,
      total_deals: buyer.total_deals,
      total_investment: buyer.total_investment,
      average_deal_size: buyer.average_deal_size,
      performance_metrics: buyer.performance_metrics,
      is_active: buyer.is_active,
      is_verified: buyer.is_verified,
      last_contacted: buyer.last_contacted,
      communication_count: buyer.communication_count,
      custom_fields: buyer.custom_fields,
      created_at: buyer.created_at,
      updated_at: buyer.updated_at,
    };
  }
}
