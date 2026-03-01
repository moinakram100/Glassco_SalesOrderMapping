sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.glassco.qrmappingapp.controller.Home", {
        onInit() {
        },
        onPressCreateSalesOrder: function () {
            const tile = this.getOwnerComponent().getRouter();
            tile.navTo("onRouteCreateSalesOrder");
        },

        onPressProductionTrackDashboard: function () {
            const tile = this.getOwnerComponent().getRouter();
            tile.navTo("onRouteDashboard");
        },
        onPressInvoiceTile: function () {
            const tile = this.getOwnerComponent().getRouter();
            tile.navTo("onRouteMonitoringTile");
        },
        onPressDeliveryTile: function () {
            const tile = this.getOwnerComponent().getRouter();
            tile.navTo("onRouteDeliveryTile");
        },

     
    });
});