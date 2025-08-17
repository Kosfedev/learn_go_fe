import NextLink, { LinkProps } from 'next/link';
import React, { PropsWithChildren } from 'react';

export const Link: React.FC<LinkProps & PropsWithChildren & { className?: string; target?: string }> = ({
                                                                                                            className,
                                                                                                            children,
                                                                                                            ...props
                                                                                                        }) => {
    const defaultClassName = 'text-indigo-500 hover:text-indigo-600 active:text-indigo-700';

    return <NextLink className={`${defaultClassName} ${className ?? ''}`} {...props} >{children}</NextLink>;
};
