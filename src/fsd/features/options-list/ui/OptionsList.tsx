import {TOption} from "@/fsd/entities/options";

export const OptionsListSingle = ({options}: {options: TOption[]}) => {
    return (
        <ul className="flex flex-wrap mt-2">
            {options.map(({id, text, isCorrect}) => (
                <li key={id} className="flex w-6/12 p-3">
                    <button className="flex justify-center items-center w-full p-2 border-1 rounded border-indigo-500 active:border-indigo-700 active:bg-indigo-700 text-center break-words">
                        {text}
                    </button>
                </li>
            ))}
        </ul>
    )
}