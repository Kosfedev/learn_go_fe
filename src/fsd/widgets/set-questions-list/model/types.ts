import {EAnswerStatus, TQuestion} from "@/fsd/entities/questions";

export type TQuestionWithResults = TQuestion & {
    status: EAnswerStatus;
}