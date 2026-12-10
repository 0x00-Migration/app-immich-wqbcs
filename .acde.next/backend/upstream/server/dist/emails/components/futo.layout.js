import * as React from 'react';
import { Body, Container, Font, Head, Hr, Html, Img, Link, Preview, Section, Tailwind, Text } from 'react-email';
import tailwindPresetEmail from 'tailwindcss-preset-email';
import { ImmichFooter } from "./footer.template.js";
export const FutoLayout = ({ children, preview }) => (React.createElement(Html, null,
    React.createElement(Tailwind, { config: {
            presets: [tailwindPresetEmail],
            theme: {
                extend: {
                    colors: {
                        'immich-primary': '#4250AF',
                        'futo-primary': '#000000',
                        'futo-bg': '#F4F4f4',
                        'futo-gray': '#F6F6F4',
                        'futo-footer': '#6A737D',
                    },
                    fontFamily: {
                        sans: ['Overpass', 'sans-serif'],
                        mono: ['Overpass Mono', 'monospace'],
                    },
                },
            },
        } },
        React.createElement(Head, null,
            React.createElement(Font, { fontFamily: "Overpass", fallbackFontFamily: "sans-serif", webFont: {
                    url: 'https://fonts.gstatic.com/s/overpass/v13/qFdH35WCmI96Ajtm81GrU9vyww.woff2',
                    format: 'woff2',
                }, fontWeight: '100 900', fontStyle: "normal" })),
        React.createElement(Preview, null, preview),
        React.createElement(Body, { className: "bg-futo-bg my-auto mx-auto px-2 font-sans text-base text-futo-primary" },
            React.createElement(Container, { className: "my-[40px] mx-auto max-w-[465px]" },
                React.createElement(Section, { className: "my-6 p-12 border border-red-400 rounded-[50px] bg-gray-50" },
                    React.createElement(Section, { className: "flex justify-center mb-12" },
                        React.createElement(Img, { src: "https://immich.app/img/immich-logo-inline-light.png", className: "h-12 antialiased rounded-none", alt: "Immich" })),
                    children),
                React.createElement(Section, { className: "flex justify-center my-6" },
                    React.createElement(Link, { href: "https://futo.org" },
                        React.createElement(Img, { className: "h-6", src: "https://futo.org/images/FutoMainLogo.svg", alt: "FUTO" }))),
                React.createElement(Hr, { className: "my-2 text-futo-gray" }),
                React.createElement(ImmichFooter, null))))));
FutoLayout.PreviewProps = {
    preview: 'This is the preview shown on some mail clients',
    children: React.createElement(Text, null, "Email body goes here."),
};
export default FutoLayout;
//# sourceMappingURL=futo.layout.js.map