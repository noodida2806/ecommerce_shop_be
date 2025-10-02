import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { BaseEntity } from "./base.entity";

@Entity("users")
export class User extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", nullable: false })
  name!: string;

  @Column({ type: "varchar", unique: true, nullable: false })
  email!: string;

  @Column({ type: "varchar", nullable: false, select: false })
  password!: string;

  @Column({ type: "varchar", nullable: true })
  phoneNumber!: string;

  @Column({ type: "jsonb" })
  address!: Address[];

  @Column({ default: "user" })
  role!: string;

  @Column("text",{ array: true, nullable: true })
  permissions!: string[];

  @Column({ type: "varchar", nullable: true })
  avatar!: string;

  @Column({ nullable: true })
  test?: string;

  @Column({ nullable: true })
  bio!: string;

  @Column({ type: "varchar", nullable: true })
  refreshToken!: string;

  @Column({ type: "varchar", nullable: true })
  resetPasswordToken!: string;

  @Column({ type: "timestamptz", nullable: true })
  resetPasswordExpires!: Date;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;
}

class Address {
  addressType!: string;
  country!: string;
  city!: string;
  ward!: string;
  street!: string;
  zipCode!: string;
}