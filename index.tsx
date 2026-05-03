import { createFileRoute } from "@tanstack/react-router";
import { RestaurantHome } from "@/components/restaurant-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "New Little China Restaurant Karachi" },
      {
        name: "description",
        content:
          "New Little China Restaurant in Karachi for Chinese dining, delivery, takeout, family dinners, and celebrations on Tariq Road.",
      },
      { property: "og:title", content: "New Little China Restaurant Karachi" },
      {
        property: "og:description",
        content:
          "Explore New Little China Restaurant on Tariq Road in Karachi with menu highlights, reviews, dining options, and visit details.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <RestaurantHome />;
}
