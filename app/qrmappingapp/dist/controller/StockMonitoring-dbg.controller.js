sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/glassco/qrmappingapp/utils/HelperFunction",
], (Controller,HelperFunction) => {
    "use strict";

    return Controller.extend("com.glassco.qrmappingapp.controller.StockMonitoring", {
        onInit() {
            let oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("onRouteMonitoringTile").attachPatternMatched(this._onPatternMatched, this);
        },

         _onPatternMatched: async function () {
            try {
                let salesOrderNos = await HelperFunction._getSingleEntityDataWithParam(this, "getSalesOrderValueHelpData", "SalesOrder", "1");
                let salesData = salesOrderNos[0]?.d
                ? salesOrderNos[0].d.map(item => item.SalesOrder)
                : salesOrderNos.map(item => item.SalesOrder);

                salesData = [...new Set(salesData)];

                salesData.sort((a, b) => {
                const isANumeric = /^\d+$/.test(a);
                const isBNumeric = /^\d+$/.test(b);

                if (isANumeric && isBNumeric) {
                    return parseInt(a, 10) - parseInt(b, 10);
                } else if (isANumeric) {
                    return -1;
                } else if (isBNumeric) {
                    return 1;
                } else {
                    return a.localeCompare(b);
                }
                });
                salesData = salesData.map(item => ({ SalesOrder: item }));
                console.log(salesData);
                this.getView().setModel(new sap.ui.model.json.JSONModel(salesData), "salesOrderNoModel");
                console.log("data", this.getView().getModel("salesOrderNoModel").getData());
            } catch (error) {
                console.log(error.message);
            }
        },

         _onOpenSalesValueHelp: async function () {
            HelperFunction._openValueHelpDialog(this, "salesOrderValueHelp", "com.glassco.qrmappingapp.fragments.invoiceSo")
        },

        onSalesOrderValueHelpSearch: function (oEvent) {
            HelperFunction._valueHelpLiveSearch(oEvent, "SalesOrder", "salesOrderValueHelp", this);
        },

        onSalesOrderValueConfirmItem: async function (oEvent) {
            let oSales = HelperFunction._valueHelpSelectedValue(oEvent, this, "invoiceSalesOrderInput");
            if (oSales) {
                let oTable = this.byId("invoice_Table");
                oTable.setBusy(true); 
                try {
                    let oModel = this.getOwnerComponent().getModel();
                    const oAction = oModel.bindContext("/getSalesOrderWithItems(...)");
                    oAction.setParameter("SalesOrder", oSales);
                    await oAction.execute();
                    const results = oAction.getBoundContext().getObject()?.value || [];
                    console.log("mera data",results);
                    
                    setTimeout(() => {
                        this.getView().setModel(new sap.ui.model.json.JSONModel(results), "salesOrderTableModel");
                        oTable.setBusy(false); 
                    }, 1000);
                } catch (err) {
                    oTable.setBusy(false);
                    sap.m.MessageToast.show("Failed to load Sales Order Items");
                    console.error("Error fetching data:", err);
                }
            }
        },

          nSalesOrderValueConfirmItem: async function (oEvent) {
            let oSales = HelperFunction._valueHelpSelectedValue(oEvent, this, "invoiceSalesOrderInput");
            if(oSales){
                let oModel = this.getOwnerComponent().getModel();
                const oAction = oModel.bindContext("/getSalesOrderWithItems(...)");
                oAction.setParameter("SalesOrder", oSales);
                await oAction.execute();

                const results = oAction.getBoundContext().getObject()?.value || [];
                console.log("mera data",results)
                this.getView().setModel(new sap.ui.model.json.JSONModel(results), "salesOrderTableModel");

            }
          },

          onSalesOrderValueHelpSearch: function (oEvent) {
            HelperFunction._valueHelpLiveSearch(oEvent, ["SalesOrder"]);
        },


    });
});