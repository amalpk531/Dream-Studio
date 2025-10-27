import { Module } from '@nestjs/common';
import { TestExampleService } from './test-example.service';
import { TestExampleController } from './test-example.controller';

@Module({
  providers: [TestExampleService],
  controllers: [TestExampleController]
})
export class TestExampleModule {}
