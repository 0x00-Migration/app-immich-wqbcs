import * as React from 'react';
interface FutoLayoutProps {
    children: React.ReactNode;
    preview: string;
}
export declare const FutoLayout: {
    ({ children, preview }: FutoLayoutProps): React.JSX.Element;
    PreviewProps: FutoLayoutProps;
};
export default FutoLayout;
