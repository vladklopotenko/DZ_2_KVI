import { DataSourceOptions } from 'typeorm';
import { Film } from '../films/entities/film.entity';
import { Hall } from '../halls/entities/hall.entity';
import { Showing } from '../showings/entities/showing.entity';
import { Booking } from '../showings/entities/booking.entity';
import { BookingSeat } from '../showings/entities/booking-seat.entity';
import { InitialSchema1760000000000 } from '../migrations/1760000000000-InitialSchema';
import { Environment } from './env';
export function databaseOptions(env: Environment): DataSourceOptions {
 return {type:'postgres',host:env.DB_HOST,port:env.DB_PORT,username:env.DB_USER,password:env.DB_PASSWORD,database:env.DB_NAME,uuidExtension:'pgcrypto',installExtensions:false,synchronize:false,migrationsRun:false,entities:[Film,Hall,Showing,Booking,BookingSeat],migrations:[InitialSchema1760000000000]};
}
