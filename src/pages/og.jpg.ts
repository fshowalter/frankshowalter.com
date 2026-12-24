import type { APIRoute } from "astro";

import { createHomeOpenGraphImageResponse } from "~/features/home/createHomeOpenGraphImageResponse";

export const GET: APIRoute = async function get() {
  return createHomeOpenGraphImageResponse();
};
