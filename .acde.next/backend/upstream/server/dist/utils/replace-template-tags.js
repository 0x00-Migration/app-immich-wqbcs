import { escape } from 'lodash-es';
export const replaceTemplateTags = (template, variables, { escapeHtml = true } = {}) => {
    return template.replaceAll(/{(.*?)}/g, (_, key) => {
        const value = variables[key];
        if (!value) {
            return `{${key}}`;
        }
        return escapeHtml ? escape(value) : value;
    });
};
export const templatePreview = (template, variables) => {
    let text = replaceTemplateTags(template, variables, { escapeHtml: false });
    let previous;
    do {
        previous = text;
        text = text.replaceAll(/<[^>]*>/g, '');
    } while (text !== previous);
    return text;
};
//# sourceMappingURL=replace-template-tags.js.map