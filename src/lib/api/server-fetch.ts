import { getApiV1BaseUrl } from "@/config/env";
import { ApiError } from "@/lib/api/errors";

interface ServerFetchOptions {
  searchParams?: Record<string, string | undefined | null>;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
}

function buildUrl(path: string, searchParams?: ServerFetchOptions["searchParams"]): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${getApiV1BaseUrl()}${normalizedPath}`);

  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, value);
      }
    }
  }

  return url.toString();
}

export async function serverFetchJson<T>(
  path: string,
  options: ServerFetchOptions = {},
): Promise<T> {
  const response = await fetch(buildUrl(path, options.searchParams), {
    headers: {
      Accept: "application/json",
    },
    cache: options.cache,
    next: options.next,
  });

  if (!response.ok) {
    let details: unknown;

    try {
      details = await response.json();
    } catch {
      details = undefined;
    }

    throw new ApiError({
      code:
        response.status === 404
          ? "not_found"
          : response.status === 401
            ? "unauthorized"
            : response.status === 403
              ? "forbidden"
              : response.status >= 500
                ? "server_error"
                : "unknown",
      status: response.status,
      message: "دریافت اطلاعات از سرور ناموفق بود.",
      details,
    });
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
