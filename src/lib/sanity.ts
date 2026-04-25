import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./sanity.config";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

// Helper function for building image URLs
export function urlFor(source: any) {
  const { urlForImage } = require("next-sanity");
  return urlForImage(source)
    .projectId(projectId)
    .dataset(dataset)
    .auto("format")
    .fit("max");
}
