import { Entity, ObjectIdColumn, Column } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity('expense')
export class Expense {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  title: string;

  @Column()
  amount: number;

  @Column()
  category: string;

  @Column()
  date: Date; 
}