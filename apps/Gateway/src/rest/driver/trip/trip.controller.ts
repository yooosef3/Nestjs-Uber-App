import {
  Controller,
  Post,
  Param,
  UseGuards,
  UseFilters,
  UseInterceptors,
  Request,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { DriverAuthGuard } from '../auth/auth.guard';
import { HttpExceptionFilter } from 'src/response/httpException.filter';
import { DriverTripService } from './trip.service';
import { ResponseInterceptor } from 'src/response/response.intercptors';

@ApiTags('Driver:Trip')
@ApiBearerAuth('Authorization')
@Controller('driver/trips')
@UseGuards(DriverAuthGuard)
@UseFilters(HttpExceptionFilter)
@UseInterceptors(ResponseInterceptor)
export class DriverTripController {
  constructor(private readonly tripService: DriverTripService) {}

  @Post(':tripId/accept')
  @ApiOperation({ summary: 'Accept a trip' })
  async acceptTrip(@Param('tripId') tripId: string, @Request() req) {
    return this.tripService.acceptTrip({
      tripId,
      driverId: req.driver.id,
    });
  }

  @Post(':tripId/arrived')
  @ApiOperation({ summary: 'Driver Arrived At Origin' })
  async arrivedTrip(@Param('tripId') tripId: string, @Request() req) {
    return this.tripService.arrivedTrip({
      tripId,
      driverId: req.driver.id,
    });
  }

  @Post(':tripId/start')
  @ApiOperation({ summary: 'start trip (passenger picked up)' })
  async startTrip(@Param('tripId') tripId: string, @Request() req) {
    return this.tripService.startTrip({
      tripId,
      driverId: req.driver.id,
    });
  }

  @Post(':tripId/end')
  @ApiOperation({ summary: 'end trip' })
  async endTrip(@Param('tripId') tripId: string, @Request() req) {
    return this.tripService.endTrip({
      tripId,
      driverId: req.driver.id,
    });
  }
}
