import { Column, Entity, OneToMany } from "typeorm";
import { BaseEntity } from "../../utils/abstract/base.entity";
import { Address } from "./address.entity";
import { Members } from "./members.entity";
import { Providers } from "./providers.entity";

@Entity({ name: "organisation" })
export class organisation extends BaseEntity {
  @Column({ type: "varchar" })
  first_name: string;

  @Column({ type: "varchar" })
  last_name: string;

  @Column({ type: "varchar", unique: true })
  email: string;

  @Column({ type: "varchar", unique: true })
  password: string;

  @OneToMany(() => Address, (address) => address.organisation)
  addresses: Address[];

  @OneToMany(() => Members, (member) => member.organisation)
  members?: Members[];

  @OneToMany(() => Providers, (provider) => provider.organisation)
  providers: Providers[];
}
