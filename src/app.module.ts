import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TestExampleModule } from './test-example/test-example.module';

@Module({
  imports: [TestExampleModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
