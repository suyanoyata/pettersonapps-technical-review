import { useQuery } from "@tanstack/react-query";
import { queries } from "~/features/_shared/api";

export const useRecentTags = () => {
  const { data } = useQuery(queries.tasks.list());

  if (!data) return [];

  const tagsList = data.flatMap((task) => task.tags);

  // Return only distinct tags using Set as array
  return Array.from(new Set(tagsList));
};
