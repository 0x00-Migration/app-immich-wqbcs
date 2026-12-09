import * as React from 'react';
import { Link, Section, Text } from 'react-email';
import { ImmichButton } from "./components/button.component.js";
import ImmichLayout from "./components/immich.layout.js";
import { replaceTemplateTags, templatePreview } from "../utils/replace-template-tags.js";
export const WelcomeEmail = ({ baseUrl, displayName, username, password, customTemplate }) => {
    const usableTemplateVariables = {
        displayName,
        username,
        password,
        baseUrl,
    };
    const emailContent = customTemplate ? (replaceTemplateTags(customTemplate, usableTemplateVariables)) : (React.createElement(React.Fragment, null,
        React.createElement(Text, { className: "m-0" },
            "Hey ",
            React.createElement("strong", null, displayName),
            "!"),
        React.createElement(Text, null, "A new account has been created for you."),
        React.createElement(Text, null,
            React.createElement("strong", null, "Username"),
            ": ",
            username,
            password && (React.createElement(React.Fragment, null,
                React.createElement("br", null),
                React.createElement("strong", null, "Password"),
                ": ",
                password)))));
    return (React.createElement(ImmichLayout, { preview: customTemplate
            ? templatePreview(customTemplate, usableTemplateVariables)
            : 'You have been invited to a new Immich instance.' },
        customTemplate && (React.createElement(Text, { className: "m-0" },
            React.createElement("div", { dangerouslySetInnerHTML: { __html: emailContent } }))),
        !customTemplate && emailContent,
        React.createElement(Section, { className: "flex justify-center my-6" },
            React.createElement(ImmichButton, { href: `${baseUrl}/auth/login` }, "Login")),
        React.createElement(Text, { className: "text-xs" },
            "If you cannot click the button use the link below to proceed with first login.",
            React.createElement("br", null),
            React.createElement(Link, { href: baseUrl }, baseUrl))));
};
WelcomeEmail.PreviewProps = {
    baseUrl: 'https://demo.immich.app/auth/login',
    displayName: 'Alan Turing',
    username: 'alanturing@immich.app',
    password: 'mysuperpassword',
};
export default WelcomeEmail;
//# sourceMappingURL=welcome.email.js.map