import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { HttpErrorFilter } from './common/http-exception.filter';
import { AppModule } from './app.module';
async function bootstrap() {
 const app = await NestFactory.create(AppModule);
 app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, transformOptions: { enableImplicitConversion: false } }));
 app.useGlobalFilters(new HttpErrorFilter());
 const config = new DocumentBuilder().setTitle('Cinema API').setVersion('2.0').build();
 SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
 await app.listen(app.get(ConfigService).getOrThrow<number>('PORT'));
}
void bootstrap();
