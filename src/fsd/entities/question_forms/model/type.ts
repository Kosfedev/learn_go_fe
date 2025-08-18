import {TQuestion} from "@/fsd/entities/questions";
import {TOption} from "@/fsd/entities/options";

export type TQuestionWithOptionsResponse = {
    data: {
        question: TQuestion,
        options:  TOption[]
    }
}