import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { BuyersService } from '../buyers/services/buyers.service';
import { Buyer } from '../buyers/schemas/buyer.schema';

describe('BuyersService', () => {
  let service: BuyersService;
  let mockBuyerModel: any;

  beforeEach(async () => {
    mockBuyerModel = {
      new: jest.fn(),
      save: jest.fn(),
      find: jest.fn(),
      findOne: jest.fn(),
      findOneAndUpdate: jest.fn(),
      deleteOne: jest.fn(),
      countDocuments: jest.fn(),
      aggregate: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BuyersService,
        {
          provide: getModelToken(Buyer.name),
          useValue: mockBuyerModel,
        },
      ],
    }).compile();

    service = module.get<BuyersService>(BuyersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new buyer', async () => {
      const createBuyerDto = {
        name: 'John Doe',
        phone: '+1234567890',
        email: 'john@example.com',
      };

      const mockBuyer = {
        ...createBuyerDto,
        _id: '507f1f77bcf86cd799439011',
        tenant_id: '507f1f77bcf86cd799439012',
        save: jest.fn().mockResolvedValue({
          ...createBuyerDto,
          _id: '507f1f77bcf86cd799439011',
          tenant_id: '507f1f77bcf86cd799439012',
        }),
      };

      mockBuyerModel.new.mockReturnValue(mockBuyer);

      const result = await service.create(createBuyerDto, '507f1f77bcf86cd799439012');

      expect(mockBuyerModel.new).toHaveBeenCalledWith({
        ...createBuyerDto,
        tenant_id: expect.any(Object),
      });
      expect(mockBuyer.save).toHaveBeenCalled();
      expect(result).toBeDefined();
    });
  });

  describe('findOne', () => {
    it('should find a buyer by ID', async () => {
      const mockBuyer = {
        _id: '507f1f77bcf86cd799439011',
        tenant_id: '507f1f77bcf86cd799439012',
        name: 'John Doe',
        phone: '+1234567890',
        email: 'john@example.com',
      };

      mockBuyerModel.findOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue(mockBuyer),
      });

      const result = await service.findOne('507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012');

      expect(mockBuyerModel.findOne).toHaveBeenCalledWith({
        _id: expect.any(Object),
        tenant_id: expect.any(Object),
      });
      expect(result).toBeDefined();
    });
  });
});
