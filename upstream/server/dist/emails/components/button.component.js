import React from 'react';
import { Button, Text } from 'react-email';
export const ImmichButton = ({ children, ...props }) => (React.createElement(Button, { ...props, className: "border bg-immich-primary rounded-full no-underline hover:no-underline text-white hover:text-gray-50 font-bold uppercase" },
    React.createElement(Text, { className: "my-3 mx-8" }, children)));
//# sourceMappingURL=button.component.js.map