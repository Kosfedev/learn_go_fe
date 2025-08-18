import {TQuestion} from "@/fsd/entities/questions";
import {TSet} from "@/fsd/entities/sets";

export type TSetFormResponse = {
    data: {
        set: TSet,
        questions: TQuestion[],
    };
}