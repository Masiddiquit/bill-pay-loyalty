# Bill-Pay Loyalty Platform - API Documentation

## Authentication

All API requests require authentication via Supabase JWT token (included in cookies by middleware).

### Response Format

All API responses follow this format:

```json
{
  "success": boolean,
  "data": T,           // Present if success = true
  "error": string,     // Error code if success = false
  "message": string,   // Human-readable message
}
```

## Endpoints

### Customers

#### GET /api/customers/lookup
Look up a customer by phone number.

**Query Parameters:**
- `phone` (required): Customer phone number

**Response:**
```json
{
  "success": true,
  "data": {
    "customer": {
      "id": "uuid",
      "master_account_id": "string",
      "phone_number": "string",
      "cycle_number": 1,
      "status": "active"
    },
    "rewards": [
      {
        "id": "uuid",
        "month_number": 1,
        "reward_type": "discount",
        "reward_value": "5",
        "reward_label": "$5 Off",
        "status": "pending"
      }
    ],
    "totalPending": 2
  }
}
```

**Error Codes:**
- `VALIDATION_ERROR` (400): Invalid phone format
- `CUSTOMER_NOT_FOUND` (404): No active customer
- `UNAUTHORIZED` (401): Authentication required

---

### Rewards

#### POST /api/rewards/redeem
Redeem a reward for a customer.

**Request Body:**
```json
{
  "reward_id": "uuid",
  "store_id": "uuid"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "redemption": {
      "id": "uuid",
      "reward_id": "uuid",
      "redeemed_at": "2026-09-01T01:04:04Z",
      "transaction_id": null
    },
    "message": "Reward redeemed successfully"
  }
}
```

**Error Codes:**
- `VALIDATION_ERROR` (400): Invalid reward or store ID
- `FORBIDDEN` (403): User doesn't have access to store
- `NOT_FOUND` (404): Reward not found
- `UNAUTHORIZED` (401): Authentication required

---

## Rate Limiting

Currently no rate limiting. Production should implement:
- 100 requests per minute per IP
- 1000 requests per hour per authenticated user

## Error Handling

All errors include a specific error code for programmatic handling:

| Code | Meaning | HTTP Status |
|------|---------|-------------|
| `VALIDATION_ERROR` | Input validation failed | 400 |
| `UNAUTHORIZED` | Authentication required | 401 |
| `FORBIDDEN` | Permission denied | 403 |
| `NOT_FOUND` | Resource not found | 404 |
| `DUPLICATE_ENTRY` | Resource already exists | 409 |
| `INTERNAL_SERVER_ERROR` | Server error | 500 |

## Security

- All endpoints validate JWT tokens
- User can only access their organization's data
- Managers can only access assigned stores
- Cashiers can only access redemption tools
- All requests are logged for audit purposes

## Pagination

Currently implemented manually. Future versions should use cursor-based pagination:

```json
{
  "success": true,
  "data": {
    "items": [...],
    "cursor": "next_page_cursor",
    "hasMore": true
  }
}
```
