import {EAnswerStatus, TQuestionWithResults} from "@/fsd/entities/questions";

export function SetQuestionsList({questions}:{questions: TQuestionWithResults[]}) {
    return <ul>
        {
            questions.map((question) => (
                <li key={question.id} className="m-1">
                    <Question question={question}/>
                </li>
            ))
        }
    </ul>
}

function Question({question}:{question: TQuestionWithResults}) {
    let icon: {className?: string; content?: string} = {};
    switch (question.status) {
        case EAnswerStatus.CORRECT:
            icon = {
                className: "text-green-700",
                content: "+"
            }
            break;
        case EAnswerStatus.WRONG:
            icon = {
                className: "text-red-700",
                content: "+"
            }
            break;
        case EAnswerStatus.UNANSWERED:
            icon = {
                className: "text-yellow-700",
                content: "?"
            }
            break;
        default:
            break;
    }

    return (
        <div className="flex justify-between items-center">
            <p>{question.text}</p>
            <i className={"flex justify-center items-center flex-shrink-0 w-4 h-4 ml-2 " + (icon.className ?? "")}>{icon.content}</i>
        </div>
    )
}