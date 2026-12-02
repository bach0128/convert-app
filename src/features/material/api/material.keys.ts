import type { MaterialListParams } from '../types';

export const materialKeys = {
  all: ['material'] as const,
  lists: () => [...materialKeys.all, 'list'] as const,
  list: (params: MaterialListParams = {}) =>
    [...materialKeys.lists(), params] as const,
};

export const materialUnitKeys = {
  all: ['material-unit'] as const,
  lists: () => [...materialUnitKeys.all, 'list'] as const,
};

export const materialGroupKeys = {
  all: ['material-group'] as const,
  lists: () => [...materialGroupKeys.all, 'list'] as const,
};
