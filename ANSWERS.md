# Week 7 – Answers

### 1. Why does Booking have an eventId column but Event has no bookingIds column? Where is the “many” side of a 1-N relation stored?

In a one-to-many relationship, the foreign key is stored on the many side. In this case, one event can have many bookings, so each booking stores the `eventId` to identify which event it belongs to. We don't need a `bookingIds` column in Event because Prisma can get the related bookings through the relationship.

### 2. booked repeats information we could compute with COUNT and SUM over bookings. Why keep it, and what must the code do so it never becomes wrong?

We keep the `booked` field because it makes checking available seats faster without calculating the total bookings every time. However, the code must update `booked` whenever a booking is created or deleted. We should use transactions and conditional database updates to make sure the number of booked seats never exceeds the event capacity.

### 3. What is the difference between prisma migrate dev and prisma generate? Which one changes the database?

`prisma migrate dev` creates and applies database migrations based on changes in the Prisma schema. It changes the database structure and keeps a migration history. On the other hand, `prisma generate` only generates the Prisma Client so we can use the updated models and types in our code.

### 4. A page lists 20 events with their bookings. One version runs 1 query, another runs 21. Name the problem and show how include fixes it.

This problem is called the N+1 query problem. It happens when the application first gets 20 events and then sends another query for each event to get its bookings. We can solve it by using `include: { bookings: true }` in Prisma to retrieve events and their bookings together.

### 5. Two students book the last seat at the same moment. Explain step by step why the read-check-update version can sell two seats and why the conditional updateMany cannot.

In the read-check-update version, both students can read the database at the same time and see that one seat is available. Both pass the availability check before either request updates the database, so two bookings may be created. With conditional `updateMany`, the database checks the available capacity and updates the booked seats atomically, so only one request succeeds and the other receives a conflict error (409).