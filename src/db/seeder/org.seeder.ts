import { connectDB } from "../config";
import bcrypt from "bcrypt";
import { organisation } from "../models/organisation.entity";

async function seedSuperAdmin() {
  const DataSource = await connectDB();

  const orgRepo = DataSource.getRepository(organisation);

  // Check if super admin already exists
  const existing = await orgRepo.findOneBy({
    email: "tanishqchauhanwins@gmail.com",
  });
  if (existing) {
    console.log("Super admin already exists.");
    await DataSource.destroy();
    return;
  }
  ``;
  const hashedPassword = await bcrypt.hash("Tanishq@123", 10);

  const superAdmin = orgRepo.create({
    first_name: "Tanishq",
    last_name: "Chauhan",
    email: "tanishqchauhanwins@gmail.com",
    password: hashedPassword,
    // Add other required fields if any
  } as any); // Type assertion if needed

  await orgRepo.save(superAdmin);
  console.log("Super admin seeded successfully.");
  await DataSource.destroy();
}

seedSuperAdmin().catch((err) => {
  console.error("Seeding failed:", err);
});
