"use client";

import {useGetSetForm} from "@/fsd/entities/set_forms";
import {useParams} from "next/navigation";
import {useMemo, useState} from "react";
import {ActiveQuestion} from "@/fsd/widgets/active-question";
import {EAnswerStatus, TQuestion, TQuestionWithResults} from "@/fsd/entities/questions";
import {SetQuestionsList} from "@/fsd/widgets/set-questions-list";
import {Button} from "@/fsd/shared/ui";

enum ESetTestStatus {
    IDLE,
    ACTIVE,
    DONE
}

// TODO: разделить на компоненты
export default function SetWithQuestionsPage() {
    const {setId} = useParams<{ setId: string }>();
    const [status, setStatus] = useState<ESetTestStatus>(ESetTestStatus.IDLE);
    // TODO: убрать двойную загрузку страницы за раз (данные верные, но по 2 и более страницы подряд запрашивает)
    const {data: res, isLoading} = useGetSetForm(Number(setId));
    const questionsWithResults = useMemo<TQuestionWithResults[]>(()=>{
        if (!res?.data.questions) {
            return [];
        }

        return res.data.questions.map((question: TQuestion) => ({...question, status: EAnswerStatus.IDLE}));
    },[res?.data.questions])

    if (isLoading || !res) {
        return "Загрузка..."
    }

    return (
        <main className="flex flex-col items-start max-w-full h-screen p-2 bg-gray-800 overflow-y-scroll">
            <h1 className="text-2xl font-bold text-gray-300">
                {res.data.set.name}
            </h1>
            <div className="mt-2">
                {status === ESetTestStatus.IDLE && <Button buttonType="secondary" onClick={()=>setStatus(ESetTestStatus.ACTIVE)} >НАЧАТЬ</Button>}
                {status === ESetTestStatus.ACTIVE && <Button buttonType="secondary" onClick={()=>setStatus(ESetTestStatus.DONE)} >ЗАКОНЧИТЬ</Button>}
            </div>
            <section className="flex flex-col mt-4">
                {status === ESetTestStatus.IDLE && <SetQuestionsList questions={questionsWithResults} />}
                {status === ESetTestStatus.ACTIVE && <ActiveQuestion questionId={Number(res.data.questions[0].id)}/>}
            </section>
        </main>
    )
}