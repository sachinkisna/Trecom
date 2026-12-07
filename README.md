# Real Estate Marketplace

An open-source real estate marketplace platform for discovering, listing, and managing residential and commercial properties. This project provides a Next.js web application together with an Express and MongoDB API.

> This platform is software only. It is not a real-estate broker or legal, financial, or investment adviser. Listing details should always be verified independently.

## Features

- Browse, filter, and search property listings
- Natural-language property search suggestions
- View property details and real-estate projects
- Register and sign in
- Save favorite properties
- Submit enquiries and property visit requests
- Owners can create and manage listings
- Upload property images through ImageKit

## Tech stack

- **Web:** Next.js 16, React 19, TypeScript, Tailwind CSS
- **API:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Image storage:** ImageKit

## Repository structure

```text
.
├── backend/                 # Express API and MongoDB models
├── src/app/                 # Next.js App Router pages
├── src/components/          # Frontend UI components
├── src/lib/                 # Frontend API and application helpers
├── .env.example             # Frontend environment template
└── backend/.env.example     # Backend environment template
```

## Local development

### Requirements

- Node.js 20.9 or newer
- npm
- MongoDB, running locally or in the cloud
- An ImageKit account and private key for property image uploads

### Install dependencies

From the repository root:

```bash
npm install
npm --prefix backend install
```

### Configure the environment

Create local environment files:

```bash
cp .env.example .env.local
cp backend/.env.example backend/.env
```

Edit `.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Edit `backend/.env`:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/real-estate
JWT_SECRET=replace-with-a-long-random-secret
IMAGEKIT_PRIVATE_KEY=replace-with-your-imagekit-private-key
```

The backend requires `MONGODB_URI`, `JWT_SECRET`, and `IMAGEKIT_PRIVATE_KEY` at startup. Never commit real secrets.

### Start the application

Start the API:

```bash
npm --prefix backend run dev
```

Start the frontend in a second terminal:

```bash
npm run dev
```

- Frontend: http://localhost:3000
- API health check: http://localhost:5000/api/health

## Testing

Run backend search parser tests:

```bash
npm --prefix backend run test:search
```

The API integration test creates and modifies records:

```bash
npm --prefix backend run test:api
```

Use a disposable development database for integration tests.

## Demo data

The seed command deletes existing users, properties, and projects in the configured database before inserting demo records:

```bash
npm --prefix backend run seed
```

Only run it against a disposable development database.

## Contributing

Bug reports, feature requests, documentation, and code contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup and pull-request guidance, and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

This project is licensed under the [MIT License](LICENSE).
