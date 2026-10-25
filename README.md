# Week 4 practice: Vue components and reactivity

Campus Events, the reference app we build together in practice sessions.
This week it runs on hard-coded data (`src/data/events.ts`).

Requires Node 24 LTS (npm 11).

```bash
npm install
npm run dev     # open http://localhost:5173
npm test        # component tests (Vitest + Vue Test Utils)
npm run check   # type-check .ts and .vue files
```

Work through the TODOs in this order:

1. `src/components/EventCard.vue`: props, emits, computed, v-if, class and attribute bindings
2. `src/components/EventList.vue`: v-model, computed filtering, v-for with keys, passing events up
3. `src/App.vue`: state that changes when you book; bonus: watch + localStorage

You are done when `npm test` passes (15 tests) and `npm run check` shows no errors.
The last App test ("keeps my bookings after a reload") is the bonus.

## Student: Pen Bunnaka
## ID: e20230757

**1. In EventList, what goes wrong if you use the array index as `:key` and the list gets filtered while a card has local state (for example an open details panel)?**

using the array index as `:key` can cause Vue to reuse the wrong component when the list is filtered or reordered. As a result, local state, such as an open details panel, may appear on the wrong event card.using a unique ID like `:key="event.id"` helps Vue track each event.

**2. Why is `visible` a computed and not a function called from the template? What is the difference when you type in the search box?**

A computed property automatically updates when its reactive dependencies, such as `search`, `category`, or `events`, change, and caches its result until those dependencies change. A function called from the template runs again whenever Vue re-renders the component. Using `computed` avoids recalculating the filtered list unnecessarily when its dependencies have not changed.

**3. EventCard emits `book` instead of changing the event directly. Give two reasons.**

First, it keeps `EventCard` reusable because the component only reports that a booking was requested instead of managing the application's booking data itself. Second, it follows Vue's one-way data flow by letting the parent component handle state changes, making the application easier to maintain and debug.

**4. You write `events.value[0].booked++`. The page does not change. Why?**

The page may not update if `events` is a normal, non-reactive array because Vue cannot track changes to it. In our application, `events` is wrapped in `ref()`, so Vue tracks changes to its nested properties, and the template updates automatically. In a Vue component, changes must be made to reactive state for Vue to detect them.

**5. Where does `myBookings` live, and why not in EventCard or EventList?**

`myBookings` lives in `App.vue` because it is shared application state used to calculate the total number of booked seats and persist bookings. `EventCard` only displays an individual event, while `EventList` manages filtering and forwards booking events. Keeping the booking state in the parent makes it easier to manage and share consistently.
