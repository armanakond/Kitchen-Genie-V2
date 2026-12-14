import { redirect } from "next/navigation";

export default function CookIndex() {
  redirect("/recipes");
}