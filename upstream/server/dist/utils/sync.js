export const fromAck = (ack) => {
    const [type, updateId, extraId] = ack.split('|', 3);
    return { type: type, updateId, extraId };
};
export const toAck = ({ type, updateId, extraId }) => [type, updateId, extraId].filter((v) => v !== undefined).join('|');
export const mapJsonLine = (object) => JSON.stringify(object) + '\n';
export const serialize = ({ type, data, ids, ackType = type, }) => mapJsonLine({ type, data, ack: toAck({ type: ackType, updateId: ids[0], extraId: ids[1] }) });
//# sourceMappingURL=sync.js.map