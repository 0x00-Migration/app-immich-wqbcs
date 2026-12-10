export function paginationHelper(items, take) {
    const hasNextPage = items.length > take;
    items.splice(take);
    return { items, hasNextPage };
}
//# sourceMappingURL=pagination.js.map