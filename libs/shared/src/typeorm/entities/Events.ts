import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'events' })
export class EventsEntity {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column()
  title: string;

  @Column({ type: 'datetime' })
  start: Date;

  @Column({ type: 'datetime' })
  end: Date;

  @Column({ default: true })
  allDay: boolean;
}