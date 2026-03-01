sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "com/glassco/qrmappingapp/utils/HelperFunction",
    "sap/ui/Device"
], function (Controller, MessageToast, Fragment, JSONModel, MessageBox, HelperFunction, Device) {
    "use strict";
    let ocidValue = "";
    let selectedDealerName = "";
    let materialQty = "";
    let itemMaterial = ""
    return Controller.extend("com.glassco.qrmappingapp.controller.SalesOrderMapping", {
        onInit: function () {
            const oRouter = this.getOwnerComponent().getRouter()
            oRouter.getRoute("onRouteCreateSalesOrder").attachPatternMatched(this._loadSalesOrderType, this);
            var oModel = this.getOwnerComponent().getModel("salesData");
            this.getView().setModel(oModel, "salesAreaModel");
            
            // console.log("json data",this.getView().getModel("salesAreaModel").getData())
        },

        // load sales order type data
        _loadSalesOrderType: async function () {
            this._busyDialog = new sap.m.BusyDialog({
                title: "Processing..."
            })
            await this.getSalesOrderValueHelpData();
            // let oData =await HelperFunction._getSingleEntityData(this,"getDistinctOrderType")
            // let salesOrderModel = new JSONModel(oData)
            // this.getView().setModel(salesOrderModel,"salesOrderTypeModel")
        },

        // open dealer value help dialog 
        onCustomerValueHelp: function () {
            HelperFunction._openValueHelpDialog(this, "customerValueHelpValueHelp", "com.glassco.qrmappingapp.fragments.soCustomer")
        },

        _onOrderTypeChange: async function (oEvent) {
            let selectedOrderType = oEvent.getParameter("selectedItem").getKey();
            let salesOrderInput = this.byId("salesOrderInput");
            if (salesOrderInput) salesOrderInput.setValue("");
            let salesOrderLabel = this.byId("salesOrderLabel");
            let detailsLayout = this.byId("cdashboard2_VerticalLayouwt");
            let salesDisplayForm = this.byId("simpleForm_salesData");
            let salesCreationForm = this.byId("simpleForm_createProduct1");
            if (selectedOrderType === "MTO") {
                salesOrderInput.setVisible(true);
                salesOrderLabel.setVisible(true);
                detailsLayout.setVisible(false);
                await this.getSalesOrderValueHelpData();
            } else {
                salesOrderInput.setVisible(false);
                salesOrderLabel.setVisible(false);
                detailsLayout.setVisible(true);
                salesDisplayForm.setVisible(false);
                salesCreationForm.setVisible(true);
                // this.byId("submitButton").setVisible(true);
                ocidValue = ""

                let salesDetailsModel = this.getView().getModel("salesOrderDetailsModel");
                let salesOrderMappingModel = this.getView().getModel("salesOrderModelData");
                salesDetailsModel ? salesDetailsModel.setData([]) : console.info('Model not Found!')
                salesOrderMappingModel ? salesOrderMappingModel.setData([]) : console.info('Model not Found!')
                this.getSalesOrderFragmentData();
            }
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

        getSalesOrderFragmentData: async function () {
            // let oData = await HelperFunction._getSingleEntityDataWithParam(this, "getFragmentValueHelpData","SalesOrder","1");
            // console.log("my data", oData)
        },

        _onOpenSalesValueHelp: async function () {
            HelperFunction._openValueHelpDialog(this, "salesOrderValueHelp", "com.glassco.qrmappingapp.fragments.salesOrder")
        },

        onSalesOrderValueHelpSearch: function (oEvent) {
            // HelperFunction._valueHelpLiveSearch(oEvent, ["SalesOrder"],"salesOrderValueHelp",this);
            HelperFunction._valueHelpLiveSearch(oEvent, ["SalesOrder"]);
        },

     onSalesOrderValueConfirmItem: async function (oEvent) {
    // Reset
    debugger
    ocidValue = "";
    this.iCID = null;
    this.mappedICIDs = [];
    
    let oSales = HelperFunction._valueHelpSelectedValue(oEvent, this, "salesOrderInput");
    const oSelectedItem = oEvent.getParameter("selectedItem");
    
    if (!oSelectedItem) return;
    
    this.salesOrderItem = oSelectedItem.getDescription();
    this.salesOrder = oSelectedItem.getTitle();
    
    const oModel = this.getOwnerComponent().getModel();
    const oLayout = this.byId("cdashboard2_VerticalLayouwt");
    const salesDisplayForm = this.byId("simpleForm_salesData");
    const salesCreationForm = this.byId("simpleForm_createProduct1");
    
    sap.ui.core.BusyIndicator.show(0);
    
    try {
        const [salesData, mappingData, salesOrderItemData] = await Promise.all([
            HelperFunction._getSingleEntityData(this, "A_SalesOrder", oSales),
            oModel.bindContext(
                `/getMappingDataBySalesOrder(SalesOrder='${oSales}',Item='')`
            ).requestObject(),
            oModel.bindContext(
                `/A_SalesOrderItem(SalesOrder='${oSales}',SalesOrderItem='${this.salesOrderItem}')`
            ).requestObject()
        ]);
        
        salesData.orderQuantity = salesOrderItemData?.RequestedQuantity;
        salesData.orderQuantityUnit = salesOrderItemData?.RequestedQuantityUnit;
        this.salesOrderTotalQuantity = salesData.orderQuantity;
        
        const mappingResults = mappingData?.value || [];
        
        // ✅ Directly set table data (backend already expanded boxes)
        this.getView().setModel(
            new sap.ui.model.json.JSONModel(mappingResults),
            "salesOrderModelData"
        );
        
        // ✅ Extract unique containers for future scans
        const uniqueOCs = [...new Set(
            mappingResults.filter(r => r.OCID).map(r => r.OCID)
        )];
        const uniqueICs = [...new Set(
            mappingResults.filter(r => r.mappingType === "2-Level").map(r => r.ICID)
        )];
        
        if (uniqueOCs.length > 0) ocidValue = uniqueOCs;
        if (uniqueICs.length > 0) this.mappedICIDs = uniqueICs;
        
        // ✅ Calculate summary
        const level3Count = mappingResults.filter(r => r.mappingType === "3-Level").length;
        const level2Count = mappingResults.filter(r => r.mappingType === "2-Level").length;
        
        this.getView().setModel(
            new sap.ui.model.json.JSONModel({ level3Count, level2Count, totalCount: mappingResults.length }),
            "mappingSummary"
        );
        
        this._calculateTotalQuantity();
        
        // Show message
        let msg = mappingResults.length > 0
            ? `Loaded ${level3Count} 3-Level + ${level2Count} 2-Level boxes`
            : "No mappings found. You can start scanning QR codes.";
        sap.m.MessageToast.show(msg, { duration: 3000 });
        
        // Display sales order
        if (salesData) {
            const oJsonModel = new sap.ui.model.json.JSONModel(salesData.d || salesData);
            this.getView().setModel(oJsonModel, "salesOrderDetailsModel");
            oLayout.setVisible(true);
            salesDisplayForm.setVisible(true);
            salesCreationForm.setVisible(false);
        }
        
    } catch (error) {
        console.error("Error:", error);
        const errorMsg = sap.ui.getCore()
                         .getMessageManager()
                         .getMessageModel()
                         .getData()?.[0]?.message;
        sap.m.MessageToast.show(errorMsg || error.message);
    } finally {
        sap.ui.core.BusyIndicator.hide();
    }
},
        
        onTableUpdateFinished: function () {
            this._calculateTotalQuantity();
        },


        _calculateTotalQuantity: function () {
            const oTable = this.byId("salesOrderCreate_Table");
            const oBinding = oTable.getBinding("items");

            if (!oBinding) {
                return;
            }

            const aContexts = oBinding.getCurrentContexts();
            let totalQty = 0;

            aContexts.forEach(oCtx => {
                const qty = Number(oCtx.getProperty("piece")) || 0;
                totalQty += qty;
            });

            this.byId("totalQtyText").setText(`Scanned Qty: ${totalQty} PC`);
        },


        formatSalesOrderData: function (sODataDate) {
            if (!sODataDate) return "";

            var iMillis = parseInt(sODataDate.replace(/\/Date\((-?\d+)\)\//, "$1"), 10);
            var oDate = new Date(iMillis);

            var dd = String(oDate.getDate()).padStart(2, "0");
            var mm = String(oDate.getMonth() + 1).padStart(2, "0");
            var yyyy = oDate.getFullYear();

            return dd + "-" + mm + "-" + yyyy;
        },


        //dealer value help Search method 
        onCustomerValueHelpSearch: function (oEvent) {
            HelperFunction._valueHelpLiveSearch(oEvent, ["name","bpId"])
        },

        //dealer value help selection method
        onCustomerVendorValueConfirmItem: async function (oEvent) {
            let oSelectedItem = oEvent.getParameter("selectedItem");
            let dealerDesc = this.byId("dealerDessc");
            if (oSelectedItem) {
                let sSelectedDealerNo = oSelectedItem.getTitle();
                this.getView().byId("salesOrder_dealer").setValue(sSelectedDealerNo);
                let selectedDealerName = oSelectedItem.getDescription();
                if (dealerDesc) {
                    dealerDesc.setVisible(true);
                    dealerDesc.setValue(selectedDealerName);
                } else {
                    console.warn("Dealer name field not found");
                }
                if (sSelectedDealerNo) {
                    try {
                        let dealerData = this.getView().getModel("salesAreaModel")?.getProperty("/dealers");
                        let oData = dealerData.filter(item => item.bpId === sSelectedDealerNo)?.[0];
                        console.log("dealer", oData)
                        if (oData) {
                            let { salesOrg, distributionChannel, division } = oData;

                            this.setValueInInputFields([
                                { "salesOrder_distChannel": distributionChannel },
                                { "salesOrder_division": division },
                                { "salesOrder_salesOrg": salesOrg },
                            ]);

                            // let orderTypeModel3 = new JSONModel(oData[0].Plants);
                            // this.getView().setModel(orderTypeModel3, "plantDataModel");

                            // this.byId("salesOrder_distChannelDesc").setVisible(true);
                            // this.byId("salesOrder_salesOrgDesc").setVisible(true);
                            // this.byId("salesOrder_divisionDesc").setVisible(true);
                        }
                    } catch (error) {
                        console.error("Error occurred while fetching data:", error);
                    }
                } else {
                    console.warn("Both Sales Order Type and Dealer must be selected before fetching data.");
                }
            }

            oEvent.getSource().getBinding("items").filter([]);
        },

        setValueInInputFields: function (inputData) {
            if (Array.isArray(inputData)) {
                inputData.forEach(item => {
                    let inputId = Object.keys(item)[0];
                    let inputValue = item[inputId];

                    let oInputField = this.getView().byId(inputId);
                    if (oInputField) {
                        oInputField.setValue(inputValue);
                    } else {
                        console.warn("Input field with ID", inputId, "not found");
                    }
                });
            } else {
                console.warn("Invalid input data passed to setValueInInputFields");
            }
        },
        //open plant value help dialog 
        onPlantTypeValueHelp: function () {
            HelperFunction._openValueHelpDialog(this, "plantValueHelpValueHelp", "com.glassco.qrmappingapp.fragments.soPlant")
        },

        // plant value help search method
        onplantValueHelpSearch: function (oEvent) {
            HelperFunction._valueHelpLiveSearch(oEvent, ["code"])
        },

        // plant value help selection method
        onplantValueConfirmItem: function (oEvent) {
            let oSelectedItem = oEvent.getParameter("selectedItem");
            let dealerDesc = this.byId("plantDesc")
            if (oSelectedItem) {
                let sSelectedDealerNo = oSelectedItem.getTitle();
                let selectedPlantName = oSelectedItem.getDescription();
                this.getView().byId("salesOrder_plant").setValue(sSelectedDealerNo);
                dealerDesc ? dealerDesc.setVisible(true) && dealerDesc.setValue(selectedPlantName) : console.warn("Plant Desc field not Found")
            }
            oEvent.getSource().getBinding("items").filter([]);
        },

        // open sales order type value help   
        onSalesOrderTypeValueHelp: function () {
            HelperFunction._openValueHelpDialog(this, "salesOrgValueHelpValueHelp", "com.glassco.qrmappingapp.fragments.soType")
        },

        // oder type value help searching method
        onsalesOrgValueHelpSearch: function (oEvent) {
            HelperFunction._valueHelpLiveSearch(oEvent, ["code"])
        },

        // open sales org value help
        onSalesOrgValueHelp: function () {
            HelperFunction._openValueHelpDialog(this, "onSalesFragment", "com.glassco.qrmappingapp.fragments.soSalesOrg")
        },

        // open disribution value help 
        onDistributionTypeValueHelp: function () {
            HelperFunction._openValueHelpDialog(this, "onDistributionFragment", "com.glassco.qrmappingapp.fragments.sodistchannel")
        },

        //select item of dist value help
        ondistchannelValueConfirmItem: function (oEvent) {
            // HelperFunction._valueHelpSelectedValue(oEvent,this,"salesOrder_distChannel")
            let oSelectedItem = oEvent.getParameter("selectedItem");
            let distDesc = this.byId("salesOrder_distChannelDesc")
            if (oSelectedItem) {
                let selectDist = oSelectedItem.getTitle();
                let selectDistDesc = oSelectedItem.getDescription();
                this.getView().byId("salesOrder_distChannel").setValue(selectDist);
                distDesc ? distDesc.setVisible(true) && distDesc.setValue(selectDistDesc) : console.warn("Plant Desc field not Found")
            }
            oEvent.getSource().getBinding("items").filter([]);
        },
        // open division value help 
        onDivisionValueHelp: function () {
            HelperFunction._openValueHelpDialog(this, "onDivisionFragment", "com.glassco.qrmappingapp.fragments.soDivision")
        },
        // select item of division value help 
        ondivisionValueConfirmItem: function (oEvent) {
            // HelperFunction._valueHelpSelectedValue(oEvent,this,"salesOrder_division")
            let oSelect = oEvent.getParameter("selectedItem")
            let divInput = this.byId("salesOrder_divisionDesc")
            if (oSelect) {
                let divValue = oSelect.getTitle()
                let divDesc = oSelect.getDescription()
                this.getView().byId("salesOrder_division").setValue(divValue);
                divDesc ? divInput.setVisible(true) && divInput.setValue(divDesc) : console.log("dist desc not found")
            }
        },

        // select item of sales org value 
        onsalesOrgValueConfirmItem: function (oEvent) {
            let oSelect = oEvent.getParameter("selectedItem")
            let salesOrdDescInput = this.byId("salesOrder_salesOrgDesc")
            if (oSelect) {
                let salesOrgValue = oSelect.getTitle()
                let salesOrgValueDesc = oSelect.getDescription()
                this.byId("salesOrder_salesOrg").setValue(salesOrgValue)
                salesOrgValueDesc ? salesOrdDescInput.setVisible(true) && salesOrdDescInput.setValue(salesOrgValueDesc) : console.log("desc not found")
            }
        },


        // order type value help selection method
        onsalesTypeValueConfirmItem: function (oEvent) {
            HelperFunction._valueHelpSelectedValue(oEvent, this, "salesOrder_salesOrderType");
        },

        _getSingleEntityDataWithMulitpleParam: async function (orderType, dealer) {
            if (orderType && dealer) {
                let url = "getSalesOrderTypevalues";
                let oModel = this.getOwnerComponent().getModel();
                let oBindList = oModel.bindList(`/${url}(SalesOrderType='${orderType}',Dealer='${dealer}')`);

                try {
                    let oContext = await oBindList.requestContexts(0, Infinity);
                    let oData = oContext.map(context => context.getObject());

                    if (oData.length === 0) {
                        sap.m.MessageToast.show("Data Not Found");
                        return [];
                    }
                    return oData;
                } catch (error) {
                    console.error(`Error occurred while reading data from the '${url}' entity:`, error);
                    return [];
                }
            } else {
                console.warn("Sales Order Type and Dealer must be selected.");
                return [];
            }
        },

        // method is used for submitting the sales order data and calling from submit button
        nClickSubmitButton: async function () {
            try {
                if (!ocidValue) {
                    return sap.m.MessageToast.show("Please scan a QR code before submitting");
                }
                let [salesOrderNo, customerNo] = HelperFunction.getAllTypeInputValues(this, ["salesOrder_salesOrder", "salesOrder_dealerId"])
                if (salesOrderNo) {
                    this._onUpdateOcData(salesOrderNo, customerNo, true);
                    return;
                }
                return
                let inputFields = ["salesOrder_salesOrg", "salesOrder_salesOrderType", "salesOrder_salesOrderDesc",
                    "salesOrder_distChannel", "salesOrder_division", "salesOrder_dealer", "salesOrder_plant"
                ]
                // this._busyDialog.open();              
                let fieldValues = await HelperFunction.getAllTypeInputValues(this, inputFields)
                let [salesOrg, sOrderType, orderDesc, sDistChannel, sDivision, sDealer, sPlant] = fieldValues
                let oPayload = {
                    "SalesOrderType": sOrderType || "",
                    "SalesOrganization": salesOrg || "",
                    "DistributionChannel": sDistChannel || "",
                    "OrganizationDivision": sDivision || "",
                    "SoldToParty": sDealer || "",
                    "to_Item": [
                        {
                            "Material": itemMaterial,
                            "RequestedQuantity": materialQty || "1",
                            "ProductionPlant": sPlant || "",
                            "StorageLocation": "",
                            "SalesOrderItemText": orderDesc
                        }]
                }
                this._sendToBackend(oPayload, inputFields);
            }
            catch (error) {
                console.error("Error in onClickSumbitButton:", error);
                sap.m.MessageToast.show("Failed to submit production order.");
            }
        },

        inputFieldHide: function (inputIDs) {
            if (Array.isArray(inputIDs)) {
                inputIDs.forEach(id => {
                    let input = this.byId(id)
                    input ? input.setVisible(false) : console.log(`ID - ${id} not Found`)
                })
            }
            return []
        },

        nMappingTypeChange: function (oEvent) {

    const sKey = oEvent.getSource().getSelectedKey();
    const oSelect = oEvent.getSource();
    const sPreviousKey = this._sPreviousMappingType || "LEVEL3";

    sap.m.MessageBox.confirm(
        "Changing mapping type may reset scanned data.\n\nDo you want to continue?",
        {
            title: "Confirm Mapping Change",
            icon: sap.m.MessageBox.Icon.WARNING,
            actions: [
                sap.m.MessageBox.Action.YES,
                sap.m.MessageBox.Action.NO
            ],
            emphasizedAction: sap.m.MessageBox.Action.YES,

            onClose: function (sAction) {

                if (sAction === sap.m.MessageBox.Action.YES) {

                    if (sKey === "LEVEL3") {
                        this.byId("ocScannerBox").setVisible(true);
                    } else {
                        this.byId("ocScannerBox").setVisible(false);
                    }

                    this._sPreviousMappingType = sKey;

                } else {
                    oSelect.setSelectedKey(sPreviousKey);
                }

            }.bind(this)
        }
    );
},
onMappingTypeChange: function (oEvent) {
    const sKey = oEvent.getSource().getSelectedKey();
    const oSelect = oEvent.getSource();
    const sPreviousKey = this._sPreviousMappingType || "LEVEL3";

    sap.m.MessageBox.confirm(
        "Changing mapping type will reset scanned data.\n\nDo you want to continue?",
        {
            title: "Confirm Mapping Change",
            icon: sap.m.MessageBox.Icon.WARNING,
            actions: [sap.m.MessageBox.Action.YES, sap.m.MessageBox.Action.NO],
            emphasizedAction: sap.m.MessageBox.Action.YES,
            onClose: function (sAction) {
                if (sAction === sap.m.MessageBox.Action.YES) {

                    // Reset stored values
                    ocidValue = null;
                    this.iCID = null;
                    this.mappedOCIDs = [];

                    // Reset table
                    this.getView().setModel(
                        new sap.ui.model.json.JSONModel([]),
                        "salesOrderModelData"
                    );

                    // OC scanner show/hide
                    this.byId("ocScannerBox").setVisible(sKey === "LEVEL3");

                    this._sPreviousMappingType = sKey;
                    sap.m.MessageToast.show("Mapping type changed.");
                } else {
                    oSelect.setSelectedKey(sPreviousKey);
                }
            }.bind(this)
        }
    );
},

DeleteRow: function (oEvent) {

    const oItem = oEvent.getSource().getParent();
    const oContext = oItem.getBindingContext("salesOrderModelData");
    const sPath = oContext.getPath();

    const oModel = this.getView().getModel("salesOrderModelData");
    const aData = oModel.getProperty("/");

    const iIndex = parseInt(sPath.split("/")[1]);

    sap.m.MessageBox.confirm(
        "Do you want to remove this material from mapping?",
        {
            title: "Confirm Removal",
            icon: sap.m.MessageBox.Icon.WARNING,
            actions: [
                sap.m.MessageBox.Action.YES,
                sap.m.MessageBox.Action.NO
            ],
            emphasizedAction: sap.m.MessageBox.Action.YES,

            onClose: function (sAction) {

                if (sAction === sap.m.MessageBox.Action.YES) {

                    aData.splice(iIndex, 1);
                    oModel.setProperty("/", aData);

                    sap.m.MessageToast.show("Material removed successfully");
                }

            }
        }
    );
},
_getTotalScannedQuantity: async function (salesOrder, item) {
    const oModel = this.getOwnerComponent().getModel();
    
    try {
        const result = await oModel.bindContext(
            `/getTotalScannedQuantity(SalesOrder='${salesOrder}',Item='${item || ''}')`
        ).requestObject();
        
        console.log("Scanned quantity:", result);
        
        return result?.totalQuantity || 0;
        
    } catch (error) {
        console.error("Error getting total scanned quantity:", error);
        return 0;
    }
},

onDeleteRow: function (oEvent) {

    const oView = this.getView();
    const oItem = oEvent.getSource().getParent();
    const oLocalContext = oItem.getBindingContext("salesOrderModelData");
    const oRowData = oLocalContext.getObject();

    const oLocalModel = oView.getModel("salesOrderModelData");
    const aData = oLocalModel.getProperty("/");
    const iIndex = parseInt(oLocalContext.getPath().split("/")[1]);

    const oODataModel = this.getOwnerComponent().getModel();

    sap.m.MessageBox.confirm(
        "Do you want to remove this mapping?",
        {
            title: "Confirm Removal",
            icon: sap.m.MessageBox.Icon.WARNING,
            actions: [
                sap.m.MessageBox.Action.YES,
                sap.m.MessageBox.Action.NO
            ],
            emphasizedAction: sap.m.MessageBox.Action.YES,

            onClose: async (sAction) => {

                if (sAction !== sap.m.MessageBox.Action.YES) return;

                oView.setBusy(true);

                try {

                    const sGroupId = "deleteGroup";
                    const mappingType = oRowData.mappingType; // "3-Level" or "2-Level"

                    // =====================================================
                    // 🥇 CASE 1 → BOX DELETE (Same for both levels)
                    // =====================================================
                    if (oRowData.BoxID && oRowData.BoxID !== "") {

                        const oBinding = oODataModel.bindContext(
                            `/MaterialBox('${oRowData.BoxID}')`,
                            null,
                            { $$updateGroupId: sGroupId }
                        );

                        await oBinding.requestObject();

                        oBinding.getBoundContext().setProperty("ICID", "");

                        await oODataModel.submitBatch(sGroupId);

                        // ✔ UI update - remove only Box fields
                        aData[iIndex].BoxID = "";
                        aData[iIndex].material = "";
                        aData[iIndex].batchId = "";
                        aData[iIndex].piece = "";

                        sap.m.MessageToast.show("Box removed from IC");
                    }

                    // =====================================================
                    // 🥈 CASE 2 → IC DELETE
                    // =====================================================
                    else if (oRowData.ICID && oRowData.ICID !== "") {

                        const oICBinding = oODataModel.bindContext(
                            `/InnerCont('${oRowData.ICID}')`,
                            null,
                            { $$updateGroupId: sGroupId }
                        );

                        await oICBinding.requestObject();
                        const oICContext = oICBinding.getBoundContext();

                        // ✅ Check mapping type
                        if (mappingType === "3-Level") {
                            // 3-Level: Remove IC from OC (clear OCID)
                            oICContext.setProperty("OCID", "");
                            sap.m.MessageToast.show("IC removed from OC");
                            
                        } else if (mappingType === "2-Level") {
                            // 2-Level: Unmap IC from Sales Order (clear SalesOrder + Item)
                            oICContext.setProperty("SalesOrder", "");
                            oICContext.setProperty("Item", "");
                            sap.m.MessageToast.show("IC unmapped from Sales Order");
                        }

                        await oODataModel.submitBatch(sGroupId);

                        // ✔ UI update - remove IC and all child data
                        aData[iIndex].ICID = "";
                        aData[iIndex].BoxID = "";
                        aData[iIndex].material = "";
                        aData[iIndex].batchId = "";
                        aData[iIndex].piece = "";
                    }

                    // =====================================================
                    // 🥉 CASE 3 → OC DELETE (Only for 3-Level)
                    // =====================================================
                    else if (oRowData.ocId && oRowData.ocId !== "") {

                        if (mappingType !== "3-Level") {
                            sap.m.MessageBox.error("Invalid operation: OC delete only applicable for 3-Level mapping.");
                            return;
                        }

                        const oOCBinding = oODataModel.bindContext(
                            `/OuterContainer('${oRowData.ocId}')`,
                            null,
                            { $$updateGroupId: sGroupId }
                        );

                        await oOCBinding.requestObject();
                        const oOCContext = oOCBinding.getBoundContext();

                        // Clear Sales Order mapping
                        oOCContext.setProperty("Item", "");
                        oOCContext.setProperty("SalesOrder", "");

                        await oODataModel.submitBatch(sGroupId);

                        // ✔ Remove entire row from UI
                        aData.splice(iIndex, 1);

                        sap.m.MessageToast.show("OC unmapped from Sales Order");
                    }

                    else {
                        sap.m.MessageBox.error("No valid mapping found.");
                        return;
                    }

                    // ✅ Update model
                    oLocalModel.setProperty("/", aData);
                    
                    // ✅ Recalculate total quantity
                    this._calculateTotalQuantity();

                } catch (error) {
                    console.error("Delete error:", error);
                    sap.m.MessageBox.error("Failed to remove mapping: " + (error.message || "Unknown error"));
                }

                finally {
                    oView.setBusy(false);
                }
            }
        }
    );
}
,




        //  used to send the payload on entity and calling from onClickSumbitButton method
        _sendToBackend: async function (oPayload, inputFields) {
            try {
                let descInput = ["dealerDessc", "salesOrder_distChannelDesc", "plantDesc", "salesOrder_salesOrgDesc", "salesOrder_divisionDesc"]
                let oModel = this.getOwnerComponent().getModel();
                let oBindList = oModel.bindList("/A_SalesOrder");

                oBindList.create(oPayload, true);
                oBindList.attachCreateCompleted((oEvent) => {
                    let params = oEvent.getParameters();

                    if (params.success) {
                        let response = params.context.getObject();
                        let SalesOrder = response.SalesOrder;

                        sap.m.MessageBox.success("Sales Order: " + SalesOrder, {
                            title: "Sales Order Created",
                            onClose: async () => {
                                await this._onUpdateOcData(SalesOrder, oPayload.SoldToParty, false);
                                HelperFunction._clearInputValues(this, inputFields);
                                this.inputFieldHide(descInput)
                                setTimeout(() => {
                                    this._busyDialog.close()
                                }, 1000);
                            }
                        });
                    }
                });
            } catch (error) {
                console.error("Error in _sendToBackend:", error);
                sap.m.MessageToast.show("Failed to send data to the backend.");
            }
        },

        onClickSubmitButton: async function () {
    try {
        const sMappingType = this.byId("mappingTypeSelect").getSelectedKey();
        
       let salesOrderNo = this.byId("salesOrderInput").getValue();
        
        if (!salesOrderNo) {
            return sap.m.MessageToast.show("Please enter Sales Order number");
        }
        
        if (sMappingType === "LEVEL3") {
            if (!ocidValue) {
                return sap.m.MessageToast.show("Please scan an OC QR code before submitting");
            }
            
            this._onUpdateOcData(salesOrderNo, true);
        }
        
        else if (sMappingType === "LEVEL2") {
            if (!this.iCID) {
                return sap.m.MessageToast.show("Please scan an IC QR code before submitting");
            }
            
            this._onUpdateIcData(salesOrderNo, true);
        }
        
    } catch (error) {
        console.error("Error in onClickSubmitButton:", error);
        sap.m.MessageToast.show("Failed to submit: " + (error.message || "Unknown error"));
    }
},

        // method is used for updating the sales order in OC and calling from onClickSumbitButton method
        _onUpdateOcData: async function (salesId,flag) {

    let status = "Mapped";
    let oModel = this.getOwnerComponent().getModel();

    let ocid = Array.isArray(ocidValue) ? ocidValue[0] : ocidValue;
    ocid = (ocid || "").trim();

    if (!ocid) {
        return sap.m.MessageToast.show("Invalid OC ID.");
    }

    try {
        let oContext = null;

        try {
            const oBindContext = oModel.bindContext(`/OuterContainer(OCID='${ocid}')`, null, {
                $$ownRequest: true,
                $$updateGroupId: "updateGroup"
            });

            await oBindContext.requestObject();
            oContext = oBindContext.getBoundContext();

        } catch (e) {
            console.warn("Direct bindContext lookup failed → switching to filter mode", e);
        }

        if (!oContext) {

            const oBindList = oModel.bindList("/OuterContainer", null, null, null, {
                $$ownRequest: true,
            });

            const aFilter = new sap.ui.model.Filter("OCID", sap.ui.model.FilterOperator.EQ, ocid);
            oBindList.filter([aFilter]);

            const aContexts = await oBindList.requestContexts(0, Infinity);

            oContext = aContexts.find(ctx => ctx.getObject().OCID === ocid);

            if (!oContext) {
                return sap.m.MessageBox.error("No matching OuterContainer entity found");
            }
        }

        oContext.setProperty("SalesOrder", salesId);
        oContext.setProperty("Status", status);
        oContext.setProperty("Item", this.salesOrderItem);

        await oModel.submitBatch("updateGroup");

        if (flag) {
            sap.m.MessageBox.success("QR code successfully mapped to Sales Order: " + salesId, {
                title: "Mapping Successful",
                onClose: async () => {
                    this._loadContainerTableData();
                }
            });
        }

    } catch (error) {
        console.error("Error in _onUpdateOcData:", error);
        sap.m.MessageBox.error("Update failed: " + (error.message || "Unknown error"));
    }
},
_onUpdateIcData: async function (salesId, flag) {
    let status = "Mapped";
    let oModel = this.getOwnerComponent().getModel();
    
    let icid = this.iCID;
    
    if (!icid || icid.trim() === "") {
        return sap.m.MessageToast.show("Invalid IC ID.");
    }
    
    try {
        const sGroupId = "updateGroup";
        let oContext = null;
        
        // ✅ Try direct binding first
        try {
            const oBindContext = oModel.bindContext(
                `/InnerCont('${icid}')`,  // ✅ FIXED: InnerCont not InnerContainer
                null, 
                {
                    $$updateGroupId: sGroupId
                }
            );
            
            await oBindContext.requestObject();
            oContext = oBindContext.getBoundContext();
            
            console.log("IC found via direct binding:", oContext.getObject());
            
        } catch (e) {
            console.warn("Direct bindContext failed, using filter:", e);
        }
        
        // ✅ Fallback: Filter method
        if (!oContext) {
            const oBindList = oModel.bindList("/InnerCont", null, null, null, {  // ✅ FIXED
                $$updateGroupId: sGroupId
            });
            
            const aFilter = new sap.ui.model.Filter("ICID", "EQ", icid);
            oBindList.filter([aFilter]);
            
            const aContexts = await oBindList.requestContexts(0, Infinity);
            oContext = aContexts.find(ctx => ctx.getObject().ICID === icid);
            
            if (!oContext) {
                return sap.m.MessageBox.error(`IC ${icid} not found in system`);
            }
            
            console.log("IC found via filter:", oContext.getObject());
        }
        
        // ✅ Validate: IC should not be part of any OC (2-Level only)
        const icData = oContext.getObject();
        if (icData.OCID && icData.OCID.trim() !== "") {
            return sap.m.MessageBox.error(
                `Cannot update IC ${icid} - it is part of OC ${icData.OCID}.\n\n` +
                `This is a 3-Level mapping. Please submit via OC.`
            );
        }
        
        // ✅ Update IC with Sales Order
        console.log(`Setting SalesOrder: ${salesId}, Item: ${this.salesOrderItem}`);
        
        oContext.setProperty("SalesOrder", salesId);
        
        if (this.salesOrderItem) {
            oContext.setProperty("Item", this.salesOrderItem);
        }
        
        // ✅ Submit batch
        await oModel.submitBatch(sGroupId);
        
        console.log("IC updated successfully");
        
        if (flag) {
            sap.m.MessageBox.success(
                `IC successfully mapped to Sales Order: ${salesId}`, 
                {
                    title: "Mapping Successful (2-Level)",
                    onClose: async () => {
                        await this._loadContainerTableData();
                        
                        // Clear IC scan
                        this.iCID = null;
                        
                        // Optional: Clear input fields
                        this.byId("salesOrder_salesOrder")?.setValue("");
                        this.byId("salesOrder_dealerId")?.setValue("");
                    }
                }
            );
        }
        
    } catch (error) {
        console.error("Error in _onUpdateIcData:", error);
        sap.m.MessageBox.error("Update failed: " + (error.message || "Unknown error"));
    }
},
onPressBoxQrScanner: async function (oEvent) {
    const oTable = this.byId("salesOrderCreate_Table");
    
    if (oEvent.getParameter("cancelled")) {
        return sap.m.MessageToast.show("Scan cancelled", { duration: 1000 });
    }
    
    const scanResult = oEvent.getParameter("text");
    console.log("scanResult", scanResult);
    let boxId = "";
    let boxQRCode = "";
    
    try {
        const parsed = JSON.parse(scanResult);
        boxQRCode = parsed.QRCode;
        boxId = parsed.ID;
    } catch (e) {
        boxQRCode = scanResult?.split("/")?.[6] || "";
    }
    
    if (!boxQRCode || !boxQRCode.includes("Box")) {
        return sap.m.MessageToast.show("Invalid QR Code. Please scan a valid Box QR.", { duration: 2000 });
    }
    
    try {
        oTable.setBusy(true);
        const oModel = this.getOwnerComponent().getModel();
        
        // ✅ STEP 1: Get box details first (to know piece count)
        let boxMaterial = "";
        let boxPiece = 0;
        
        if (!boxId) {
            const oBindContext = oModel.bindContext(`/getBoxByQRCode(BoxQRCode='${boxQRCode}')`, null, {
                $$ownRequest: true
            });
            let oData = await oBindContext.requestObject();
            boxId = oData ? oData.BoxID : "";
            boxMaterial = oData ? oData.Material : "";
            boxPiece = Number(oData?.Piece || 0);
        }
        
        // ✅ STEP 2: Get ACTUAL scanned quantity from backend
        // const totalScannedQty = await this._getTotalScannedQuantity(this.salesOrder, this.salesOrderItem);
        const totalScannedQty = 0;
        
        console.log(`Current scanned: ${totalScannedQty}, Box piece: ${boxPiece}, SO Total: ${this.salesOrderTotalQuantity}`);
        
        // ✅ STEP 3: Validate BEFORE scanning
        if (this.salesOrderTotalQuantity) {
            const wouldBeTotal = totalScannedQty + boxPiece;
            
            if (wouldBeTotal > Number(this.salesOrderTotalQuantity)) {
                return sap.m.MessageBox.warning(
                    `Cannot scan this box!\n\n` +
                    `Sales Order Quantity: ${this.salesOrderTotalQuantity}\n` +
                    `Already Scanned: ${totalScannedQty}\n` +
                    `This Box Quantity: ${boxPiece}\n` +
                    `Would be Total: ${wouldBeTotal}\n\n` +
                    `Exceeds allowed quantity by ${wouldBeTotal - Number(this.salesOrderTotalQuantity)} pieces.`,
                    {
                        title: "Quantity Limit Exceeded",
                        actions: [sap.m.MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK
                    }
                );
            }
        }
        
        // ✅ STEP 4: Determine mapping type
        const sMappingType = this.byId("mappingTypeSelect")?.getSelectedKey() || "LEVEL3";
        
        let selectedIcCode = "";
        
        // ============================================================
        // ✅ 3-LEVEL MAPPING: Get ICs from OC
        // ============================================================
        if (sMappingType === "LEVEL3") {
            
            if (!ocidValue) {
                return sap.m.MessageToast.show("Please scan an OC QR before scanning Box.");
            }
            
            const tableModel = this.getView().getModel("salesOrderModelData");
            const aData = tableModel ? tableModel.getData() : [];
            
            if (!aData || aData.length === 0 || !aData[0]?.ICID) {
                return sap.m.MessageToast.show(
                    "Please scan an IC QR code before proceeding."
                );
            }
            
            const ICIdData = await this._getICIdData(ocidValue);
            const idData = ICIdData.map(item => item.ICID);

            if (!idData.length) {
                return sap.m.MessageToast.show("No ICs found under current OC.");
            }

            if (idData.length > 1) {
                const dModel = new sap.ui.model.json.JSONModel(idData);
                this.getView().setModel(dModel, "dialogIcListModel");

                await HelperFunction._openValueHelpDialog(
                    this,
                    "icListDialog",
                    "com.glassco.qrmappingapp.fragments.ICsListValueHelp"
                );

                selectedIcCode = await this.onICCodeSelection();
            } else {
                selectedIcCode = idData[0];
            }
        }
        
        // ============================================================
        // ✅ 2-LEVEL MAPPING: Use directly scanned IC
        // ============================================================
        else if (sMappingType === "LEVEL2") {
            
            if (!this.iCID) {
                return sap.m.MessageToast.show(
                    "Please scan an IC QR code before scanning Box.", 
                    { duration: 2000 }
                );
            }
            
            selectedIcCode = this.iCID;
        }

        if (!selectedIcCode) {
            console.log("IC selection cancelled or not available");
            return;
        }
        
        // ✅ Material validation (optional)
        // let isMaterialExist = await this.validateMaterialV4(this.salesOrder, this.salesOrderItem, boxMaterial);
        
        // ✅ Assign box to IC
        const oAction = oModel.bindContext("/assignBoxToIC(...)");
        oAction.setParameter("BoxID", boxId);
        oAction.setParameter("ICID", selectedIcCode);

        await oAction.execute();

        const result = oAction.getBoundContext().getObject();
        
        sap.m.MessageToast.show(
            `${result.BoxID} assigned to IC ${result.ICID}`, 
            { duration: 1500 }
        );
        
        await this._loadContainerTableData();
        
    } catch (error) {
        console.error("Error in onPressBoxQrScanner:", error);
        sap.m.MessageToast.show("Box Scan failed: " + (error.message || "Unknown error"));
    } finally {
        oTable.setBusy(false);
    }
},

nPressBoxQrScanner: async function (oEvent) {
    const sMappingType = this.byId("mappingTypeSelect").getSelectedKey();

    let totalScannedPieces = this.byId("totalQtyText")?.getText();
    const scannedQty = Number(totalScannedPieces.match(/\d+/)?.[0] || 0);
    if (scannedQty >= Number(this.salesOrderTotalQuantity)) {
        return sap.m.MessageToast.show("Quantity exceeded!");
    }

    const oTable = this.byId("salesOrderCreate_Table");
    if (oEvent.getParameter("cancelled")) {
        return sap.m.MessageToast.show("Scan cancelled", { duration: 1000 });
    }

    const scanResult = oEvent.getParameter("text");
    let boxId = "";
    let boxQRCode = "";

    try {
        const parsed = JSON.parse(scanResult);
        boxQRCode = parsed.QRCode;
        boxId = parsed.ID;
    } catch (e) {
        boxQRCode = scanResult?.split("/")?.[6] || "";
    }

    if (!boxQRCode || !boxQRCode.includes("Box")) {
        return sap.m.MessageToast.show("Invalid QR Code. Please scan a valid Box QR.", { duration: 2000 });
    }

    try {
        oTable.setBusy(true);
        const oModel = this.getOwnerComponent().getModel();
        let selectedIcCode = "";

        // ============================================================
        // LEVEL3: OC ke under ICs fetch karo
        // ============================================================
        if (sMappingType === "LEVEL3") {
            const tableModel = this.getView().getModel("salesOrderModelData");
            const aData = tableModel ? tableModel.getData() : [];

            if (!aData || aData.length === 0 || !aData[0]?.ICID) {
                return sap.m.MessageToast.show("Please scan an IC QR code before proceeding.");
            }

            if (!ocidValue) {
                return sap.m.MessageToast.show("Please scan an OC QR before scanning Box.");
            }

            const ICIdData = await this._getICIdData(ocidValue);
            const idData = ICIdData.map(item => item.ICID);

            if (!idData.length) {
                return sap.m.MessageToast.show("No ICs found under current OC.");
            }

            if (idData.length > 1) {
                const dModel = new sap.ui.model.json.JSONModel(idData);
                this.getView().setModel(dModel, "dialogIcListModel");
                await HelperFunction._openValueHelpDialog(
                    this,
                    "icListDialog",
                    "com.glassco.qrmappingapp.fragments.ICsListValueHelp"
                );
                selectedIcCode = await this.onICCodeSelection();
            } else {
                selectedIcCode = idData[0];
            }

        // ============================================================
        // LEVEL2: Directly stored iCID use karo
        // ============================================================
        } else if (sMappingType === "LEVEL2") {
            if (!this.iCID) {
                return sap.m.MessageToast.show("Please scan an IC QR before scanning Box.", { duration: 2000 });
            }
            selectedIcCode = this.iCID;
        }

        if (!selectedIcCode) {
            console.log("IC selection cancelled or not available");
            return;
        }

        // Box material fetch karo (agar boxId nahi hai)
        let boxMaterial = "";
        if (!boxId) {
            const oBindContext = oModel.bindContext(`/getBoxByQRCode(BoxQRCode='${boxQRCode}')`, null, {
                $$ownRequest: true
            });
            let oData = await oBindContext.requestObject();
            boxId = oData ? oData.BoxID : "";
            boxMaterial = oData ? oData.Material : "";
        }

        // Material validation (optional — currently commented out)
        await this.validateMaterialV4(this.salesOrder, this.salesOrderItem, boxMaterial);

        // Box ko IC se assign karo
        const oAction = oModel.bindContext("/assignBoxToIC(...)");
        oAction.setParameter("BoxID", boxId);
        oAction.setParameter("ICID", selectedIcCode);
        await oAction.execute();

        const result = oAction.getBoundContext().getObject();
        sap.m.MessageToast.show(`${result.BoxID} assigned to IC ${result.ICID}`, { duration: 1500 });

        await this._loadContainerTableData();

    } catch (error) {
        console.error("Error in onPressBoxQrScanner:", error);
        sap.m.MessageToast.show("Box Scan failed: " + (error.message || "Unknown error"));
    } finally {
        oTable.setBusy(false);
    }
},


        nPressBoxQrScanner: async function (oEvent) {
            let totalScannedPieces = this.byId("totalQtyText")?.getText();
            const scannedQty = Number(totalScannedPieces.match(/\d+/)?.[0] || 0);
            if (scannedQty >= Number(this.salesOrderTotalQuantity)) {
                sap.m.MessageToast.show("Quantity exceeded!");
                return
            }

            const oTable = this.byId("salesOrderCreate_Table");
            if (oEvent.getParameter("cancelled")) {
                return sap.m.MessageToast.show("Scan cancelled", { duration: 1000 });
            }
            const scanResult = oEvent.getParameter("text");
            console.log("scanResult", scanResult);
            let boxId = "";
            let boxQRCode = "";
            try {
                const parsed = JSON.parse(scanResult);
                boxQRCode = parsed.QRCode;
                boxId = parsed.ID;
            } catch (e) {
                boxQRCode = scanResult?.split("/")?.[6] || "";
            }
            if (!boxQRCode || !boxQRCode.includes("Box")) {
                return sap.m.MessageToast.show("Invalid QR Code. Please scan a valid Box QR.", { duration: 2000 });
            }
            try {
                oTable.setBusy(true);
                const oModel = this.getOwnerComponent().getModel();
                const tableModel = this.getView().getModel("salesOrderModelData");
                const aData = tableModel ? tableModel.getData() : [];
                if (!aData || aData.length === 0 || !aData[0]?.ICID) {
                    return sap.m.MessageToast.show(
                        "Please scan an IC QR code before proceeding."
                    );
                }
                const ICIdData = await this._getICIdData(ocidValue);
                const idData = ICIdData.map(item => item.ICID);
                console.log("Available ICs under OC:", idData);

                if (!idData.length) {
                    return sap.m.MessageToast.show("No ICs found under current OCs.");
                }

                let selectedIcCode = "";
                if (idData.length > 1) {
                    const dModel = new sap.ui.model.json.JSONModel(idData);
                    this.getView().setModel(dModel, "dialogIcListModel");

                    await HelperFunction._openValueHelpDialog(
                        this,
                        "icListDialog",
                        "com.glassco.qrmappingapp.fragments.ICsListValueHelp"
                    );

                    selectedIcCode = await this.onICCodeSelection();
                } else {
                    selectedIcCode = idData[0];
                }

                if (!selectedIcCode) {
                    console.log("IC selection cancelled");
                    return;
                }
                let boxMaterial = "";
                if (!boxId) {
                    const oBindContext = oModel.bindContext(`/getBoxByQRCode(BoxQRCode='${boxQRCode}')`, null, {
                        $$ownRequest: true
                    });
                    let oData = await oBindContext.requestObject();
                    boxId = oData ? oData.BoxID : "";
                    boxMaterial = oData ? oData.Material : ""
                }
                let isMaterialExist =await this.validateMaterialV4(this.salesOrder,this.salesOrderItem,boxMaterial);
                // if(!isMaterialExist){
                //      sap.m.MessageToast.show("Material mismatch. Scan the correct material QR.");
                //      return
                // }
                const oAction = oModel.bindContext("/assignBoxToIC(...)");
                oAction.setParameter("BoxID", boxId);
                oAction.setParameter("ICID", selectedIcCode);

                await oAction.execute();

                const result = oAction.getBoundContext().getObject();
                console.log("Action result:", result);
                    sap.m.MessageToast.show(`${result.BoxID} assigned to IC ${result.ICID}`, {
                        duration: 1500
                    });                
                await this._loadContainerTableData();
            } catch (error) {
                console.error("Error in onPressBoxQrScanner:", error);
                sap.m.MessageToast.show("Box Scan failed: " + (error.message || "Unknown error"));
            } finally {
                oTable.setBusy(false);
            }
        },

        validateMaterialV4 :async function(salesOrder, salesItem, material) {
             const oModel = this.getOwnerComponent().getModel();
     
             const paddedItem = (salesItem || '').toString().padStart(6, '0');
     
             const oAction = oModel.bindContext("/validateSalesOrderMaterial(...)");
             oAction.setParameter("SalesOrder", salesOrder);
             oAction.setParameter("SalesOrderItem", paddedItem);
             oAction.setParameter("Material", material);
     
            try {
            await oAction.execute(); 

            const oResultObj = oAction.getBoundContext().getObject(); 
            console.log("result data",oResultObj)
            const bValue = (typeof oResultObj === "object" && "value" in oResultObj)
            ? oResultObj.value
            : oResultObj;

            return bValue[0].isCorrect;

          } catch (err) {
            console.error("validateMaterialV4 error:", err);
          } finally {
            if (oAction && oAction.destroy) oAction.destroy();
          }
        },


        onICDialogCancel: function () {
            const oTable = this.byId("salesOrderCreate_Table");
            oTable.setBusy(false);
        },


        // this method is used to get the data during qr scan with encrypt and decrypt functionality
        PressBoxQrScanner: async function (oEvent) {
            const oTable = this.byId("salesOrderCreate_Table");
            if (oEvent.getParameter("cancelled")) {
                sap.m.MessageToast.show("Scan cancelled", { duration: 1000 });
                return;
            }

            const scannedText = oEvent.getParameter("text");
            if (!scannedText) {
                sap.m.MessageToast.show("No data found in scan", { duration: 1000 });
                return;
            }
            try {
                oTable.setBusy(true);
                const dModel = this.getView().getModel();
                const encodedParam = encodeURIComponent(scannedText);
                const dBindList = dModel.bindList(`/getDecryptedQR(encryptedQR='${encodedParam}')`);

                let scanContext = await dBindList.requestContexts(0, Infinity);
                let scanResult = scanContext.map(context => context.getObject());
                const { SerialNo } = scanResult[0];
                if (!SerialNo) {
                    sap.m.MessageToast.show("Not a valid QR for scan", { duration: 1000 });
                    return;
                }

                const oModel = this.getOwnerComponent().getModel();
                const oBindList = oModel.bindList("/MaterialBox");
                const aFilter = new sap.ui.model.Filter({
                    path: "SerialNo",
                    operator: sap.ui.model.FilterOperator.EQ,
                    value1: SerialNo
                });
                const aContexts = await oBindList.filter(aFilter).requestContexts();
                if (aContexts.length === 0) {
                    sap.m.MessageBox.error("No matching entity found for Box QR Code.");
                    return;
                }
                const oContext = aContexts[0];
                const oData = oContext.getObject();
                const batchID = oData.BatchID;
                const serial = oData.SerialNo;
                console.log("Fetched BatchID:", batchID);
                console.log("Fetched Serial:", serial);
                const ICIdData = await this._getICIdData(ocidValue);
                const idData = ICIdData.map(item => item.ICID);
                console.log("Resolved ICIdData:", idData);
                let selectedIcCode = "";
                if (idData.length > 1) {
                    const dModel = new JSONModel(idData);
                    this.getView().setModel(dModel, "dialogIcListModel");
                    await HelperFunction._openValueHelpDialog(this, "icListDialog", "com.glassco.qrmappingapp.fragments.ICsListValueHelp");
                    selectedIcCode = await this.onICCodeSelection();
                } else {
                    selectedIcCode = idData[0];
                }
                if (selectedIcCode) {
                    oContext.setProperty("IC_ICID", selectedIcCode);
                    oContext.setProperty("BatchID", batchID);
                    await oModel.submitBatch("updateGroup");
                    await this._loadContainerTableData();
                    setTimeout(() => {
                        sap.m.MessageToast.show("Data updated successfully!");
                    }, 0);
                } else {
                    console.log("IC code not selected");
                }
            } catch (error) {
                console.error("Error processing scan:", error);
                sap.m.MessageBox.error("An error occurred: " + (error.message || "Unknown error"));
            } finally {
                oTable.setBusy(true);
            }
        },


        // method is used for opening the ic's value help
        onICCodeSelection: function () {
            return new Promise((resolve, reject) => {
                const oDialog = this.byId("icListDialog");

                if (!oDialog) {
                    reject(new Error("Dialog not found"));
                    return;
                }
                oDialog.attachConfirm((oEvent) => {
                    const sSelect = oEvent.getParameter("selectedItem");
                    if (sSelect) {
                        const sValue = sSelect.getTitle();
                        resolve(sValue);
                    } else {
                        reject(new Error("No item selected"));
                    }
                });
            });
        },

        // method is used to get the total IC and calling from onPressBoxQrScanner 
        _getICIdData: async function (ocId) {
            const oModel = this.getOwnerComponent().getModel();
            const oBindContext = oModel.bindContext(`/getICsByOC(OCID='${ocId}')`);
            const icList = await oBindContext.requestObject();
            console.log("ICs from backend:", icList);
            return icList?.value || [];
        },

        nPressIcQrScanner: async function (oEvent) {
            debugger
    const oModel = this.getOwnerComponent().getModel();
    const sMappingType = this.byId("mappingTypeSelect").getSelectedKey(); // "LEVEL3" or "LEVEL2"

    if (oEvent.getParameter("cancelled")) {
        return sap.m.MessageToast.show("Scan cancelled", { duration: 1000 });
    }

    const scanResult = oEvent.getParameter("text");
    let scannedICID = scanResult?.split("/")?.[6] || "";
    scannedICID = scannedICID.replace(/^"+|"+$/g, "");

    if (!scannedICID || !scannedICID.includes("IC")) {
        return sap.m.MessageToast.show("Invalid IC QR Code.", { duration: 2000 });
    }

    // ✅ LEVEL3: OC mandatory hai
    if (sMappingType === "LEVEL3") {
        if (!ocidValue) {
            return sap.m.MessageToast.show("Please scan an OC QR before mapping.", { duration: 1500 });
        }

        if (Array.isArray(ocidValue)) {
            if (ocidValue.length === 0)
                return sap.m.MessageToast.show("OC QR not valid.", { duration: 1500 });
            if (ocidValue.length > 1)
                return sap.m.MessageToast.show("Please scan only one OC.", { duration: 1500 });
            ocidValue = ocidValue[0];
        }

        ocidValue = String(ocidValue).trim().replace(/^"+|"+$/g, "");

        try {
            const oAction = oModel.bindContext("/mapICToOuterContainer(...)");
            oAction.setParameter("ICID", scannedICID);
            oAction.setParameter("OCID", ocidValue);
            await oAction.execute();
            const result = oAction.getBoundContext().getObject();

            sap.m.MessageToast.show(
                result?.value || "IC mapped to OC successfully.",
                { duration: 1500 }
            );
            await this._loadContainerTableData();

        } catch (error) {
            console.error("Error in onPressIcQrScanner (LEVEL3):", error);
            sap.m.MessageToast.show("Error: " + (error.message || "Something went wrong"));
        }

    // ✅ LEVEL2: Sirf IC store karo, OC ki zarurat nahi
    } else if (sMappingType === "LEVEL2") {
        try {
            // IC ko validate karo backend se
            const oBindContext = oModel.bindContext(
                `/InnerCont('${scannedICID}')`,
                null,
                { $$ownRequest: true }
            );
            const icData = await oBindContext.requestObject();

            if (!icData) {
                return sap.m.MessageToast.show("IC not found.", { duration: 2000 });
            }

            // Already mapped to a Sales Order check
            if (icData.SalesOrder) {
                return sap.m.MessageToast.show(
                    `IC already mapped with Sales Order: ${icData.SalesOrder}`,
                    { duration: 2000 }
                );
            }

            // IC valid hai — store karo
            this.iCID = scannedICID;

            sap.m.MessageToast.show(`IC ${scannedICID} scanned successfully!`, { duration: 1500 });
            await this._loadContainerTableData(); // IC ke basis pe table load karo

        } catch (error) {
            console.error("Error in onPressIcQrScanner (LEVEL2):", error);
            sap.m.MessageToast.show("Error: " + (error.message || "Something went wrong"));
        }
    }
},

onPressIcQrScanner: async function (oEvent) {
    const oModel = this.getOwnerComponent().getModel();
    const sMappingType = this.byId("mappingTypeSelect").getSelectedKey(); // "LEVEL3" or "LEVEL2"
    
    if (oEvent.getParameter("cancelled")) {
        return sap.m.MessageToast.show("Scan cancelled", { duration: 1000 });
    }
    
    const scanResult = oEvent.getParameter("text");
    let scannedICID = scanResult?.split("/")?.[6] || "";
    scannedICID = scannedICID.replace(/^"+|"+$/g, "");
    
    if (!scannedICID || !scannedICID.includes("IC")) {
        return sap.m.MessageToast.show("Invalid IC QR Code.", { duration: 2000 });
    }
    
    // ============================================================
    // ✅ LEVEL3: OC mandatory hai
    // ============================================================
    if (sMappingType === "LEVEL3") {
        if (!ocidValue) {
            return sap.m.MessageToast.show("Please scan an OC QR before mapping.", { duration: 1500 });
        }
        
        if (Array.isArray(ocidValue)) {
            if (ocidValue.length === 0)
                return sap.m.MessageToast.show("OC QR not valid.", { duration: 1500 });
            if (ocidValue.length > 1)
                return sap.m.MessageToast.show("Please scan only one OC.", { duration: 1500 });
            ocidValue = ocidValue[0];
        }
        
        ocidValue = String(ocidValue).trim().replace(/^"+|"+$/g, "");
        
        try {
            const oAction = oModel.bindContext("/mapICToOuterContainer(...)");
            oAction.setParameter("ICID", scannedICID);
            oAction.setParameter("OCID", ocidValue);
            await oAction.execute();
            
            const result = oAction.getBoundContext().getObject();
            sap.m.MessageToast.show(
                result?.value || "IC mapped to OC successfully.",
                { duration: 1500 }
            );
            
            await this._loadContainerTableData();
            
        } catch (error) {
            console.error("Error in onPressIcQrScanner (LEVEL3):", error);
            sap.m.MessageToast.show("Error: " + (error.message || "Something went wrong"));
        }
    
    // ============================================================
    // ✅ LEVEL2: Sirf IC store karo, BUT validate OCID
    // ============================================================
    } else if (sMappingType === "LEVEL2") {
        try {
            // IC ko validate karo backend se
            const oBindContext = oModel.bindContext(
                `/InnerContainer('${scannedICID}')`,
                null,
                { $$ownRequest: true }
            );
            const icData = await oBindContext.requestObject();
            
            if (!icData) {
                return sap.m.MessageToast.show("IC not found.", { duration: 2000 });
            }
            
            // ✅ CHECK 1: Already mapped to a Sales Order?
            if (icData.SalesOrder) {
                return sap.m.MessageToast.show(
                    `IC already mapped with Sales Order: ${icData.SalesOrder}`,
                    { duration: 2000 }
                );
            }
            
            // ✅ CHECK 2: Already mapped to an OC? (3-Level se)
            if (icData.OCID && icData.OCID.trim() !== "") {
                return sap.m.MessageBox.warning(
                    `This IC is already mapped to Outer Container: ${icData.OCID}.\n\n` +
                    `In 2-Level mapping, you can only scan ICs that are not part of any OC.\n\n` +
                    `Please use 3-Level mapping mode or scan a different IC.`,
                    {
                        title: "IC Already Mapped to OC",
                        actions: [sap.m.MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK
                    }
                );
            }
            
            // ✅ IC valid hai — store karo
            this.iCID = scannedICID;
            
            sap.m.MessageToast.show(
                `IC ${scannedICID} scanned successfully!`, 
                { duration: 1500 }
            );
            
            await this._loadContainerTableData(); 
            
        } catch (error) {
            console.error("Error in onPressIcQrScanner (LEVEL2):", error);
            sap.m.MessageToast.show("Error: " + (error.message || "Something went wrong"));
        }
    }
},



        onPressOcQrScanner: async function (oEvent) {
            debugger
            const oTable = this.byId("salesOrderCreate_Table");
            let sOrder = this.byId("salesOrder_salesOrder").getValue();
            const scanResult = oEvent.getParameter("text");
            let scannedOCID = scanResult?.split("/").pop();
            if (scannedOCID.endsWith('"')) {
               scannedOCID = scannedOCID.slice(0, -1);
            }
            if (!scannedOCID.includes("OC")) {
                return sap.m.MessageToast.show("Invalid QR Code. Please scan a valid OC QR", { duration: 2000 });
            }
            try {
                oTable.setBusy(true);
                const oModel = this.getOwnerComponent().getModel();
                const sPath = `/OuterContainer('${scannedOCID}')?$expand=_ICs($expand=_Boxes)`;
                const oFunction = oModel.bindContext(sPath);
                const oData = await oFunction.requestObject();
                if (oData?.SalesOrder && oData.SalesOrder !== sOrder) {
                    return sap.m.MessageToast.show(
                        `OC already mapped with Sales Order: ${oData.SalesOrder}`,
                        { duration: 2000 }
                    );
                }

                this.mappedOCIDs = this.mappedOCIDs || [];
                if (!this.mappedOCIDs.includes(scannedOCID)) {
                    this.mappedOCIDs.push(scannedOCID);
                }
                this.mappedOCID = scannedOCID;
                ocidValue = this.mappedOCID;
                const oAction = oModel.bindContext("/scanOC(...)");
                oAction.setParameter("OCID", scannedOCID);
                oAction.setParameter("SalesOrder", sOrder);
                oAction.setParameter("Item", this.salesOrderItem);
                await oAction.execute();
                await this._loadContainerTableData();
                sap.m.MessageToast.show("OC QR successfully mapped!", { duration: 1500 });
            } catch (err) {
                console.error("Error in OC Scan:", err);
                sap.m.MessageToast.show("Something went wrong: " + err.message);
            } finally {
                oTable.setBusy(false);
            }
        },

        // Display the OC's data inside table
        loadContainerTableData: async function () {
            let oTable = this.byId("salesOrderCreate_Table");
            let oModel = this.getOwnerComponent().getModel();
            if (ocidValue) {
                //   let oBindContext = oModel.bindContext(`/getScannedOCData(OCID='${ocidValue}')`);
                try {
                    let ocids = [];
                    if (Array.isArray(ocidValue)) {
                        ocids = ocidValue;
                    } else if (typeof ocidValue === "string" && ocidValue.trim() !== "") {
                        ocids = [ocidValue];
                    } else {
                        console.warn("No OCID available");
                        return;
                    }

                    let allResults = [];


                    oTable.setBusy(true);

                    for (const ocid of ocids) {
                        const sPath = `/OuterContainer('${ocid}')?$expand=_ICs($expand=_Boxes)`;
                        const oFunction = oModel.bindContext(sPath);
                        const allOCIDData = await oFunction.requestObject();
                       
                        console.log("test data",allOCIDData)
                        if (!allOCIDData) continue;

                        let ocId = allOCIDData.OCID;
                        let pOrder = allOCIDData.OrderNo || "";
                        let BatchID = allOCIDData.BatchID || "";
                        let lMaterial = allOCIDData.Material || "";
                        let Status = allOCIDData.Status;
                        let result = [];
                        if (allOCIDData._ICs && allOCIDData._ICs.length > 0) {
                            result = allOCIDData._ICs.flatMap(ic => {
                                if (ic._Boxes && ic._Boxes.length > 0) {
                                    return ic._Boxes.map(box => ({
                                        ICID: ic.ICID,
                                        ICQRCode: ic.ICQRCode,
                                        BoxQRCode: box.BoxID,
                                        material: box.Material,
                                        batchId: box.BatchID,
                                        piece : box.Piece,
                                        pOrder,
                                        BatchID,
                                        ocId,
                                        Status
                                    }));
                                } else {
                                    return { ICID: ic.ICID, ICQRCode: ic.ICQRCode, ocId };
                                }
                            });
                        } else {
                            result.push({ ocId });
                        }

                        allResults.push(...result);
                    }
                    let filterQty = allResults.map(item => item.BoxQRCode);
                    materialQty = filterQty.length;
                    console.log("mapping data",allResults);
                    
                    let tableModel = new sap.ui.model.json.JSONModel(allResults);
                    this.getView().setModel(tableModel, "salesOrderModelData");
                } catch (error) {
                    let errorMessage = sap.ui.getCore().getMessageManager().getMessageModel()?.getData()[0]?.message;
                    console.error("Error fetching IC data:", errorMessage || error);
                } finally {
                    oTable.setBusy(false)
                }
            }
            else {
                try {
                    let oBindContext = oModel.bindContext(`/getScannedICData(ICID='${this.iCID}')`);
                    try {
                        let oData = await oBindContext.requestObject();
                        var allICData = oData;
                        console.log("Scanned IC Data:", allICData);
                    } catch (err) {
                        console.error("Failed to fetch IC data:", err);
                    }
                    if (!allICData || Object.keys(allICData).length === 0) {
                        sap.m.MessageToast.show("No data found for the scanned IC ID.");
                        return;
                    }
                    let icId = allICData.ICID;
                    let icQRCode = allICData.ICQRCode;
                    let BatchID = allICData.BatchID || "";
                    let pOrder = allICData.ProductionOrder || "";
                    let lMaterial = allICData.Material || "";
                    itemMaterial = lMaterial;

                    let result = [];
                    if (allICData.Boxes && allICData.Boxes.length > 0) {
                        result = allICData.Boxes.map(box => ({
                            ICID: icId,
                            ICQRCode: icQRCode,
                            BoxQRCode: box.BoxQRCode,
                            pOrder,
                            mfgDate,
                            expDate,
                            BatchID,
                            lMaterial
                        }));
                    } else {
                        result.push({
                            ICID: icId,
                            ICQRCode: icQRCode,
                            pOrder,
                            mfgDate,
                            expDate,
                            BatchID,
                            lMaterial
                        });
                    }
                    let filterQty = result.map(item => item.BoxQRCode);
                    materialQty = filterQty.length;

                    let tableModel = new sap.ui.model.json.JSONModel(result);
                    this.getView().setModel(tableModel, "salesOrderModelData");

                    let oTable = this.byId("salesOrderCreate_Table")
                    oTable ? oTable.setBusy(false) : console.log("Table not found for displaying data");

                } catch (error) {
                    let errorMessage = sap.ui.getCore().getMessageManager().getMessageModel().getData()[0].message;
                    console.error("Error fetching IC data:", errorMessage);
                    console.error("Error fetching IC data:", error);
                }
            }
        },

        _loadContainerTableData: async function () {
            debugger
    const sMappingType = this.byId("mappingTypeSelect").getSelectedKey();
    let oTable = this.byId("salesOrderCreate_Table");
    let oModel = this.getOwnerComponent().getModel();

    // ============================================================
    // LEVEL3: OC se data load karo
    // ============================================================
    if (sMappingType === "LEVEL3" && ocidValue) {
        try {
            let ocids = Array.isArray(ocidValue)
                ? ocidValue
                : (typeof ocidValue === "string" && ocidValue.trim() !== "" ? [ocidValue] : []);

            if (!ocids.length) {
                console.warn("No OCID available");
                return;
            }

            oTable.setBusy(true);
            let allResults = [];

            for (const ocid of ocids) {
                const sPath = `/OuterContainer('${ocid}')?$expand=_ICs($expand=_Boxes)`;
                const oFunction = oModel.bindContext(sPath);
                const allOCIDData = await oFunction.requestObject();
                if (!allOCIDData) continue;

                let ocId = allOCIDData.OCID;
                let pOrder = allOCIDData.OrderNo || "";
                let Status = allOCIDData.Status;
                let result = [];

                if (allOCIDData._ICs && allOCIDData._ICs.length > 0) {
                    result = allOCIDData._ICs.flatMap(ic => {
                        if (ic._Boxes && ic._Boxes.length > 0) {
                            return ic._Boxes.map(box => ({
                                ICID: ic.ICID,
                                ICQRCode: ic.ICQRCode,
                                BoxID: box.BoxID,
                                material: box.Material,
                                batchId: box.BatchID,
                                piece: box.Piece,
                                pOrder,
                                ocId,
                                Status
                            }));
                        } else {
                            return [{ ICID: ic.ICID, ICQRCode: ic.ICQRCode, ocId }];
                        }
                    });
                } else {
                    result.push({ ocId });
                }
                allResults.push(...result);
            }

            materialQty = allResults.filter(i => i.BoxQRCode).length;
            this.getView().setModel(new sap.ui.model.json.JSONModel(allResults), "salesOrderModelData");

        } catch (error) {
            console.error("Error fetching OC data:", error);
        } finally {
            oTable.setBusy(false);
        }

    // ============================================================
    // LEVEL2: IC se directly data load karo
    // ============================================================
    } else if (sMappingType === "LEVEL2" && this.iCID) {
        try {
            oTable.setBusy(true);
            const oBindContext = oModel.bindContext(`/getScannedICData(ICID='${this.iCID}')`);
            const allICData = await oBindContext.requestObject();

            if (!allICData || Object.keys(allICData).length === 0) {
                sap.m.MessageToast.show("No data found for the scanned IC.");
                return;
            }

            let icId = allICData.ICID;
            let icQRCode = allICData.ICQRCode;
            let pOrder = allICData.ProductionOrder || "";
            itemMaterial = allICData.Material || "";

            let result = [];
            if (allICData.Boxes && allICData.Boxes.length > 0) {
                result = allICData.Boxes.map(box => ({
                    ICID: icId,
                    ICQRCode: icQRCode,
                    BoxID: box.Id || box.BoxID,
                    material: box.Material,
                    batchId: box.BatchID || box.batch,
                    piece: box.Piece || box.piece,
                    pOrder : pOrder || box.orderNo
                }));
            } else {
                result.push({ ICID: icId, ICQRCode: icQRCode, pOrder });
            }

            materialQty = result.filter(i => i.BoxQRCode).length;
            this.getView().setModel(new sap.ui.model.json.JSONModel(result), "salesOrderModelData");

        } catch (error) {
            console.error("Error fetching IC data:", error);
        } finally {
            oTable.setBusy(false);
        }

    } else {
        console.warn("No valid scan data to load table.");
    }

    this._calculateTotalQuantity();
},

        _onCreateSalesOrder: function () {
            let qrPayload = "https://d1657c9dtrial.launchpad.cfapps.us10.hana.ondemand.com/a40027bb-6e65-4134-8eb7-893d77ae61cf.qrportal.qrportal-0.0.1/index.html#/info/20250730IC00000003";
            let qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrPayload)}`;
            this.byId("qrCodeImage").setSrc(qrImageUrl);
        },

        onScanSuccess1: function (oEvent) {
            if (oEvent.getParameter("cancelled")) {
                MessageToast.show("Scan cancelled", { duration: 1000 });
            } else {
                let scannedText = oEvent.getParameter("text");
                if (scannedText) {
                    console.log("Scanned QR Code Text: ", scannedText);
                } else {
                    MessageToast.show("No QR code detected", { duration: 1000 });
                }
            }
        }
    });
});