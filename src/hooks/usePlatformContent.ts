import { useEffect, useState } from 'react';
import { platformRepository } from '../services/platformRepository';
import type { PlatformRepository } from '../services/platformRepository';
import type { PlatformContent } from '../types/platform';

type PlatformContentState =
  | {
      status: 'loading';
      data: null;
      error: null;
    }
  | {
      status: 'ready';
      data: PlatformContent;
      error: null;
    }
  | {
      status: 'error';
      data: null;
      error: string;
    };

export function usePlatformContent(repository: PlatformRepository = platformRepository): PlatformContentState {
  const [state, setState] = useState<PlatformContentState>({
    status: 'loading',
    data: null,
    error: null,
  });

  useEffect(() => {
    let ignore = false;

    setState({ status: 'loading', data: null, error: null });
    repository
      .getPlatformContent()
      .then((data) => {
        if (!ignore) {
          setState({ status: 'ready', data, error: null });
        }
      })
      .catch((error: unknown) => {
        if (!ignore) {
          setState({
            status: 'error',
            data: null,
            error: error instanceof Error ? error.message : '内容加载失败',
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [repository]);

  return state;
}
