import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BuyerDocument = Buyer & Document;

@Schema({ timestamps: true })
export class Buyer {
  @Prop({ type: Types.ObjectId, required: true, ref: 'Tenant' })
  tenant_id: Types.ObjectId;

  @Prop({ required: true, maxlength: 100 })
  name: string;

  @Prop({ required: true, match: /^[+]?[1-9]\d{1,14}$/ })
  phone: string;

  @Prop({ 
    match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    sparse: true 
  })
  email?: string;

  @Prop({ maxlength: 100 })
  company?: string;

  @Prop()
  website?: string;

  @Prop({ type: [String], default: [] })
  property_types: string[];

  @Prop({
    type: {
      min: { type: Number, min: 0 },
      max: { type: Number, min: 0 }
    }
  })
  price_range?: {
    min: number;
    max: number;
  };

  @Prop({ type: [String], default: [] })
  preferred_locations: string[];

  @Prop()
  investment_criteria?: string;

  @Prop({ 
    enum: ['cash', 'conventional', 'hard_money', 'private_money'],
    default: 'cash'
  })
  funding_type: string;

  @Prop({ 
    enum: ['excellent', 'good', 'fair', 'poor'],
    default: 'good'
  })
  credit_score: string;

  @Prop({ 
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'intermediate'
  })
  experience_level: string;

  @Prop()
  notes?: string;

  @Prop({ type: Number, default: 0 })
  total_deals: number;

  @Prop({ type: Number, default: 0 })
  total_investment: number;

  @Prop({ type: Number, default: 0 })
  average_deal_size: number;

  @Prop({
    type: {
      conversion_rate: { type: Number, min: 0, max: 100 },
      average_response_time: { type: Number, min: 0 },
      deal_velocity: { type: Number, min: 0 },
      roi_percentage: { type: Number, min: 0 }
    },
    default: {
      conversion_rate: 0,
      average_response_time: 0,
      deal_velocity: 0,
      roi_percentage: 0
    }
  })
  performance_metrics: {
    conversion_rate: number;
    average_response_time: number;
    deal_velocity: number;
    roi_percentage: number;
  };

  @Prop({ default: true })
  is_active: boolean;

  @Prop({ default: false })
  is_verified: boolean;

  @Prop()
  last_contacted?: Date;

  @Prop({ type: Number, default: 0 })
  communication_count: number;

  @Prop({ type: Object, default: {} })
  custom_fields: Record<string, any>;
}

export const BuyerSchema = SchemaFactory.createForClass(Buyer);

// Indexes for performance
BuyerSchema.index({ tenant_id: 1, is_active: 1 });
BuyerSchema.index({ tenant_id: 1, phone: 1 });
BuyerSchema.index({ tenant_id: 1, email: 1 });
BuyerSchema.index({ tenant_id: 1, property_types: 1 });
BuyerSchema.index({ tenant_id: 1, 'price_range.min': 1, 'price_range.max': 1 });
BuyerSchema.index({ tenant_id: 1, preferred_locations: 1 });
BuyerSchema.index({ tenant_id: 1, last_contacted: -1 });

// Text search index
BuyerSchema.index({ 
  tenant_id: 1, 
  name: 'text', 
  company: 'text', 
  email: 'text' 
});
