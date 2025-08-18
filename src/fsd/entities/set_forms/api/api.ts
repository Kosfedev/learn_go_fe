import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { BE_ENDPOINT } from '@/fsd/shared/config';
import {TSetFormResponse} from '../model/type';

export const useGetSetForm = (id: number, enabled: boolean = true) => {
    // TODO: разрулить типы более красиво
    return useQuery({
        queryKey: ['get-set-form'],
        queryFn: () => fetch(`${BE_ENDPOINT}/api/v1/set_form/${id}`).then(res => res.json()),
        enabled,
    } as UseQueryOptions<TSetFormResponse>);
};