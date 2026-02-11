import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Customer } from '../schema/customer.schema';

@Injectable()
export class CustomerService {

  constructor(
    @InjectModel(Customer.name)
    private customerModel: Model<Customer>,
  ) {}

  async findAll(
  page = 1,
  pageSize = 10,
  userRoles: string[] = [],
) {

  const skip = (page - 1) * pageSize;

  //jobTitle mapping
  let allowedTitles: string[] = [];

  if (userRoles.includes("Ceo")) {
    //see everything
    allowedTitles = [];
  }

  else if (userRoles.includes("Management Analyst")) {
    allowedTitles = ["Analyst", "Tester"];
  }

  else if (userRoles.includes("Qa Test")) {
    allowedTitles = ["Tester"];
  }

  // Conditional match stage
  const matchStage =
    allowedTitles.length > 0
      ? [{ $match: { jobTitle: { $in: allowedTitles } } }]
      : [];

  const result = await this.customerModel.aggregate([
    ...matchStage,

    { $sort: { companyName: 1 } },

    {
      $facet: {
        data: [
          { $skip: skip },
          { $limit: pageSize },

          {
            $project: {
              contactName: 1,
              companyName: 1,
              email: 1,
              phoneNo: 1,
              jobTitle: 1,
            },
          },
        ],

        totalcount: [{ $count: 'count' }],
      },
    },
  ]);

  return {
    data: result[0].data,
    total: result[0].totalcount[0]?.count || 0,
    page,
    pageSize,
  };
}
}
