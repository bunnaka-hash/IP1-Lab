# Explain It

### 1. Is DELETE still idempotent?

Yes, DELETE is still idempotent because idempotent means repeating the same request has the same final effect. The first request deletes the event, and the second request does not change anything because the event is already deleted. The second request returns 404, but the final state is still the same.

### 2. Which program blocks the response when CORS is not configured?

The browser blocks the Vue app from accessing the response because of the CORS security policy. The browser checks whether the API allows requests from the Vue app's origin. Curl can read the response because curl is not a browser and does not enforce CORS.

### 3. Who creates EventsService?

NestJS creates the EventsService through its dependency injection system. It creates the service when the application starts and registers it in the EventsModule. Normally, one instance is created and shared by the controllers and other providers in the same module.

### 4. Which line refuses the booked property?

The `forbidNonWhitelisted: true` option in the ValidationPipe refuses the request because `booked` is not defined in the CreateEventDto. The `whitelist: true` option removes properties that do not have validation decorators. Without `forbidNonWhitelisted`, the booked property would be removed, so the client could not set the booked value.

### 5. Why is the seat-checking rule in BookingsService?

The seat-checking rule is in BookingsService because it is business logic that controls the booking process. The controller should only receive the request and call the service, while the Vue form is not secure because users can send requests directly to the API. The service ensures that every booking request follows the same rule and prevents overbooking.