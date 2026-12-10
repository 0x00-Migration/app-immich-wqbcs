import * as React from 'react';
import { Body, Container, Font, Head, Hr, Html, Img, Preview, Section, Tailwind, Text } from 'react-email';
import tailwindPresetEmail from 'tailwindcss-preset-email';
import { ImmichFooter } from "./footer.template.js";
export const ImmichLayout = ({ children, preview }) => (React.createElement(Html, null,
    React.createElement(Tailwind, { config: {
            presets: [tailwindPresetEmail],
            theme: {
                extend: {
                    colors: {
                        'immich-primary': '#4250AF',
                        'immich-bg': 'white',
                        'immich-fg': 'black',
                        'immich-gray': '#F6F6F4',
                        'immich-footer': '#6A737D',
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
        React.createElement(Body, { className: "bg-[#F4F4f4] my-auto mx-auto px-2 font-sans text-base text-gray-800" },
            React.createElement(Container, { className: "my-[40px] mx-auto max-w-[465px]" },
                React.createElement(Section, { className: "my-6 p-12 border border-red-400 rounded-[50px] bg-gray-50" },
                    React.createElement(Section, { className: "flex justify-center mb-12" },
                        React.createElement(Img, { src: "https://immich.app/img/immich-logo-inline-light.png", className: "h-12 antialiased rounded-none w-full", alt: "Immich" })),
                    children),
                React.createElement(Hr, { className: "my-2 text-immich-gray" }),
                React.createElement(ImmichFooter, null))))));
ImmichLayout.PreviewProps = {
    preview: 'This is the preview shown on some mail clients',
    children: React.createElement(Text, null, "Email body goes here."),
};
export default ImmichLayout;
//# sourceMappingURL=immich.layout.js.map