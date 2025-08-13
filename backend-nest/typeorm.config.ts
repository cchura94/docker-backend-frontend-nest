import { DataSource } from "typeorm"

export default new DataSource({
  type: "postgres",
  host: "db_postgres_nest",
  port: 5432,
  username: "postgres",
  password: "admin54321",
  database: "bd_backend_nest_docker",
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
  // migrationsTableName: "migrations_tables",

})