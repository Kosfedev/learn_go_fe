"use client";

import {useEffect, useLayoutEffect, useMemo, useRef, useState} from "react";
import {Link} from "@/fsd/shared/ui";


type TSet = {
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
}

type TFilters = {
    name: string
}

type TPaginationRequest = {
    offset: number;
    limit: number;
}

type TPaginationResponse = {
    offset: number;
    limit: number;
    total: number;
}

type TSort = {
    sortBy: string;
    sortOrder: string;
}

type TSetsSearchResponse = {
    data: {
        sets: TSet[]
    };
    meta: {
        filters: TFilters;
        pagination: TPaginationResponse;
        sort: TSort;
    }
}

const LIMIT = 25;
const BE_ENDPOINT = process.env.NEXT_PUBLIC_BE_ENDPOINT;

export default function SetsPage() {
    const [page, setPage] = useState(0);
    const [sets, setSets] = useState<TSet[]>([])
    const [name, setName] = useState("");
    const [load, setLoad] = useState<0 | 1 | 2>(0);
    const [loadTrigger, setLoadTrigger] = useState<boolean>(false);
    const [pagination, setPagination] = useState<TPaginationResponse | null>(null)
    const setEls = useMemo(() =>
            sets.map(({id, name}) => (
                <li key={id} className="m-1">
                    <Link href={`/sets/${id}`} className="text-lg">{name}</Link>
                </li>
            ))
        , [sets])
    const ref = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        if (!ref.current) {
            return
        }

        const observer = new IntersectionObserver(()=>{
            setLoadTrigger(true)
        })

        observer.observe(ref.current)
    }, []);

    useEffect(() => {
        console.log(load, loadTrigger, pagination)
        if (load != 1 && loadTrigger && pagination && +pagination.offset + +pagination.limit < +pagination.total) {
            setLoad(0)
        }
    }, [load, loadTrigger, pagination]);

    useEffect(()=> {
        if (!BE_ENDPOINT || load != 0) {
            return
        }

        const url = new URL(BE_ENDPOINT);
        url.pathname = "api/v1/set/search";
        url.search = `filters.name=${name}&pagination.limit=${LIMIT}&pagination.offset=${page * LIMIT}&sort.sortBy=name&sort.sortOrder=ASC`;

        setLoad(1)
        fetch(url.toString())
            .then(res=>res.json())
            .then((res:TSetsSearchResponse)=> {
                setPage(page +1)
                setSets([...sets,...res.data.sets]);
                setPagination(res.meta.pagination)
                setLoad(2)
                setLoadTrigger(false)
            })
    },[load, name, page, sets])

    return (
        <main className="flex flex-col max-w-full h-screen p-2 bg-gray-800 overflow-y-scroll">
            <h1 className="text-2xl font-bold text-gray-300">
                Список наборов вопросов
            </h1>
            <section className="text-lg font-bold text-gray-300">
                <label htmlFor="search">Поиск по названию:</label>
                <input id="search"
                       className="bg-gray-900 border-1 border-indigo-600"
                       defaultValue={name}
                       onChange={(e)=>setName(e.target.value)}
                />
                <div>
                    <button>По возрастанию</button>
                    <Link href={"/404"} className={'ml-2'}>Добавить</Link>
                </div>
            </section>
            <section className="flex flex-col mt-3">
                <ul>
                    {setEls}
                </ul>
                <div ref={ref}>loader trigger</div>
            </section>
        </main>
    )
}