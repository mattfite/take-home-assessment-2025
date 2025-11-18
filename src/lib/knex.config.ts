// src/lib/knex.config.ts

import { Knex } from "knex";
import knex from "knex";

const DB_URL = process.env.DB_URL ?? "postgres://postgres:test@localhost:5432/state_registration_deadlines";

const config: Knex.Config = {
  client: 'pg',
  connection: DB_URL,
};

export const knexConn = knex(config);
