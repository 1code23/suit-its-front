var BIMRUN = {};
BIMRUN.Urls = (function (release) {
    var baseDomain = 'https://tech.suitbim.com/bim';
    // var baseDomain = 'http://teach.suitbim.com.cn/bim';
    var baseDomain2 = '';
    var resUrl = baseDomain + "/resource";
    var baseUrl = baseDomain + "/webgl";
    var baseUrlRest = baseDomain + '/rest';

    return {
      baseUrl: baseUrl,
      baseDomain:baseDomain,
        // ocService: occBaseUrl,
        // getActions: occBaseUrl+'/query/getActionsByCriteria',
        // getActionsHttp:httpProtocol+baseDomain+":"+occPort+'/occlusion/query/getActionsByCriteria',   //'http://www.justonetech.com:8281/occlusion/query/getActionsByCriteria',
        getProjects: baseUrl + "/webGLInterface/getProjects",
        getOGLs: baseUrl + "/webGLInterface/getOGLs",
        getAttributes: baseUrl + "/getAttributes",
        getScenes: baseUrlRest + "/api/scenes",
        getManifestBySceneId: baseUrl + "/getManifest",
        getManifest: baseUrl + "/manifest",
        getManifestByCriteria: baseUrl + "/webGLInterface/getManifestByCriteria",
        getManifestByProject: baseUrl + "/webGLInterface/getImproveManifest",
        getManifestByMilestoneAndSize: baseUrl + "/webGLInterface/getManifestByMilestoneAndSize",
        getManifestByModelAndBox:baseUrl+"/webGLInterface/getManifestByModelAndBox",
        getModelInfo: baseUrl + "/getSimpleModelInfo",
        getViewPorts: baseUrl + "/getViewports",
        saveViewPort:baseUrl+"/webGLInterface/saveViewPort",
        deleteViewPort:baseUrl+"/webGLInterface/deleteViewPort",
        getLevels: baseDomain + "/rest/api/levels",
        getGridlines: baseDomain + "/rest/api/gridLines",
        getAllModelTypeOGL: resUrl + '/' + 'pack',
        getTexture: function (textureName) {
            return resUrl + textureName;
        },
        getModelTypeOGL: function (projectId, geometryHash, lod) {
            // return resUrl + "/resources/webGL/" + projectId + "/modelType_" + modelTypeId + "_" + (lod + 1) + ".ogl";
            return resUrl + "/" + projectId + "/geometry/ogl/" + geometryHash + ".ogl";
        },
        getOglPack: resUrl + '/' + 'pack'
    }
})(true);
