import { plainToInstance, Transform } from 'class-transformer';
import { IsInt, IsString, IsNotEmpty, Min, Max, validateSync } from 'class-validator';
export class Environment {
 @Transform(({value})=>typeof value==='string' && /^\d+$/.test(value)?Number(value):value) @IsInt() @Min(1) @Max(65535) PORT=3000;
 @IsString() @IsNotEmpty() DB_HOST: string;
 @Transform(({value})=>typeof value==='string' && /^\d+$/.test(value)?Number(value):value) @IsInt() @Min(1) @Max(65535) DB_PORT: number;
 @IsString() @IsNotEmpty() DB_USER: string;
 @IsString() @IsNotEmpty() DB_PASSWORD: string;
 @IsString() @IsNotEmpty() DB_NAME: string;
}
export function validateEnv(raw: Record<string,unknown>): Environment {
 const env=plainToInstance(Environment,raw);
 const errors=validateSync(env,{whitelist:true});
 if(errors.length) throw new Error('Invalid configuration: '+errors.map(e=>e.property).join(', '));
 return env;
}
