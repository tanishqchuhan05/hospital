import { Column, Entity, ManyToOne, OneToMany, OneToOne } from "typeorm";
import { BaseEntity } from "../../utils/abstract/base.entity";
import { PointOfContact } from "./pointOfContact.entity";
import { HumanName } from "./humanName.entity";
import { Address } from "./address.entity";
import { organisation } from "./organisation.entity";

@Entity("members")
export class Members extends BaseEntity {
  @Column({ nullable: true })
  email: string;

  @Column({ unique: true })
  id: string;

  @OneToMany(() => PointOfContact, (pointOfContact) => pointOfContact.provider)
  point_of_contacts: PointOfContact[];

  @OneToOne(() => HumanName, (humanName) => humanName.member)
  humanNames: HumanName[];

  @OneToMany(() => Address, (address) => address.member)
  addresses: Address[];

  @ManyToOne(() => organisation, (organisation) => organisation.members)
  organisation: organisation;
}
