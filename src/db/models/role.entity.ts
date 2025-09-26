import { Column, Entity, ManyToOne, OneToMany } from "typeorm";
import { BaseEntity } from "../../utils/abstract/base.entity";
import { Providers } from "./providers.entity";

@Entity("roles")
export class Role extends BaseEntity {
  @Column({ unique: true })
  role: string;

  @Column({ type: "boolean", default: false })
  status: boolean;

  @ManyToOne(() => Role, (Providers) => Providers.role)
  Providers: Providers[];
}
