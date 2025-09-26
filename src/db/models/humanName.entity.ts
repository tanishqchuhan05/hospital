import { Column, Entity, ManyToOne } from "typeorm";
import { BaseEntity } from "../../utils/abstract/base.entity";
import { Providers } from "./providers.entity";
import { Members } from "./members.entity";

@Entity({ name: "humanName" })
export class HumanName extends BaseEntity {
  @Column({ type: "varchar", length: 100 })
  firstName: string;

  @Column({ type: "varchar", length: 100, nullable: true })
  lastName: string;

  @ManyToOne(() => Providers, (provider) => provider.humanNames)
  provider: Providers;

  @ManyToOne(() => Members, (member) => member.humanNames)
  member: Members;
}
