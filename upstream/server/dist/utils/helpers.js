export const asIntegerEnum = (type) => {
    return {
        type: 'integer',
        'x-enum-varnames': asIntegerEnumVarNames(type),
    };
};
const asIntegerEnumVarNames = (type) => Object.keys(type).filter((key) => Number.isNaN(Number(key)));
//# sourceMappingURL=helpers.js.map