import { createRouter, createWebHistory, type RouterHistory } from "vue-router";
import { useSessionStore } from "../stores/session";
import EventsPage from "../pages/EventsPage.vue";


declare module "vue-router" {
  interface RouteMeta {
    organiserOnly?: boolean;
  }
}

export const routes = [
  // home/ events list page
  { path: "/",
    name: "events",
    component: ()=>import("../pages/EventsPage.vue")}, 
  // TODO A1: add these routes. Lazy-load each page: component: () => import("../pages/....vue")
  
  //   /events/new    name "event-new"     NewEventPage      meta: { organiserOnly: true }
  // Create a new event (organiser only)

  { path: "/events/new",
    name: "event-new",
    component: () => import("../pages/NewEventPage.vue"),
    meta: { organiserOnly: true }},

  //   /events/:id    name "event-detail"  EventDetailPage   props: true, and only digits: ":id(\\d+)"
  // Event detail (only numeric ids)

  { path: "/events/:id(\\d+)",
    name: "event-detail",
    component:()=> import("../pages/EventDetailPage.vue"),
    props: true},

  //   /my-bookings   name "my-bookings"   MyBookingsPage

  { path: "/my-bookings",
    name:"my-bookings",
    component: () => import("../pages/MyBookingsPage.vue")},

  //   anything else  name "not-found"     NotFoundPage      path: "/:pathMatch(.*)*"
  // 404 -Not found
  { path : "/:pathMatch(.*)*",
    name: "not-found",
    component : ()=>import("../pages/NotFoundPage.vue")}

  // Question: why must "/events/new" come before "/events/:id" if :id had no (\\d+)?

  // Answer: /events/new must come before /events/:id because the dynamic parameter :id can match any string, including "new".
  //  Putting the specific route first ensures Vue Router matches the create-event page instead of the event-detail page.
];

export function makeRouter(history: RouterHistory = createWebHistory()) {
  const router = createRouter({ history, routes });

  // TODO A2: a global guard (router.beforeEach).
  // If the route has meta.organiserOnly and the session is not an organiser,
  // redirect to { name: "events", query: { denied: "1" } }.

  router.beforeEach((to) => {
  const session = useSessionStore();

  // redirect to { name: "events", query: { denied: "1" } }.
  if (to.meta.organiserOnly && session.role !== "organiser") {
    return {
      name: "events",
      query: { denied: "1" },
    };
  }
});
  return router;
}
