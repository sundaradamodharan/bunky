import {
  Controller,
  Get,
  Query,
  UseInterceptors,
  Req,
} from '@nestjs/common';

import { CustomerService } from "../service/customer.service";
import { PaginationInterceptor } from "../../pagination/pagination.interceptor";

import { Roles } from '../../roles/roles.decorator';
import { Role } from '../../roles/roles.enum';

@Controller('customer')
@UseInterceptors(PaginationInterceptor)
export class CustomerController {

  constructor(
    private readonly CustomerService: CustomerService,
  ) {}

  @Get()
  @Roles(Role.CEO, Role.ManagementAnalyst, Role.QATest)
  async getCustomers(
    @Query('page') page: string,
    @Query('pageSize') pageSize: string,
    @Req() req: any,
  ) {

    const pageNumber = Number(page) || 1;
    const size = Number(pageSize) || 10;

    const userRoles = req.user.roles;

    return await this.CustomerService.findAll(
      pageNumber,
      size,
      userRoles,
    );
  }
}
