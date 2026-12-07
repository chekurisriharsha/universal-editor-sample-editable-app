import { getSearchParamsForHashRouting } from "./commons";

export const fetchData = async (path) => {
    const url = `${getContentHost()}/${path.split(":/")[1]}.infinity.json`;
    const data = await fetch(url, isPublishMode()
        ? {}
        : {headers: {"X-Aem-Affinity-Type": "api"}, credentials: "include"});
    const json = await data.json();
    return json;
};
export const getAuthorHost = () => {
    const searchParams = getSearchParamsForHashRouting();
    if (searchParams.has("authorHost")) {
        return searchParams.get("authorHost");
    } else {
        return "https://author-p169502-e1812163.adobeaemcloud.com";
    }
}


/**
 * Publish mode is enabled with the `mode=publish` query parameter.
 */
export const isPublishMode = () => getSearchParamsForHashRouting().get("mode") === "publish";

/**
 * Host to read content from: the publish host in publish mode (`publishHost`
 * parameter, defaulting to the author host with `author-` replaced by `publish-`),
 * otherwise the author host.
 */
export const getContentHost = () => {
    if (!isPublishMode()) {
        return getAuthorHost();
    }
    const searchParams = getSearchParamsForHashRouting();
    if (searchParams.has("publishHost")) {
        return searchParams.get("publishHost");
    }
    return getAuthorHost().replace("//author-", "//publish-");
}

export const getImageURL = (obj) => {
    if (obj === null || obj === undefined) {
        return undefined;
    }

    if (typeof obj  === "string") {
        if (obj.startsWith("https://")) {
            return obj;
        }
        return `${getContentHost()}${obj}`;
    }

	if (isPublishMode() && obj._publishUrl !== undefined) {
        return obj._publishUrl;
    }

	if (obj._authorUrl !== undefined) {
        return obj._authorUrl;
    }

    if (obj.repositoryId !== undefined && obj.assetId !== undefined) {
        return `https://${obj.repositoryId}/adobe/assets/${obj.assetId}`;
    }

    if (obj._path !== undefined) {
        return `${getContentHost()}${obj._path}`;
    }       
    
    return undefined;
}

export const getProtocol = () => {
    const searchParams = getSearchParamsForHashRouting();
    if (searchParams.has("protocol")) {
        return searchParams.get("protocol");
    } else {
        return "aem";
    }
}

export const getService = () => {
    const searchParams = getSearchParamsForHashRouting();
    if (searchParams.has("service")) {
        return searchParams.get("service");
    }
    return null;
}

