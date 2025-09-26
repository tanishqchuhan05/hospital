import { Column, Entity, ManyToOne, OneToMany } from "typeorm";
import { BaseEntity } from "../../utils/abstract/base.entity";
import { PointOfContact } from "./pointOfContact.entity";
import { HumanName } from "./humanName.entity";
import { Address } from "./address.entity";
import { organisation } from "./organisation.entity";
import { Role } from "./role.entity";

@Entity("providers")
export class Providers extends BaseEntity {
  @Column({ nullable: true })
  email: string;

  @OneToMany(() => PointOfContact, (pointOfContact) => pointOfContact.provider)
  point_of_contacts: PointOfContact[];

  @Column({ unique: true })
  id: string;

  @OneToMany(() => HumanName, (humanName) => humanName.provider)
  humanNames: HumanName[];

  @OneToMany(() => Address, (address) => address.provider)
  addresses: Address[];

  @ManyToOne(() => organisation, (organisation) => organisation.providers)
  organisation: organisation;

  @OneToMany(() => Role, (role) => role.Providers)
  roles: Role[];
}
