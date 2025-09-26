import { Column, Entity, ManyToOne } from "typeorm";
import { BaseEntity } from "../../utils/abstract/base.entity";
import { Providers } from "./providers.entity";
import { Members } from "./members.entity";

@Entity("point_of_contact")
export class PointOfContact extends BaseEntity {
  @Column({ type: "varchar", length: 15, nullable: true })
  phone_number: string;

  @Column({ type: "varchar", length: 10, nullable: true })
  fax_number: string;

  @Column({ type: "varchar", length: 15, nullable: true })
  mobile_number: string;

  @ManyToOne(() => Providers, (provider) => provider.point_of_contacts)
  provider: Providers;

  @ManyToOne(() => Members, (member) => member.point_of_contacts)
  member: Members;
}
