# SwiftShip

A RESTful API for managing shipment creation and tracking. Built with Express.js and TypeScript, featuring comprehensive validation and error handling.

## Overview

SwiftShip is a web service that allows users to create and manage shipments with detailed sender/recipient information, package specifications, and shipping options. The API validates all input data and returns structured responses with tracking numbers and estimated delivery dates.

## Features

- **Shipment Creation**: Create shipments with sender and recipient details
- **Package Management**: Support for various package weights and dimensions
- **Shipping Options**: Multiple priority levels (standard, express, overnight), signature requirement, insurance, and fragile handling
- **Comprehensive Validation**: Client-side input validation with detailed error messages
- **Tracking System**: Automated tracking number generation with estimated delivery calculations
- **RESTful API**: Clean, intuitive API endpoints following REST conventions

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.2
- **Language**: TypeScript 5.9
- **Validation**: express-validator 7.3
- **Testing**: Vitest with Supertest
- **Package Manager**: Yarn 4.9

## Project Structure

```
src/
├── app.ts                 # Express application setup
├── server.ts              # Server entry point
├── middleware/
│   └── validate.ts        # Request validation middleware
├── routes/
│   └── shipment.routes.ts # Shipment API endpoints
├── types/
│   └── shipment.types.ts  # TypeScript interfaces
└── validators/
    └── shipment.validators.ts # Validation rules
tests/
└── shipment.test.ts       # E2E test suite
```

## Installation

```bash
# Install dependencies
yarn install
```

## Running the Project

```bash
# Development (with auto-reload)
yarn dev

# Run tests
yarn test

# Build
yarn build

# Start production server
yarn start
```

## API Endpoints

### Create Shipment

**Endpoint**: `POST /api/shipments`

**Request Body**:

```json
{
  "sender": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-123-4567",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    }
  },
  "recipient": {
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "555-987-6543",
    "address": {
      "street": "456 Elm St",
      "city": "Los Angeles",
      "state": "CA",
      "zip": "90001"
    }
  },
  "package": {
    "weight": 15,
    "dimensions": {
      "length": 12,
      "width": 8,
      "height": 6
    },
    "description": "Electronics shipment"
  },
  "options": {
    "priority": "express",
    "signature": true,
    "insurance": {
      "required": true,
      "value": 5000
    },
    "fragile": false,
    "specialInstructions": "Handle with care"
  }
}
```

**Success Response** (201 Created):

```json
{
  "success": true,
  "message": "Shipment created successfully",
  "data": {
    "trackingNumber": "SWF-1704067200000",
    "estimatedDelivery": "2024-01-03T10:30:00.000Z",
    "sender": {...},
    "recipient": {...},
    "package": {...},
    "options": {...}
  }
}
```

**Error Response** (400 Bad Request):

```json
{
  "success": false,
  "errors": [
    {
      "field": "sender.email",
      "message": "Sender email must be a valid email address"
    }
  ]
}
```

## Validation Rules

### Sender/Recipient

- **Name**: 2-100 characters, required
- **Email**: Valid email format, required
- **Phone**: XXX-XXX-XXXX format, required
- **Street**: 5-200 characters, required
- **City**: 2-100 characters, required
- **State**: 2-letter code (e.g., "NY"), required
- **Zip**: 5-digit or 9-digit format (XXXXX or XXXXX-XXXX), required

### Package

- **Weight**: 1-70 lbs, required
- **Dimensions**: 1-108 inches each (length, width, height), required
- **Description**: 3-500 characters, required

### Options

- **Priority**: "standard" | "express" | "overnight", required
- **Signature**: boolean, required
- **Insurance.required**: boolean, required
- **Insurance.value**: 1-50,000 (only if insurance required), optional
- **Fragile**: boolean, required
- **Special Instructions**: max 300 characters, optional

## Testing

The project includes a comprehensive test suite with 50+ test cases covering:

- Happy path scenarios
- Validation edge cases
- Error handling
- All priority levels and shipping options

Run tests with:

```bash
yarn test
```

## Author

Built as a Web Services course project (Winter 2026).
