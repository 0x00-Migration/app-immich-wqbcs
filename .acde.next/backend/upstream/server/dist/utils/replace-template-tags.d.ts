export declare const replaceTemplateTags: (template: string, variables: Record<string, string | undefined>, { escapeHtml }?: {
    escapeHtml?: boolean | undefined;
}) => string;
export declare const templatePreview: (template: string, variables: Record<string, string | undefined>) => string;
