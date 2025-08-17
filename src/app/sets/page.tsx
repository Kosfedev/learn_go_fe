"use client";

import {ChangeEvent, useCallback, useEffect, useMemo, useState} from "react";
import {Link} from "@/fsd/shared/ui";
import {TSet, useSetsListSearch} from "@/fsd/entities/sets";
import {useInView} from "react-intersection-observer";

const DEFAULT_LIMIT = 10;

// TODO: разделить на компоненты
export default function SetsPage() {
    const {ref, inView} = useInView();
    const [page, setPage] = useState(1);
    const [name, setName] = useState("");
    const [sets, setSets] = useState<TSet[]>([]);
    const query = useMemo(()=>{
        return {
            "filters.name": name,
            "pagination.limit": DEFAULT_LIMIT,
            "pagination.offset": DEFAULT_LIMIT * (page - 1),
            "sort.sortBy": "name",
            "sort.sortOrder": "ASC",
        }
    },[name, page])
    // TODO: убрать двойную загрузку страницы за раз (данные верные, но по 2 и более страницы подряд запрашивает)
    const {data: res, isLoading} = useSetsListSearch(query);
    const setEls = useMemo(() => {
        return sets.map(({id, name}) => (
            <li key={id} className="m-1">
                <Link href={`/sets/${id}`} className="text-lg">{name}</Link>
            </li>
        ))
    }, [sets])

    useEffect(() => {
        if (!res?.data.sets) {
            return
        }

        setSets((sets)=> [...sets,...res.data.sets])
    }, [res?.data.sets]);

    useEffect(() => {
        if (!res) {
            return
        }

        const {offset,limit,total} = res?.meta.pagination
        const isMoreToLoad = +offset + +limit < +total;

        if (!isLoading && inView && isMoreToLoad) {
            setPage((page)=> page +1)
        }
    }, [isLoading, inView, res]);

    const handleSearch = useCallback((e: ChangeEvent<HTMLInputElement>)=>{
        setName(e.target.value);
        setSets([])
    },[])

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
                       onChange={handleSearch}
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