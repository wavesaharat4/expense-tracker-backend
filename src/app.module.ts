import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config'; // ✅ ต้อง import
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExpensesModule } from './expenses/expenses.module';
import { Expense } from './expenses/expense.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        type: 'mongodb',     
        url: configService.get<string>('MONGO_URI') || 'mongodb://localhost:27017/expense_tracker',
        entities: [Expense],
        synchronize: true,
        useUnifiedTopology: true,
      }),
      inject: [ConfigService],
    }),

    ExpensesModule,
  ],
})
export class AppModule {}