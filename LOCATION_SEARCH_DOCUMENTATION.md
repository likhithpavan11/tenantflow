# Location-Based Room Search Feature

## Overview

The TenantFlow system now includes comprehensive location-based search functionality that allows tenants to find rooms within a specified radius of their current location or any other location. This feature enhances the user experience by providing proximity-based room discovery.

## Database Changes

### 1. Schema Updates

The `rooms` table has been updated to include latitude and longitude fields:

```sql
-- Added to rooms table
latitude DECIMAL(10, 8),  -- Latitude coordinate for location-based search
longitude DECIMAL(11, 8), -- Longitude coordinate for location-based search
```

### 2. Spatial Indexes

For optimal performance with location-based queries:

```sql
-- Regular index for coordinate lookups
CREATE INDEX idx_rooms_location ON rooms(latitude, longitude);

-- Spatial index for distance calculations (if PostGIS is available)
CREATE INDEX idx_rooms_coordinates ON rooms USING GIST (ll_to_earth(latitude, longitude));
```

### 3. Database Functions

Two PostgreSQL functions have been added for distance calculations:

#### `calculate_distance(lat1, lon1, lat2, lon2)`
Calculates the distance between two points using the Haversine formula.

#### `find_rooms_within_radius(center_lat, center_lon, radius_km)`
Returns rooms within a specified radius of a center point, sorted by distance.

## Backend API Updates

### 1. Enhanced Room Search Endpoint

**Endpoint:** `GET /api/properties/available-rooms`

**New Query Parameters:**
- `latitude` - Center latitude for location-based search
- `longitude` - Center longitude for location-based search  
- `radius` - Search radius in kilometers (default: 10km)

**Example Request:**
```
GET /api/properties/available-rooms?latitude=12.9716&longitude=77.5946&radius=5&minRent=5000&maxRent=15000
```

**Response Format:**
```json
{
  "rooms": [
    {
      "id": "room-uuid",
      "room_number": "101",
      "room_type": "Single",
      "rent_amount": 8000,
      "latitude": 12.9720,
      "longitude": 77.5950,
      "distance_km": 0.8,
      "properties": {
        "name": "Sunshine PG",
        "address": "123 Main Street",
        "city": "Bangalore"
      }
    }
  ],
  "search_center": {
    "latitude": 12.9716,
    "longitude": 77.5946
  },
  "search_radius": 5
}
```

### 2. Room Coordinate Management

**Add Room with Coordinates:**
```
POST /api/properties/add-room/:propertyId
{
  "roomNumber": "101",
  "roomType": "Single",
  "rentAmount": 8000,
  "latitude": 12.9716,
  "longitude": 77.5946
}
```

**Update Room Coordinates:**
```
PUT /api/properties/update-room-coordinates/:roomId
{
  "latitude": 12.9716,
  "longitude": 77.5946
}
```

## Frontend Implementation

### 1. Tenant Search Page

The tenant search page now includes:

#### Location-Based Search Section
- Automatic geolocation detection
- Manual location permission request
- Configurable search radius (5km, 10km, 15km, 25km, 50km)
- "Search Nearby" button for quick location-based search

#### Enhanced Room Cards
- Distance display for location-based searches
- Navigation icon showing proximity
- Sorted results by distance when using location search

#### Geolocation Features
- Automatic location detection on page load
- Fallback to manual city-based search if location is denied
- Location permission retry functionality

### 2. Owner Properties Page

The owner properties page now includes:

#### Coordinate Management
- Edit latitude and longitude for each room
- Visual coordinate display
- Inline editing with validation
- Help text with example coordinates

#### Location Help Section
- Instructions for finding coordinates
- Example coordinates for major cities
- Integration guidance

## Usage Examples

### 1. Tenant Location-Based Search

```javascript
// Search for rooms within 10km of current location
const searchNearby = async () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      const response = await propertiesAPI.searchRoomsNearby(
        latitude, 
        longitude, 
        10, // 10km radius
        { minRent: 5000, maxRent: 15000 } // Additional filters
      );
      setRooms(response.data.rooms);
    });
  }
};
```

### 2. Owner Adding Room with Coordinates

```javascript
// Add room with location coordinates
const addRoom = async (propertyId, roomData) => {
  const response = await propertiesAPI.addRoom(propertyId, {
    roomNumber: "101",
    roomType: "Single",
    rentAmount: 8000,
    latitude: 12.9716,
    longitude: 77.5946
  });
};
```

### 3. Update Room Coordinates

```javascript
// Update existing room coordinates
const updateCoordinates = async (roomId) => {
  await propertiesAPI.updateRoomCoordinates(roomId, {
    latitude: 12.9720,
    longitude: 77.5950
  });
};
```

## Migration Instructions

### For Existing Databases

Run the migration script to add location fields to existing rooms:

```sql
-- Add latitude and longitude columns
ALTER TABLE rooms 
ADD COLUMN latitude DECIMAL(10, 8),
ADD COLUMN longitude DECIMAL(11, 8);

-- Create indexes
CREATE INDEX idx_rooms_location ON rooms(latitude, longitude);

-- Add distance calculation functions
-- (See migration script for complete function definitions)
```

### For New Installations

Use the updated schema.sql file which includes all location-based features.

## Performance Considerations

### 1. Database Optimization
- Spatial indexes for fast distance calculations
- Regular indexes for coordinate lookups
- Efficient Haversine formula implementation

### 2. API Performance
- Cached distance calculations
- Pagination for large result sets
- Fallback mechanisms for spatial function failures

### 3. Frontend Optimization
- Debounced search inputs
- Geolocation caching
- Progressive enhancement (works without location)

## Security Considerations

### 1. Input Validation
- Latitude range: -90 to 90
- Longitude range: -180 to 180
- Radius limits: 1km to 100km
- SQL injection prevention

### 2. Privacy
- Optional location sharing
- Clear permission requests
- No location data storage on client

## Browser Compatibility

### Geolocation API Support
- Modern browsers: Full support
- Older browsers: Graceful degradation to city-based search
- HTTPS required for geolocation in production

### Fallback Strategy
1. Try geolocation API
2. If denied/unsupported, use city-based search
3. Provide manual coordinate input option

## Testing

### 1. Unit Tests
- Distance calculation accuracy
- API endpoint validation
- Coordinate boundary testing

### 2. Integration Tests
- End-to-end location-based search
- Geolocation API integration
- Database function testing

### 3. Manual Testing
- Different radius values
- Various coordinate locations
- Permission scenarios

## Future Enhancements

### 1. Map Integration
- Interactive map for room visualization
- Click-to-search functionality
- Route planning integration

### 2. Advanced Features
- Multiple location search
- Saved location preferences
- Location-based notifications

### 3. Analytics
- Search radius analytics
- Popular location tracking
- Distance-based booking patterns

## Troubleshooting

### Common Issues

1. **Geolocation Not Working**
   - Check HTTPS requirement
   - Verify browser permissions
   - Test with different browsers

2. **Distance Calculations Incorrect**
   - Verify coordinate format
   - Check database function implementation
   - Test with known distances

3. **Performance Issues**
   - Ensure spatial indexes are created
   - Check query execution plans
   - Consider result pagination

### Debug Tools

```javascript
// Debug geolocation
navigator.geolocation.getCurrentPosition(
  (pos) => console.log('Location:', pos.coords),
  (err) => console.error('Geolocation error:', err)
);

// Debug API calls
console.log('Search filters:', searchFilters);
console.log('API response:', response.data);
```

This location-based search feature significantly enhances the TenantFlow system by providing tenants with proximity-based room discovery while giving owners the tools to manage their room locations effectively.
