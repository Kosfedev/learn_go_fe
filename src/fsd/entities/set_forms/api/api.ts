import queryString from 'query-string';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { BE_ENDPOINT } from '@/fsd/shared/config';
import { TSetsSearchResponse } from '../model/type';

export const useSetsListSearch = (params: { [p: string]: string | number } = {}, enabled: boolean = true) => {
    const paramsString = queryString.stringify(params);

    // TODO: разрулить типы более красиво
    return useQuery({
        queryKey: ['sets-list-search', paramsString],
        queryFn: () => fetch(`${BE_ENDPOINT}/api/v1/set/search?${paramsString}`).then(res => res.json()),
        enabled,
    } as UseQueryOptions<TSetsSearchResponse>);
};