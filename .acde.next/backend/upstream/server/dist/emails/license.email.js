import * as React from 'react';
import { Link, Section, Text } from 'react-email';
import { ImmichButton } from "./components/button.component.js";
import FutoLayout from "./components/futo.layout.js";
export const LicenseEmail = () => (React.createElement(FutoLayout, { preview: "Your Immich Server License" },
    React.createElement(Text, null, "Thank you for supporting Immich and open-source software"),
    React.createElement(Text, null,
        "Your ",
        React.createElement("strong", null, "Immich"),
        " key is"),
    React.createElement(Section, { className: "my-2 bg-gray-200 rounded-2xl text-center p-4" },
        React.createElement(Text, { className: "m-0 text-monospace font-bold text-immich-primary" }, '{{LICENSEKEY}}')),
    React.createElement(Text, null, "To activate your instance, you can click the following button or copy and paste the link below to your browser."),
    React.createElement(Section, { className: "flex justify-center my-6" },
        React.createElement(ImmichButton, { href: `https://my.immich.app/link?target=activate_license&licenseKey={{LICENSEKEY}}&activationKey={{ACTIVATIONKEY}}` }, "Activate")),
    React.createElement(Text, { className: "text-center" },
        React.createElement(Link, { className: "text-immich-primary text-sm", href: `https://my.immich.app/link?target=activate_license&licenseKey={{LICENSEKEY}}&activationKey={{ACTIVATIONKEY}}` },
            "https://my.immich.app/link?target=activate_license&licenseKey=",
            '{{LICENSEKEY}}',
            "&activationKey=",
            '{{ACTIVATIONKEY}}'))));
LicenseEmail.PreviewProps = {};
export default LicenseEmail;
//# sourceMappingURL=license.email.js.map