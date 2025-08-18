export type TSet = {
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
}

export type TFilters = {
    name: string
}

export type TPaginationResponse = {
    offset: number;
    limit: number;
    total: number;
}

export type TSort = {
    sortBy: string;
    sortOrder: string;
}

export type TSetsSearchResponse = {
    data: {
        sets: TSet[]
    };
    meta: {
        filters: TFilters;
        pagination: TPaginationResponse;
        sort: TSort;
    }
}