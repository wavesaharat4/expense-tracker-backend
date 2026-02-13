import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Expense } from './expense.entity';
import { CreateExpenseDto } from './create-expense.dto';
import { UpdateExpenseDto } from './update-expense.dto';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private repo: Repository<Expense>,
  ) {}

  findAll(): Promise<Expense[]> {
    return this.repo.find();
  }

  async findOne(id: string): Promise<Expense> {
    const item = await this.repo.findOneBy({ _id: new ObjectId(id) });

    if (!item) throw new NotFoundException('Expense not found');
    return item;
  }

  create(dto: CreateExpenseDto): Promise<Expense> {
    const expense = this.repo.create({
      ...dto,
      date: new Date(dto.date),
    });

    return this.repo.save(expense);
  }

  async update(id: string, dto: UpdateExpenseDto): Promise<Expense> {
    await this.repo.update({ _id: new ObjectId(id) }, dto);

    const updated = await this.findOne(id);
    if (!updated) throw new NotFoundException('Expense not found');

    return updated;
  }

  async remove(id: string): Promise<void> {
    const result = await this.repo.delete({ _id: new ObjectId(id) });

    if (!result.affected) throw new NotFoundException('Expense not found');
  }
}
