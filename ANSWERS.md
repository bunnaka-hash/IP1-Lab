# Week 5 

### 1. You refresh the browser on `/events/2` and the page loads. Which program answered that request in development, and what must the production server do so it still works after deployment?

In development, the Vite development server answers the request and serves the Vue application. In production, the web server must be configured to serve `index.html` for routes that are not actual files, so Vue Router can handle the URL and display the correct page.

### 2. The guard stops students from opening `/events/new`. Can a student still create an event? How, and what must stop them?

Yes, a student can still try to create an event by sending an HTTP request directly to the API using tools like curl or Postman, without using the frontend. The backend must check the user's role and permissions before allowing the request. Frontend route guards alone cannot provide security.

### 3. EventDetailPage loads its event in a watch on the id with immediate: true, not in onMounted. What bug would onMounted alone cause?

Using only onMounted would load the event when the component is first created. If the route ID changes while reusing the same component, the event would not be fetched again, so the page could display the previous event instead of the new one.

### 4. Why does EventsPage use storeToRefs(store) instead of const { events } = store?

Because destructuring `events` directly from a Pinia store would lose its reactivity. `storeToRefs(store)` converts the store's state and getters into refs, so the component automatically updates when the data changes.

### 5. Booking makes two requests: POST the booking, then PATCH the seat count. What happens to the data if the second one fails? How could the server avoid this?

If the POST request succeeds but the PATCH request fails,the booking will be saved but the event's available seat count will not be updated, causing inconsistent data. The server can avoid this by using a database transaction, which ensures both operations succeed together or both are rolled back.