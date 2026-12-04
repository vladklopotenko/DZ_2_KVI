import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn } from 'typeorm';
import { Showing } from './showing.entity';
import { BookingSeat } from './booking-seat.entity';
@Entity('bookings')
export class Booking {
 @PrimaryGeneratedColumn('uuid') id: string;
 @Column({name:'showing_id',type:'uuid'}) showingId: string;
 @Column({name:'total_price',type:'integer'}) totalPrice: number;
 @CreateDateColumn({name:'created_at',type:'timestamptz'}) createdAt: Date;
 @ManyToOne(()=>Showing,s=>s.bookings,{nullable:false,onDelete:'RESTRICT'}) @JoinColumn({name:'showing_id'}) showing: Showing;
 @OneToMany(()=>BookingSeat,s=>s.booking) seats: BookingSeat[];
}
