declare module 'react-scroll' {

  import * as React from 'react';

  export type LinkProps = {
    to: string;
    smooth?: boolean;
    spy?: boolean;
    activeClass?: string;
    onClick?: React.MouseEventHandler<HTMLElement>;
    children?: React.ReactNode;
    className?: string;
  };

  export function Link(props: LinkProps): React.ReactElement;
}


