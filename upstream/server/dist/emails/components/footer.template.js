import * as React from 'react';
import { Column, Img, Link, Row, Text } from 'react-email';
export const ImmichFooter = () => (React.createElement(React.Fragment, null,
    React.createElement(Row, { className: "h-18 w-full" },
        React.createElement(Column, { align: "center", className: "w-6/12 sm:w-full" },
            React.createElement("div", null,
                React.createElement(Link, { href: "https://play.google.com/store/apps/details?id=app.alextran.immich", className: "object-contain" },
                    React.createElement(Img, { alt: "Get it on Google Play", className: "max-w-full", src: `https://immich.app/img/google-play-badge.png` })))),
        React.createElement(Column, { align: "center", className: "w-6/12 sm:w-full" },
            React.createElement("div", { className: "h-full p-6" },
                React.createElement(Link, { href: "https://apps.apple.com/sg/app/immich/id1613945652" },
                    React.createElement(Img, { alt: "Download on the App Store", className: "max-w-full", src: `https://immich.app/img/ios-app-store-badge.png` }))))),
    React.createElement(Text, { className: "text-center text-sm text-immich-footer" },
        React.createElement(Link, { href: "https://immich.app" }, "Immich"),
        " project is available under GNU AGPL v3 license.")));
//# sourceMappingURL=footer.template.js.map