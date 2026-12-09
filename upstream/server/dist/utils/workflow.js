import { WorkflowTrigger } from '@immich/plugin-sdk';
import { WorkflowType } from "../enum.js";
export const triggerMap = {
    [WorkflowTrigger.AssetCreate]: [WorkflowType.AssetV1],
    [WorkflowTrigger.AssetMetadataExtraction]: [WorkflowType.AssetV1],
    [WorkflowTrigger.AssetOcrExtraction]: [WorkflowType.AssetV1],
    [WorkflowTrigger.AssetTagged]: [WorkflowType.AssetV1],
};
export const getWorkflowTriggers = () => Object.entries(triggerMap).map(([trigger, types]) => ({ trigger: trigger, types }));
const inferredMap = {
    [WorkflowType.AssetV1]: [],
};
const withImpliedItems = (type) => {
    const childTypes = inferredMap[type];
    const results = [type];
    for (const child of childTypes) {
        results.push(...withImpliedItems(child));
    }
    return results;
};
export const isMethodCompatible = (pluginMethod, trigger) => {
    const validTypes = triggerMap[trigger];
    const pluginCompatibility = pluginMethod.types.map((type) => withImpliedItems(type));
    for (const requested of validTypes) {
        for (const pluginCompatibilityGroup of pluginCompatibility) {
            if (pluginCompatibilityGroup.includes(requested)) {
                return true;
            }
        }
    }
    return false;
};
export const resolveMethod = (methods, method) => {
    const result = parseMethodString(method);
    if (!result) {
        return;
    }
    const { pluginName, methodName } = result;
    return methods.find((method) => method.pluginName === pluginName && method.name === methodName);
};
export const asPluginKey = (method) => {
    return `${method.pluginName}#${method.name}`;
};
const METHOD_REGEX = /^(?<name>[^@#\s]+)(?:@(?<version>[^#\s]*))?#(?<method>[^@#\s]+)$/;
export const parseMethodString = (method) => {
    const matches = METHOD_REGEX.exec(method);
    if (!matches) {
        return;
    }
    const pluginName = matches.groups?.name;
    const version = matches.groups?.version;
    const methodName = matches.groups?.method;
    return { pluginName, version, methodName };
};
export const isAllowedHost = (hostname, allowedHosts) => {
    const target = hostname.toLowerCase();
    return allowedHosts.some((pattern) => {
        const source = pattern
            .toLowerCase()
            .split('*')
            .map((part) => part.replaceAll(/[$()+.?[\\\]^{|}]/g, String.raw `\$&`))
            .join('.*');
        return new RegExp(`^${source}$`).test(target);
    });
};
//# sourceMappingURL=workflow.js.map