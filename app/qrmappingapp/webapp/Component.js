sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/glassco/qrmappingapp/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models,JSONModel) => {
    "use strict";

    return UIComponent.extend("com.glassco.qrmappingapp.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            UIComponent.prototype.init.apply(this, arguments);
            this.setModel(models.createDeviceModel(), "device");
            const imagePath = sap.ui.require.toUrl("com/glassco/qrmappingapp/images/");
            const imageModel = new JSONModel({ path: imagePath });
            this.setModel(imageModel, "imageModel");
            this.getRouter().initialize();
        }
    });
});