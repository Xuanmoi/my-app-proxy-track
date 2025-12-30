// app/routes.ts
import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("/test", "routes/apps.test.tsx"),
  route("/analytics", "routes/apps.analytics.tsx"),
] satisfies RouteConfig;