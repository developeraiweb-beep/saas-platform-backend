// src/data-source.ts
const { DataSource } = require("typeorm");
const { Website } = require("./websites/entities/website.entity");

const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",          // change if needed
  port: 5432,                 // change if needed
  username: "postgres",   // your DB username
  password: "Ronm@hes-1", // your DB password
  database: "saas_db",   // your DB name
  synchronize: false,         // never use true in production
  logging: false,
  entities: [Website],
  migrations: ["./src/migrations/*.ts"],
  subscribers: [],
});

module.exports = { AppDataSource };