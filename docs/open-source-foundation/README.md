# Real Estate Marketplace

An open-source real estate marketplace platform for discovering, listing, and managing residential and commercial properties. It includes a Next.js web application and an Express/MongoDB API.

## Features

- Property search and natural-language suggestions
- Residential and commercial listings
- Property details and project listings
- User registration and authentication
- Favorite properties
- Enquiries and visit requests
- Listing management for owners
- Image uploads through ImageKit

## Technology

- Next.js 16 and React 19
- TypeScript and Tailwind CSS
- Node.js and Express
- MongoDB and Mongoose
- ImageKit

## Local setup

Install dependencies:

```bash
npm install
npm --prefix backend install
```

Create environment files:

```bash
cp .env.example .env.local
cp backend/.env.example backend/.env
```

Frontend `.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Backend `backend/.env`:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/real-estate
JWT_SECRET=replace-with-a-long-random-secret
IMAGEKIT_PRIVATE_KEY=replace-with-your-imagekit-private-key
```

Run the API and frontend in separate terminals:

```bash
npm --prefix backend run dev
npm run dev
```

Open http://localhost:3000. The API health endpoint is http://localhost:5000/api/health.

## Development guidelines

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidance and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community standards.

## License

Licensed under the [MIT License](LICENSE).
