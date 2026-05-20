import { platformContent } from '../data/platformContent';
import type { PlatformContent } from '../types/platform';

type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export type PlatformRepository = {
  getPlatformContent: () => Promise<PlatformContent>;
};

export const mockPlatformRepository: PlatformRepository = {
  async getPlatformContent() {
    return platformContent;
  },
};

export function createHttpPlatformRepository(baseUrl: string, fetcher: FetchLike = fetch): PlatformRepository {
  const normalizedBaseUrl = baseUrl.replace(/\/$/, '');

  async function getJson<T>(path: string): Promise<T> {
    const response = await fetcher(`${normalizedBaseUrl}${path}`);

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  }

  return {
    getPlatformContent() {
      return getJson<PlatformContent>('/platform-content');
    },
  };
}

export const platformRepository = mockPlatformRepository;
