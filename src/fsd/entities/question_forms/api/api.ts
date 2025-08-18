import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { BE_ENDPOINT } from '@/fsd/shared/config';
import {TQuestionWithOptionsResponse} from '../model/type';

export const useGetQuestionWithOptions = (id: number, enabled: boolean = true) => {
    // TODO: разрулить типы более красиво
    return useQuery({
        queryKey: ['get-question-with-options'],
        queryFn: () => fetch(`${BE_ENDPOINT}/api/v1/question_form/with_options/${id}`).then(res => res.json()),
        enabled,
    } as UseQueryOptions<TQuestionWithOptionsResponse>);
};