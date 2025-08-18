import {useGetQuestionWithOptions} from "@/fsd/entities/question_forms";
import {OptionsListSingle} from "@/fsd/features/options-list/ui/OptionsList";
import {EQuestionType} from "@/fsd/entities/questions";


export const ActiveQuestion = ({questionId}: {questionId: number}) => {
    // TODO: убрать двойную загрузку страницы за раз (данные верные, но по 2 и более страницы подряд запрашивает)
    const {data: res, isLoading} = useGetQuestionWithOptions(Number(questionId));

    if (isLoading || !res) {
        return null;
    }

    console.log()

    return (
        <div>
            <h2 className="text-xl font-bold text-gray-300">
                {res.data.question.text}
            </h2>
            {res.data.question.questionType === EQuestionType.QUESTION_TYPE_SINGLE && <OptionsListSingle options={res.data.options}/>}
        </div>
    )
}