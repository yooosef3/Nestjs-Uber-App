import { Injectable } from '@nestjs/common';
import { DriversService } from 'providers/driver.service';
import _ from 'lodash';
import { ServiceClientActionInputDto, ServiceResponseData } from './dto';
import { AdminsService } from 'providers/admin.service';
import { PassengersService } from 'providers/passenger.service';
import { TripService } from 'providers/trip.service';
@Injectable()
export class SelfActionService {
  constructor(
    private readonly driversService: DriversService,
    private readonly adminsService: AdminsService,
    private readonly passengersService: PassengersService,
    private readonly tripService: TripService,
  ) {}

  async findAndCall(
    data: ServiceClientActionInputDto,
  ): Promise<ServiceResponseData> {
    const providerName = data?.provider || null;
    const actionName = data?.action || null;
    if (!providerName || !actionName)
      throw new Error('err_service_noActionOrProvider');

    let provider: any;
    switch (providerName) {
      case 'DRIVERS':
        provider = this.driversService;
        break;
      case 'ADMINS':
        provider = this.adminsService;
        break;
      case 'PASSENGERS':
        provider = this.passengersService;
        break;
      case 'TRIPS':
        provider = this.tripService;
        break;
      default:
        provider = null;
    }
    if (!provider || !provider[actionName])
      throw new Error('err_service_actionNotFound');

    const response = await provider[actionName](data.query);
    return {
      message: response?.message ?? 'Ok',
      data: response?.data ?? response,
    };
  }
}
