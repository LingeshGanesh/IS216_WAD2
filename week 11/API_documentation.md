# API Documentation

## Overview

This document describes the REST API exposed by `server.js`.

- **Base URL:** `http://localhost:8000`
- **Content type:** `application/json`
- **Authentication:** Bearer token authentication is required for protected endpoints.
- **Data storage:** There is no persistent database.
  - Orders are stored in memory and are lost when the server restarts.

## Server Startup

Start the server with Node.js:

```bash
node server.js
```

When started successfully, the API is available at:

```text
http://localhost:8000
```

## Authentication

Protected endpoints require this HTTP header:

```http
Authorization: Bearer fake-token-123
```

Requests without the correct header receive a `401 Unauthorized` response.

---

## Endpoints

### 1. List Products

Returns all products available in the product catalogue.

```http
GET /products
```

#### Authentication

Not required.

#### Successful response

**Status:** `200 OK`

```json
[
  {
    "id": 1,
    "title": "Notebook",
    "price": 3.5,
    "description": "A5 lined notebook for class notes."
  },
  {
    "id": 2,
    "title": "Pen",
    "price": 1.2,
    "description": "Smooth gel pen (0.5mm)."
  }
]
```

The actual response contains all six products defined in `server.js`.

#### Product object

| Field | Type | Description |
|---|---|---|
| `id` | number | Unique product identifier. |
| `title` | string | Product name. |
| `price` | number | Product price. |
| `description` | string | Product description. |

---

### 2. Login

Performs a simplified login and returns a fixed token. The password is not checked; any password is accepted as long as a username (any value) is provided.

```http
POST /login
Content-Type: application/json
```

#### Request body

```json
{
  "username": "alice",
  "password": "example-password"
}
```

| Field | Type | Required | Description |
|---|---|---:|---|
| `username` | string | Yes | Username to include in the login response. |
| `password` | string | No | Accepted but not validated. |

#### Successful response

**Status:** `200 OK`

```json
{
  "token": "fake-token-123",
  "username": "alice"
}
```

#### Error response

If `username` is missing or empty:

**Status:** `400 Bad Request`

```json
{
  "error": "username required"
}
```

---

### 3. Checkout

Validates that the request is authenticated and that the cart contains at least one item. This endpoint returns a generated order ID but does not save the order in the `orders` array.

```http
POST /checkout
Authorization: Bearer fake-token-123
Content-Type: application/json
```

#### Request body

```json
{
  "items": [
    {
      "id": 1,
      "title": "Notebook",
      "price": 3.5,
      "qty": 2
    }
  ]
}
```

The endpoint requires `items` to be a non-empty array. Item fields are not otherwise validated by this endpoint.

#### Successful response

**Status:** `200 OK`

```json
{
  "message": "Checkout ok",
  "orderId": 48291
}
```

`orderId` is a randomly generated integer between `0` and `99999`.

#### Error responses

Missing or invalid authentication:

**Status:** `401 Unauthorized`

```json
{
  "error": "Unauthorized"
}
```

Missing, non-array, or empty `items`:

**Status:** `400 Bad Request`

```json
{
  "error": "Cart is empty"
}
```

---

### 4. Create Order

Creates an order and stores it in memory. Newly created orders are placed at the beginning of the order list.

```http
POST /orders
Authorization: Bearer fake-token-123
Content-Type: application/json
```

#### Request body

```json
{
  "items": [
    {
      "id": 3,
      "title": "Backpack",
      "price": 29.9,
      "qty": 1
    },
    {
      "id": 2,
      "title": "Pen",
      "price": 1.2,
      "qty": 2
    }
  ]
}
```

The endpoint requires `items` to be a non-empty array. Each item is expected to contain at least:

| Field | Type | Description |
|---|---|---|
| `id` | number | Product identifier. |
| `title` | string | Product name. |
| `price` | number | Unit price used in the total calculation. |
| `qty` | number | Quantity ordered. |

#### Total calculation

The order total is calculated as:

```text
sum(item.price × item.qty)
```

#### Successful response

**Status:** `201 Created`

```json
{
  "id": 1,
  "createdAt": "2026-10-22T13:51:11.000Z",
  "items": [
    {
      "id": 3,
      "title": "Backpack",
      "price": 29.9,
      "qty": 1
    },
    {
      "id": 2,
      "title": "Pen",
      "price": 1.2,
      "qty": 2
    }
  ],
  "total": 32.3
}
```

#### Error responses

Missing or invalid authentication:

**Status:** `401 Unauthorized`

```json
{
  "error": "Unauthorized"
}
```

Missing, non-array, or empty `items`:

**Status:** `400 Bad Request`

```json
{
  "error": "Cart is empty"
}
```

#### Order object

| Field | Type | Description |
|---|---|---|
| `id` | number | Sequential order identifier. |
| `createdAt` | string | Order creation time in ISO 8601 format. |
| `items` | array | Items submitted in the request. |
| `total` | number | Calculated order total. |

---

### 5. List Orders

Returns all orders currently stored in memory. Orders are returned newest first.

```http
GET /orders
Authorization: Bearer fake-token-123
```

#### Successful response

**Status:** `200 OK`

```json
[
  {
    "id": 1,
    "createdAt": "2026-10-22T13:51:11.000Z",
    "items": [
      {
        "id": 3,
        "title": "Backpack",
        "price": 29.9,
        "qty": 1
      }
    ],
    "total": 29.9
  }
]
```

If no orders have been created since the server started, the response is:

```json
[]
```

#### Error response

Missing or invalid authentication:

**Status:** `401 Unauthorized`

```json
{
  "error": "Unauthorized"
}
```

---

