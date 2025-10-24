import { ValidationPipe, BadRequestException } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      stopAtFirstError: true,
      exceptionFactory: errors => {
        // Bentuk response yang kamu mau
        const formatted = {
          status: 400,
          message: 'Validasi gagal',
          errors: errors.map(err => ({
            field: err.property,
            messages: Object.values(err.constraints || {})
          })),
          timestamp: new Date().toISOString()
        }

        // 🔥 Penting: lempar HttpException (bukan return)
        throw new BadRequestException(formatted)
      }
    })
  )

  await app.listen(3000)
}
bootstrap()
