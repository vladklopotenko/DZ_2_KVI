import { Controller, Get, Post, Patch, Delete, Body, Param, Query, HttpCode } from '@nestjs/common';
import { ApiTags, ApiResponse } from '@nestjs/swagger';
import { ShowingsService } from './showings.service';
@ApiTags('bookings') @Controller('bookings')
export class BookingsController {
 constructor(private readonly service:ShowingsService) {}
 @Get() @ApiResponse({status:200,description:'OK'})
 all() { return this.service.allBookings(); }
 @Delete(':id') @HttpCode(204) @ApiResponse({status:204,description:'No content'}) @ApiResponse({status:404,description:'Not found'})
 cancel(@Param('id') id:string) { return this.service.cancelBooking(id); }
}
