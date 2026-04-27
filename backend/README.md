# Spellbound Backend

Local MongoDB is configured by default.

## Local Mongo setup (MongoDB Compass)

- Ensure local MongoDB server is running on port `27017`
- Use URI: `mongodb://127.0.0.1:27017/spellbound`
- Copy `.env.example` to `.env` and keep `MONGODB_URI` as local URI

## Start

```bash
npm install
npm run seed
npm run dev
```

This seeds an admin user from `.env` and starts API on `http://localhost:5000`.
