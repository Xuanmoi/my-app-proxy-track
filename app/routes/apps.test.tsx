// app/routes/apps.track.tsx
import type { LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";

// Shopify App Proxy 会自动传递这些查询参数
export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  
  // Shopify App Proxy 自动添加的参数
  const shop = url.searchParams.get("shop") || undefined;
  const logged_in_customer_id = url.searchParams.get("logged_in_customer_id") || undefined;
  const path_prefix = url.searchParams.get("path_prefix") || undefined;
  
  // 你的自定义参数
  const event = url.searchParams.get("event") || "page_view";
  
  // 这里可以做埋点记录逻辑
  console.log("Shopify App Proxy Track:", {
    shop,
    logged_in_customer_id,
    path_prefix,
    event,
  });
  
  return {
    shop,
    logged_in_customer_id,
    path_prefix,
    event,
  };
}

export default function Track() {
  const { shop, logged_in_customer_id, event } = useLoaderData<typeof loader>();
  
  return (
    <div style={{ padding: "20px" }}>
      <h1>前台埋点页面（React 渲染）</h1>
      <p>店铺：{shop || "未知"}</p>
      <p>顾客 ID：{logged_in_customer_id || "未登录"}</p>
      <p>事件：{event || "未指定"}</p>
    </div>
  );
}