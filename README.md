# Autochek Backend API [NestJS + TypeORM + SQLite in-memory(sql.js)]

This service provides RESTful APIs for vehicle data ingestion, valuation, loan applications, status updates, and offers.

Tech stack: NestJS, TypeORM, sql.js driver (pure in‑memory SQLite), TypeScript.

## Architecture
  Monolithic architectural design.

## Setup

1. Install dependencies
     npm install

2. Configure env
   - Copy .env.example to .env and set value.
   - Set RAPIDAPI_KEY in environment variable (.env) with the key sent along the submission mail.

3. Run
   - Start server:
     npm run start
   - Dev mode (auto-reload):
     npm run start:dev
   - Seed sample data on startup:
     npm run start:seed

Server runs at http://localhost:3000 with global prefix /api

Swagger docs: http://localhost:3000/api/docs

## Notes on data security
- Secrets are read from environment variables (.env) .
- Validation and global exception handling are enabled.

## Testing (optional)
### Here are quick VIN numbers for test. the system has default milage to be 6000
1. 1HGCM82633A004352  (Honda Accord)
2. 1M8GDM9AXKP042788  (Sample VIN used in docs)
3. 5YJSA1E26FF101307  (Tesla Model S)
4. 5YJ3E1EA7KF317587  (Tesla Model 3)
5. 1N4AL3AP5JC109553  (Nissan Altima)
6. WBA3A9C59DF477420  (BMW 3 Series)
