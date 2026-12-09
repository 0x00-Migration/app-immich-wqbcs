import * as React from 'react';
import { Img, Link, Section, Text } from 'react-email';
import { ImmichButton } from "./components/button.component.js";
import ImmichLayout from "./components/immich.layout.js";
import { replaceTemplateTags, templatePreview } from "../utils/replace-template-tags.js";
export const AlbumInviteEmail = ({ baseUrl, albumName, recipientName, senderName, albumId, cid, customTemplate, }) => {
    const variables = {
        albumName,
        recipientName,
        senderName,
        albumId,
        baseUrl,
    };
    const emailContent = customTemplate ? (replaceTemplateTags(customTemplate, variables)) : (React.createElement(React.Fragment, null,
        React.createElement(Text, { className: "m-0" },
            "Hey ",
            React.createElement("strong", null, recipientName),
            "!"),
        React.createElement(Text, null,
            senderName,
            " has added you to the album ",
            React.createElement("strong", null, albumName),
            ".")));
    return (React.createElement(ImmichLayout, { preview: customTemplate ? templatePreview(customTemplate, variables) : 'You have been added to a shared album.' },
        customTemplate && (React.createElement(Text, { className: "m-0" },
            React.createElement("div", { dangerouslySetInnerHTML: { __html: emailContent } }))),
        !customTemplate && emailContent,
        cid && (React.createElement(Section, { className: "flex justify-center my-0" },
            React.createElement(Img, { className: "max-w-[300px] w-full rounded-lg", src: `cid:${cid}`, style: {
                    boxShadow: 'rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px',
                } }))),
        React.createElement(Section, { className: "flex justify-center my-6" },
            React.createElement(ImmichButton, { href: `${baseUrl}/albums/${albumId}` }, "View Album")),
        React.createElement(Text, { className: "text-xs" },
            "If you cannot click the button use the link below to view the album.",
            React.createElement("br", null),
            React.createElement(Link, { href: `${baseUrl}/albums/${albumId}` }, `${baseUrl}/albums/${albumId}`))));
};
AlbumInviteEmail.PreviewProps = {
    baseUrl: 'https://demo.immich.app',
    albumName: 'Trip to Europe',
    albumId: 'b63f6dae-e1c9-401b-9a85-9dbbf5612539',
    senderName: 'Owner User',
    recipientName: 'Alan Turing',
};
export default AlbumInviteEmail;
//# sourceMappingURL=album-invite.email.js.map