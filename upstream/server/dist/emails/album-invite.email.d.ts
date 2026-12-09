import * as React from 'react';
import { AlbumInviteEmailProps } from "../repositories/email.repository.js";
export declare const AlbumInviteEmail: {
    ({ baseUrl, albumName, recipientName, senderName, albumId, cid, customTemplate, }: AlbumInviteEmailProps): React.JSX.Element;
    PreviewProps: AlbumInviteEmailProps;
};
export default AlbumInviteEmail;
