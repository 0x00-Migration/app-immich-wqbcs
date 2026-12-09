import * as React from 'react';
import { WelcomeEmailProps } from "../repositories/email.repository.js";
export declare const WelcomeEmail: {
    ({ baseUrl, displayName, username, password, customTemplate }: WelcomeEmailProps): React.JSX.Element;
    PreviewProps: WelcomeEmailProps;
};
export default WelcomeEmail;
