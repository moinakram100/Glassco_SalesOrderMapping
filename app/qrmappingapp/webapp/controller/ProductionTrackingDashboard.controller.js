sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel",
    "com/glassco/qrmappingapp/utils/HelperFunction"
], (BaseController, Filter, FilterOperator, Fragment, JSONModel, HelperFunction) => {
    "use strict";

    return BaseController.extend("com.glassco.qrmappingapp.controller..ProductionTrackingDashboard", {
        onInit() {
             this.getSalesOrderValueHelpData();
        },
         
         getSalesOrderValueHelpData: async function () {
            try {
                let salesOrderNos = await HelperFunction._getSingleEntityDataWithParam(this, "getSalesOrderValueHelpData", "SalesOrder", "1");
                let salesData = salesOrderNos[0]?.d
                ? salesOrderNos[0].d.map(item => ({
                    SalesOrder: item.SalesOrder,
                    SalesOrderItem: item.SalesOrderItem
                }))
                : salesOrderNos.map(item => ({
                    SalesOrder: item.SalesOrder,
                    SalesOrderItem: item.SalesOrderItem
                }));

                const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
                salesData.sort((a, b) =>
                collator.compare(String(a.SalesOrder ?? ""), String(b.SalesOrder ?? "")) ||
                collator.compare(String(a.SalesOrderItem ?? ""), String(b.SalesOrderItem ?? ""))
                );
                console.log(salesData);
                this.getView().setModel(new sap.ui.model.json.JSONModel(salesData), "salesOrderNoModel");
                console.log("data", this.getView().getModel("salesOrderNoModel").getData());
            } catch (error) {
                console.log(error.message);
            }
        },

        // open Batch value help dialog box
        _onDashboardBatchValueHelp: async function () {
            let ocInput = this.byId("productionDashboard_ocID");
            if (ocInput) {
                ocInput.setValue("");
            }
            let shapeLayout = this.byId("dashboard_shapeLayout");
            let detailsLayout = this.byId("dashboard_ContainerDetailsLayout");
            if (shapeLayout) shapeLayout.setVisible(false);
            if (detailsLayout) detailsLayout.setVisible(false);
            let oModel = this.getOwnerComponent().getModel();
            let oContext = oModel.bindContext("/getFinishedGoodsData()");
            let oResult = await oContext.requestObject();
             let batches = oResult.value || [];
                batches.sort((a, b) => {
                let numA = parseInt(a.replace(/\D/g, ''), 10) || 0;
                let numB = parseInt(b.replace(/\D/g, ''), 10) || 0;
                return numB - numA;
                });
                let batchesData = batches.map(item=>({batch:item}))
                let oJsonModel = new sap.ui.model.json.JSONModel(batchesData);
                this.getView().setModel(oJsonModel, "batchItemDataModel");
            HelperFunction._openValueHelpDialog(
                this,
                "_dashboardBatchIdDataFragment",
                "com.glassco.qrmappingapp.fragments.batchCode"
            );
        },

        _onDashboardSalesOrderValueHelp : function(){
            HelperFunction._openValueHelpDialog(this, "_dashboardSalesOrderFragment", "com.glassco.qrmappingapp.fragments.displaySalesOrder");
        },

        // open oc value help dialog box
        _onDashboardOCValueHelp: function () {
            HelperFunction._openValueHelpDialog(this, "_dashboardOCCodeFragment", "com.glassco.qrmappingapp.fragments.ocCodeValueHelp")
        },

        // triggered during select an OC item from value help
        onOCValueConfirmItem: function (oEvent) {
            HelperFunction._valueHelpSelectedValue(oEvent, this, "productionDashboard_ocID")
        },

        onProdSalesOrderValueConfirmItem: async function (oEvent) {
            this.salesOrder = HelperFunction._valueHelpSelectedValue(oEvent, this, "productionDashboard_salesOrder");
            const oSelectedItem = oEvent.getParameter("selectedItem");
            let oModel = this.getOwnerComponent().getModel();
            if (oSelectedItem) {
                this.salesOrderItem = oSelectedItem.getDescription();
            }
            if(this.salesOrder){
                await this.bindSalesOrderData(this.salesOrder);
            }
        },

        // batch value help search code in a dialog
        onBatchValueHelpSearch: function (oEvent) {
            HelperFunction._valueHelpLiveSearch(oEvent, "BatchNo","batchValueHelpValueHelp1",this)
        },

        onProdSalesOrderValueHelpSearch: function (oEvent) {
            HelperFunction._valueHelpLiveSearch(oEvent, ["SalesOrder"]);
        },

        // oc value help search code in a dialog
        onOCValueHelpSearch: function (oEvent) {
            HelperFunction._valueHelpLiveSearch(oEvent, "OCID","ocCodeValueHelp",this)
        },

        // triggered during select an batch value item from value help
        onBatchValueConfirmItem: async function (oEvent) {
            this.selectedBatchValue = HelperFunction._valueHelpSelectedValue(oEvent, this, "productionDashboard_batchId");
            let oData = await HelperFunction._getSingleEntityDataWithParam(this, "getBatchOCValueHelp", "BatchID", this.selectedBatchValue);
            this.getView().setModel(new sap.ui.model.json.JSONModel(oData), "batchDataModel");
            const oBinding = oEvent.getSource().getBinding("items");
            oBinding.filter([]);
        },

        handleChange: async function (oEvent) {
            this.selectedDate = oEvent.getParameter("value");

        },

       _onResetButtonPress : function() {
          function resetInputFields(params) {
            params.forEach(element => {
                this.byId(element).setValue("");
            });
         }
           resetInputFields.call(this, ["productionDashboard_ocID", "productionDashboard_batchId", "productionDashboard_salesOrder", "DP1"]);
            this.getView().setModel(new JSONModel(), "orderModel");
            this.getView().setModel(new JSONModel(), "batchDataModel");
            this._toggleDashboardVisibility({
                shapeVisible: false,
                detailsVisible: false
            });
            this.selectedBatchValue = null;
            this.selectedDate = null;
            this.salesOrder = null;         
       },

      // Reset button handler to clear all selections and models
     _onGoButtonPress: async function () {
            if (!this._busyDialog) {
                this._busyDialog = new sap.m.BusyDialog({ title: "Fetching OCID" });
            }
            this._busyDialog.open();
                try {
                    const ocValue = this.byId("productionDashboard_ocID").getValue().trim();
                    let batchData = [];
                    if (this.selectedBatchValue) {
                        batchData = await HelperFunction._getSingleEntityDataWithParam(
                            this, "getBatchOCValueHelp", "BatchID", this.selectedBatchValue
                        );
                    } else if (this.selectedDate) {
                        batchData = await HelperFunction._getSingleEntityDataWithParam(
                            this, "getBatchOCValueHelp", "ManufactureDt", this.selectedDate
                        );
                    } else if (this.salesOrder) {
                        await this.bindSalesOrderData(this.salesOrder);
                        return;
                    } else {
                        sap.m.MessageToast.show("Please select either a Batch, Sales Order or a Date before proceeding.");
                        return;
                    }
                    if (!batchData?.length) {
                        sap.m.MessageToast.show("No OCID found");
                        return;
                    }
                    const filteredBatchData = ocValue
                        ? batchData.filter(item => item.OCID === ocValue)
                        : batchData;

                    const ocIDs = filteredBatchData.map(item => item.OCID).filter(Boolean);
                    if (!ocIDs.length) {
                        sap.m.MessageToast.show("No OCID found for the selected Batch or Manufacture Date.");
                        return;
                    }
                    const ocDataArray = await Promise.all(
                        ocIDs.map(async ocID => {
                            const encoded = encodeURIComponent(ocID);
                            return await HelperFunction._getSingleEntityDataWithParam(
                                this, "getProductionTrackingDashboardData", "OCID", encoded
                            );
                        })
                    );
                    
                    const flatData = ocDataArray.flat();
                    if (!flatData.length) {
                        sap.m.MessageToast.show("No production tracking data found for the selected OCIDs.");
                        return;
                    }
                    this.getView().setModel(new JSONModel(flatData), "orderModel");
                    this._toggleDashboardVisibility({
                        shapeVisible: true,
                        detailsVisible: false
                    });

                    console.log("Final Order Model:", flatData);
                } catch (error) {
                    console.error("Error fetching data:", error);
                    sap.m.MessageToast.show("An error occurred while fetching data.");
                } finally {
                    this._busyDialog.close();
                }
            },

            // bindSalesOrderData method to fetch and bind Sales Order data
            // ProductionTrackingDashboard.controller.js

bindSalesOrderData: async function (salesOrder) {
    try {
        let oModel = this.getOwnerComponent().getModel();
        
        const mappingData = await oModel.bindContext(
            `/getMappingDataBySalesOrder(SalesOrder='${salesOrder}',Item='${this.salesOrderItem || ''}')`
        ).requestObject();
        
        const allMappingData = mappingData?.value || [];
        
        if (!allMappingData || !allMappingData.length) {
            sap.m.MessageToast.show("No mappings found for the given Sales Order.");
            return;
        }
        const dashboardData = this._transformToDashboardFormat(allMappingData);
        console.log("Dashboard data:", dashboardData);
        
        this.getView().setModel(new JSONModel(dashboardData), "orderModel");
        
        this._toggleDashboardVisibility({
            shapeVisible: true,
            detailsVisible: false
        });
        
    } catch (error) {
        sap.m.MessageToast.show("Error fetching Sales Order data: " + error.message);
        console.log("Error fetching Sales Order data:", error);
    }
},

// ✅ Transform box-level data to container-level for dashboard
_transformToDashboardFormat: function (boxData) {
    const containerMap = new Map();
    
    boxData.forEach(row => {
        let containerId = "";
        let mappingType = row.mappingType;
        
        if (mappingType === "3-Level" && row.ocId) {
            containerId = row.ocId;
        }
        else if (mappingType === "2-Level" && row.ICID) {
            containerId = row.ICID;
        }
        
        if (!containerId) return; 
        
        if (!containerMap.has(containerId)) {
            containerMap.set(containerId, {
                ID: containerId,
                mappingType: mappingType,
                SalesOrder: row.SalesOrder,
                Item: row.Item,
                Status: row.Status,
                _rawData: []
            });
        }        
        containerMap.get(containerId)._rawData.push(row);
    });    
    return Array.from(containerMap.values());
},

         // toggle visibility of dashboard shape and details layout
        _toggleDashboardVisibility: function ({ shapeVisible = true, detailsVisible = false }) {
                const shapeLayout = this.byId("dashboard_shapeLayout");
                const detailsLayout = this.byId("dashboard_ContainerDetailsLayout");

                if (shapeLayout) shapeLayout.setVisible(shapeVisible);
                if (detailsLayout) detailsLayout.setVisible(detailsVisible);
        },

        // Searching method based on icCode or batch no in IC table
        onSearchOCItem: function (oEvent) {
            HelperFunction.performTableSearchMethod(this, oEvent, "dashboardOCproduct_ProductTable", ["ICID"]);
        },

        // Searching method based on serial no or batch no in Box table  
        onSearchBoxItem: function (oEvent) {
            HelperFunction.performTableSearchMethod(this, oEvent, "detailsFragemnt_boxTable", ["ID", "batchID","Material"]);
        },

        // using for display count in icontabbar
        countFormatter: function (value) {
            return value ? value.length : " "
        },

        // This method is using to load the selected OC data into tabbar's table
       onImageClick: function (oEvent) {
                const oView = this.getView();
                const oSource = oEvent.getSource();
                const oContext = oSource.getBindingContext("orderModel");
                
                if (!oContext) {
                    return sap.m.MessageToast.show("No data found for this item.");
                }
                
                const oData = oContext.getObject();
                const mappingType = oData.mappingType;
                
                console.log("Clicked item:", oData);
                
                if (mappingType === "3-Level") {
                    this._load3LevelDetails(oData.ID, oData._rawData);
                }
                
                else if (mappingType === "2-Level") {
                    this._load2LevelDetails(oData.ID, oData._rawData);
                }
            },

// ✅ Load 3-Level details
_load3LevelDetails: async function (ocid, rawData) {
    const oView = this.getView();
    const oModel = this.getOwnerComponent().getModel();
    try {
        oView.setBusy(true);        
        const sPath = `/OuterContainer('${ocid}')?$expand=_ICs($expand=_Boxes)`;
        const oFunction = oModel.bindContext(sPath);
        const fullData = await oFunction.requestObject();
        if (!fullData) {
            return sap.m.MessageToast.show("No details found for this OC.");
        }
        console.log("Raw 3-Level OC Data:", fullData);        
        if (fullData._ICs && fullData._ICs.length > 0) {
            fullData._ICs.forEach((ic) => {
                let firstBox = ic._Boxes && ic._Boxes.length > 0 ? ic._Boxes[0] : null;                
                Object.assign(ic, {
                    ProductionOrder: firstBox?.OrderNo || fullData.OrderNo || "",
                    BatchID: fullData.BatchID || "",
                    Material: firstBox?.Material || fullData.Material || "",
                    SalesOrder: fullData.SalesOrder || ""
                });
                
                if (ic._Boxes && ic._Boxes.length > 0) {
                    ic.Boxes = ic._Boxes.map((box) => {
                        return {
                            ID: box.BoxID,                    
                            BoxID: box.BoxID,                 
                            BoxQRCode: box.BoxIDCode || "", 
                            BoxQRCodeurl: box.BoxQRCodeurl || "",
                            Material: box.Material || "",
                            BatchID: box.BatchID || "",
                            batchID: box.BatchID || "",     
                            piece: box.Piece || "",           
                            ProductionOrder: box.OrderNo || "",
                            PO: box.OrderNo || "",           
                            OrderNo: box.OrderNo || "",
                            SalesOrder: fullData.SalesOrder || "",
                            ICID: ic.ICID || "",
                            OCID: fullData.OCID || ""
                        };
                    });
                } else {
                    ic.Boxes = [];
                }                
                delete ic._Boxes;
            });            
            fullData.ICs = fullData._ICs;
            delete fullData._ICs;
        }
        console.log("Processed 3-Level Data:", fullData);        
        const detailModel = new sap.ui.model.json.JSONModel(fullData);
        oView.setModel(detailModel, "fragmentModel");        
        const oIconTabBar = oView.byId("idIconTabBar");
        if (oIconTabBar) {
            const oOCTab = oView.byId("tankDialogDetailsTab");
            if (oOCTab) {
                oOCTab.setVisible(true);
                oOCTab.setEnabled(true);
            }
            const oICTab = oView.byId("tankDialogEnterDipTab");
            if (oICTab) {
                oICTab.setVisible(true);
                oICTab.setEnabled(true);
            }
            const oBoxTab = oView.byId("DialogBoxDetails");
            if (oBoxTab) {
                oBoxTab.setVisible(true);
                oBoxTab.setEnabled(false);
            }
            oIconTabBar.setSelectedKey("initial");
        }
        const detailsLayout = oView.byId("dashboard_ContainerDetailsLayout");
        if (detailsLayout) {
            detailsLayout.setVisible(true);
        }        
    } catch (error) {
        console.error("Error loading 3-Level details:", error);
        sap.m.MessageToast.show("Failed to load OC details: " + (error.message || "Unknown error"));
    } finally {
        oView.setBusy(false);
    }
},

// Load 2-Level Details (IC → Box)
_load2LevelDetails: async function (icid, rawData) {
    const oView = this.getView();
    const oModel = this.getOwnerComponent().getModel();
    try {
        oView.setBusy(true);
        const sPath = `/InnerContainer('${icid}')?$expand=_Boxes`;
        const oFunction = oModel.bindContext(sPath);
        const fullData = await oFunction.requestObject();
        if (!fullData) {
            return sap.m.MessageToast.show("No details found for this IC.");
        }
        const boxes = fullData._Boxes || [];
        boxes.forEach(box => {
            Object.assign(box, {
                ID: box.BoxID,
                SalesOrder: fullData.SalesOrder || "",
                Item: fullData.Item || "",
                Material: box.Material || "",
                BatchID: box.BatchID || "",
                batchID: box.BatchID || "", 
                piece: box.Piece || "",
                ProductionOrder: box.OrderNo || "",
                BoxQRCode: box.BoxIDCode || ""
            });
        });
        
        const boxModel = new sap.ui.model.json.JSONModel({ boxes });
        oView.setModel(boxModel, "boxModelData");
        
        const icSummary = {
            ICID: fullData.ICID,
            ICQRCode: fullData.ICQRCode,
            SalesOrder: fullData.SalesOrder,
            Item: fullData.Item,
            Material: boxes.length > 0 ? boxes[0].Material : "",
            BoxCount: boxes.length
        };
        
        const icModel = new sap.ui.model.json.JSONModel(icSummary);
        oView.setModel(icModel, "icSummaryModel");
        
        const oIconTabBar = oView.byId("idIconTabBar");
        if (oIconTabBar) {
            const oOCTab = oView.byId("tankDialogDetailsTab");
            if (oOCTab) {
                oOCTab.setVisible(false);
            }
            const oICTab = oView.byId("tankDialogEnterDipTab");
            if (oICTab) {
                oICTab.setVisible(false);
            }
            
            const oBoxTab = oView.byId("DialogBoxDetails");
            if (oBoxTab) {
                oBoxTab.setVisible(true);
                oBoxTab.setEnabled(true);
            }
            oIconTabBar.setSelectedKey("boxKey");
        }
        const detailsLayout = oView.byId("dashboard_ContainerDetailsLayout");
        if (detailsLayout) {
            detailsLayout.setVisible(true);
        }
        sap.m.MessageToast.show(`Showing ${boxes.length} boxes for IC: ${icid}`);
    } catch (error) {
        console.error("Error loading 2-Level details:", error);
        sap.m.MessageToast.show("Failed to load IC details: " + (error.message || "Unknown error"));
    } finally {
        oView.setBusy(false);
    }
},

        // print qr code method
        onDashboardPrintQR: function () {
            var oImage = this.byId("dashboardDetailsqrImage");
            var sImageSrc = oImage.getSrc();
            if (sImageSrc) {
                var oImageElement = new Image();
                oImageElement.onload = function () {
                    console.log("Image loaded successfully. Proceeding to print...");
                    var oWindow = window.open("", "_blank");
                    oWindow.document.write('<html><head><title>Print QR Code</title></head><body>');
                    oWindow.document.write('<img src="' + sImageSrc + '" style="width:200px;height:200px;"/>');
                    oWindow.document.write('</body></html>');
                    oWindow.document.close();
                    setTimeout(() => {
                        oWindow.print();
                        oWindow.close();
                    }, 500);
                };
                oImageElement.onerror = function () {
                    console.error("Failed to load the QR code image from URL:", sImageSrc);
                    sap.m.MessageToast.show("Failed to load the QR code image.");
                };
                oImageElement.src = sImageSrc;
            } else {
                console.warn("QR Code source is empty or undefined.");
                sap.m.MessageToast.show("QR Code is not available for printing.");
            }
        },
        // dislpay OC qr code dialog after clicked on qr Link
        _onOCQrCodeLink: function (oEvent) {
            var oModel = this.getView().getModel("fragmentModel");
            var oData = oModel.getData();
            let BoxQRCodeURL = oData?.OCQRCodeurl;
            let oDialog = this.byId("dashboarDeatislDetailQrDialog");
            let oImage = this.byId("dashboardDetailsqrImage");
            oImage.setSrc(BoxQRCodeURL);
            oDialog.open();
        },
        formatContainerClass: function(mappingType) {
            return mappingType === "3-Level" ? "level3Container" : "level2Container";
        },

        // display box qr code dialog
        onDashboardBoxQrCode: function (oEvent) {
            this.openQrDialogBox(oEvent, "boxModelData", "BoxQRCodeurl")
        },

        // display IC qr dialog box
        onDashboardICQrCode: function (oEvent) {
            this.openQrDialogBox(oEvent, "fragmentModel", "ICQRCodeurl")
        },

        // open qr dialog box
        openQrDialogBox: function (oEvent, modelName, propertyName) {
            debugger
            let oSource = oEvent.getSource()
            let oBinding = oSource.getBindingContext(modelName)
            let oData = oBinding.getObject()
            let qrCodeUrl = oData[propertyName];
            let oDialog = this.byId("dashboarDeatislDetailQrDialog");
            let oImage = this.byId("dashboardDetailsqrImage");
            oImage.setSrc(qrCodeUrl);
            oDialog.open();
        },

        // close qr dialog box
        onCloseQRDialog: function () {
            this.byId("dashboarDeatislDetailQrDialog").close();
        },

        // manipulate table data after clicked on a row of IC's table
        onIcRowSelect: function (oEvent) {
            const oView = this.getView();
            const oContext = oEvent.getSource().getBindingContext("fragmentModel");
            if (!oContext) {
                return sap.m.MessageToast.show("No Data Found");
            }
            const icData = oContext.getObject();
            const rowData = icData?.Boxes || [];
            console.log("box data is",rowData)
            if (!Array.isArray(rowData) || rowData.length === 0) {
                return sap.m.MessageToast.show("No Data Found");
            }
            rowData.forEach((box) => {
                Object.assign(box, {
                    ProductionOrder: icData.ProductionOrder || "",
                    BatchID: icData.BatchID || "",
                    Material: icData.Material
                });
            });
            
            const boxModel = new sap.ui.model.json.JSONModel({ boxes: rowData });
            oView.setModel(boxModel, "boxModelData");
            console.log("my order Data:", boxModel.getData());

            const oIconTabBar = oView.byId("idIconTabBar");
            if (oIconTabBar) {
                const oBoxDetailsTab = oView.byId("DialogBoxDetails");
                if (oBoxDetailsTab) {
                    oBoxDetailsTab.setEnabled(true);
                }
                oIconTabBar.setSelectedKey("boxKey");
            } else {
                console.error("IconTabBar not found.");
            }
        },
    });
});