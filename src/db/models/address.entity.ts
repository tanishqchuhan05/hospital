import { Column, Entity, ManyToMany, ManyToOne } from "typeorm";
import { BaseEntity } from "../../utils/abstract/base.entity";
import { Members } from "./members.entity";
import { Providers } from "./providers.entity";
import { organisation } from "./organisation.entity";

@Entity({ name: "address" })
export class Address extends BaseEntity {
  @Column({ type: "varchar", length: 100 })
  @Column({ nullable: true })
  City: string;

  @Column({ nullable: true })
  Country: string;

  @Column({ nullable: true })
  PostalCode: string;

  @Column({ nullable: true })
  State: string;

  @ManyToOne(() => Providers, (provider) => provider.addresses)
  provider: Providers;

  @ManyToMany(() => Members, (member) => member.addresses)
  member: Members[];

  @ManyToOne(() => organisation, (organisation) => organisation.addresses)
  organisation: organisation;
}
