import * as React from 'react';
import { Link, Row, Text } from 'react-email';
import ImmichLayout from "./components/immich.layout.js";
export const TestEmail = ({ baseUrl, displayName }) => (React.createElement(ImmichLayout, { preview: "This is a test email from Immich." },
    React.createElement(Text, { className: "m-0" },
        "Hey ",
        React.createElement("strong", null, displayName),
        "!"),
    React.createElement(Text, null, "This is a test email from your Immich Instance!"),
    React.createElement(Row, null,
        React.createElement(Link, { href: baseUrl }, baseUrl))));
TestEmail.PreviewProps = {
    baseUrl: 'https://demo.immich.app',
    displayName: 'Alan Turing',
};
export default TestEmail;
//# sourceMappingURL=test.email.js.map