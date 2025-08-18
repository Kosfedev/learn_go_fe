import {TQuestion} from "@/fsd/entities/set_forms";
import {EAnswerStatus} from "./constants";

export type TQuestion = {
    id: string,
    text: string,
    questionType: string,
    referenceAnswer: string | null,
    createdAt: string,
    updatedAt: string | null
}

export type TQuestionWithResults = TQuestion & {
    status: EAnswerStatus;
}