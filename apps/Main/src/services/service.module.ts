import { Module } from '@nestjs/common';
import { ServiceController } from './service.controller';
import { SelfActionService } from './actions.service';
import { DriversService } from 'providers/driver.service';
import { AdminsService } from 'providers/admin.service';
import { PassengersService } from 'providers/passenger.service';
import { TripService } from 'providers/trip.service';

@Module({
  imports: [],
  controllers: [ServiceController],
  providers: [
    SelfActionService,
    AdminsService,
    PassengersService,
    DriversService,
    TripService,
  ],
})
export class ServiceModule {}
