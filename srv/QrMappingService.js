const cds = require('@sap/cds');



module.exports = async (srv) => {
    const external = await cds.connect.to("glassco_dev_ZOUTERCONTAINER_REST");
    
     const glassco_dev_ZOUTERCONTAINER_REST = await cds.connect.to("glassco_dev_ZOUTERCONTAINER_REST"); 
      srv.on('READ', 'MaterialBox', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('PUT', 'MaterialBox', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('DELETE', 'MaterialBox', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('READ', 'Material', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 

      srv.on('READ', 'InnerContainer', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('CREATE', 'InnerContainer', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('PUT', 'InnerContainer', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('DELETE', 'InnerContainer', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 

      srv.on('READ', 'InnerCont', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('PUT', 'InnerCont', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 

      srv.on('READ', 'Delivery', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query));
      srv.on('READ', 'OuterContainer', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query));
      srv.on('PUT', 'OuterContainer', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query));


      

        const glassco_dev_0109 = await cds.connect.to("glassco_dev_0109"); 
        srv.on('READ', 'A_SalesOrder', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderBillingPlan', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderBillingPlanItem', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderHeaderPartner', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderHeaderPrElement', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItem', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItemBillingPlan', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItemPartner', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItemPartnerAddress', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItemPrElement', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItemRelatedObject', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItemText', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItmPrecdgProcFlow', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderItmSubsqntProcFlow', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderPartnerAddress', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderPrecdgProcFlow', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderRelatedObject', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderScheduleLine', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderSubsqntProcFlow', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SalesOrderText', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SlsOrdPaymentPlanItemDetails', req => glassco_dev_0109.run(req.query)); 
        srv.on('READ', 'A_SlsOrderItemBillingPlanItem', req => glassco_dev_0109.run(req.query));

        const glassco_dev_0108 = await cds.connect.to("glassco_dev_0108"); 
        srv.on('READ', 'A_MaterialDocumentHeader', req => glassco_dev_0108.run(req.query)); 
        srv.on('READ', 'A_MaterialDocumentItem', req => glassco_dev_0108.run(req.query)); 
        srv.on('READ', 'A_SerialNumberMaterialDocument', req => glassco_dev_0108.run(req.query)); 


        const glassco_dev_0009 = await cds.connect.to("glassco_dev_0009"); 
        srv.on('READ', 'A_ProductUnitsOfMeasure', req => glassco_dev_0009.run(req.query)); 

        const glassco_dev_0164 = await cds.connect.to("glassco_dev_0164"); 
            srv.on('READ', 'A_MatlStkInAcctMod', req => glassco_dev_0164.run(req.query)); 
            srv.on('READ', 'A_MaterialStock', req => glassco_dev_0164.run(req.query)); 
        
         const glassco_dev_0106 = await cds.connect.to("glassco_dev_0106"); 
              srv.on('READ', 'A_MaintenanceItemObject', req => glassco_dev_0106.run(req.query)); 
              srv.on('READ', 'A_OutbDeliveryAddress', req => glassco_dev_0106.run(req.query)); 
              srv.on('READ', 'A_OutbDeliveryDocFlow', req => glassco_dev_0106.run(req.query)); 
              srv.on('READ', 'A_OutbDeliveryHeader', req => glassco_dev_0106.run(req.query)); 
              srv.on('CREATE', 'A_OutbDeliveryHeader', req => glassco_dev_0106.run(req.query)); 
              srv.on('PATCH', 'A_OutbDeliveryHeader', req => glassco_dev_0106.run(req.query)); 
              srv.on('READ', 'A_OutbDeliveryItem', req => glassco_dev_0106.run(req.query)); 
              srv.on('CREATE', 'A_OutbDeliveryItem', req => glassco_dev_0106.run(req.query)); 
              srv.on('PATCH', 'A_OutbDeliveryItem', req => glassco_dev_0106.run(req.query)); 
              srv.on('READ', 'A_OutbDeliveryPartner', req => glassco_dev_0106.run(req.query)); 
              srv.on('READ', 'A_SerialNmbrDelivery', req => glassco_dev_0106.run(req.query)); 


            srv.on("mapICToOuterContainer", async (req) => {
                try {
                    const { ICID, OCID } = req.data;

                    if (!ICID || !OCID) {
                        return req.reject(400, "ICID and OCID are required");
                    }

                    const ic = await external.run(
                        SELECT.one.from("InnerContainer").where({ ICID })
                    );

                    if (!ic) {
                        return `ICID ${ICID} not found`;
                    }
                    if (ic.SalesOrder) {
                        return `IC already mapped with Sales Order: ${ic.SalesOrder}`;
                    }
                    if (ic.OCID) {                
                        return `IC already mapped with OC: ${ic.OCID}`;
                    }
                    await external.run(
                        UPDATE("InnerCont").set({ OCID }).where({ ICID })
                    );

                    const updated = await external.run(
                        SELECT.one.from("InnerContainer").where({ ICID })
                    );
                    return {
                        value: `IC ${ICID} successfully mapped with OC ${OCID}`,
                        data: updated
                    };
                } catch (err) {
                    console.error("mapICToOuterContainer failed:", err);
                    return req.reject(500, err.message);
                }
            });


            srv.on("assignBoxToIC", async (req) => {
                try {
                    const { BoxID, ICID } = req.data;
                    if (!BoxID || !ICID) {
                        return req.reject(400, "BoxID and ICID are required");
                    }
                    const box = await external.run(
                        SELECT.one.from("MaterialBox").where({ BoxID })
                    );
                    if (!box) {
                        return req.reject(404, `BoxID ${BoxID} not found in S/4`);
                    }
                    if (box.ICID && box.ICID !== "") {
                        return req.reject(409, `${BoxID} already assigned to IC: ${box.ICID}`);
                    }
                    const payload = {
                        ICID: ICID,
                        BatchID: box.BatchID 
                    };
                    await external.run(
                        UPDATE("MaterialBox")
                            .set(payload)
                            .where({ BoxID })
                    );
                    const updated = await external.run(
                        SELECT.one.from("MaterialBox").where({ BoxID })
                    );
                    return updated;
                } catch (err) {
                    console.error("assignBoxToIC failed:", err);
                    return req.reject(500, err.message);
                }
            });


            srv.on('getFinishedGoodsData', async (req) => {
                try {
                    const result = await glassco_dev_0522.run(
                        SELECT.from('ProdnOrdConfMatlDocItm').columns('Batch')
                    );
                    const batches = [...new Set(
                        result.map(row => row.Batch).filter(b => !!b)
                    )];
                    return batches;
                    } catch (error) {
                        console.error("Error in getFinishedGoodsData:", error);
                        req.reject(500, error.message);
                    }
            });


         srv.on('getSalesOrderValueHelpData', async (req) => {
            const bool = req.data;
            if (bool) { 
                const result = await glassco_dev_0109.run(
                    SELECT.from('A_SalesOrderItem').columns('SalesOrder','SalesOrderItem')
                );
                return result; 
            }
            return []; 
        });

        srv.on('getBoxByQRCode', async (req) => {
            const { BoxQRCode } = req.data;
            if (!BoxQRCode) {
                return req.reject(400, "BoxQRCode is required");
            }
            try {
                const rows = await external.run(
                    SELECT.from("MaterialBox").where({ BoxIDCode: BoxQRCode })
                );
                return rows || [];
            } catch (err) {
                console.error("getBoxByQRCode failed:", err);
                return req.reject(500, err.message);
            }
        });


        srv.on('getOcsBySalesOrder', async (req) => {
            const { SalesOrder, Item } = req.data;
            if (!SalesOrder) 
                return req.reject(400, "Sales Order is required");
            try {
                const where = { SalesOrder };
                if (Item) {
                    where.Item = Item;
                }
                const ocList = await external.run(
                    SELECT.from("OuterContainer").where(where)
                );
                return ocList || [];
            } catch (error) {
                console.error("Error in getOcsBySalesOrder:", error);
                return req.reject(500, error.message);
            }
        });

        // srv/service.js

srv.on('getIcsBySalesOrder', async (req) => {
    const { SalesOrder, Item } = req.data;
    
    if (!SalesOrder) {
        return req.reject(400, "Sales Order is required");
    }
    
    try {
        const where = { SalesOrder };
        
        if (Item) {
            where.Item = Item;
        }
        
        const icList = await external.run(
            SELECT.from("InnerContainer").where(where)
        );
        
        return icList || [];
        
    } catch (error) {
        console.error("Error in getIcsBySalesOrder:", error);
        return req.reject(500, error.message);
    }
});


        srv.on('getICsByOC', async (req) => {
            try {
                const { OCID } = req.data;
                if (!OCID) {
                    return req.reject(400, "OCID is required");
                }
                const icList = await external.run(
                    SELECT.from("InnerContainer").where({ OCID })
                );
                return icList || [];
            } catch (error) {
                console.error("Error in getICsByOC:", error);
                return req.reject(500, error.message);
            }
        });


        srv.on('scanOC', async (req) => {
            try {
                const { OCID, SalesOrder, Item } = req.data;

                if (!OCID) return req.reject(400, "OCID is required");

                let oc = await external.run(
                    SELECT.one.from('OuterContainer').where({ OCID })
                );
                if (!oc) {
                    const createPayload = {
                        OCID,
                        SalesOrder: SalesOrder || "",
                        Item: Item || ""
                    };
                    await external.run(
                        INSERT.into('OuterContainer').entries(createPayload)
                    );
                }

                else {
                    const updateData = {};
                    if (SalesOrder !== undefined) updateData.SalesOrder = SalesOrder;
                    if (Item !== undefined) updateData.Item = Item;

                    if (Object.keys(updateData).length > 0) {
                        await external.run(
                            UPDATE('OuterContainer')
                                .set(updateData)
                                .where({ OCID })
                        );
                    }
                }
                    const result = await external.run(
                        SELECT.one.from('OuterContainer').where({ OCID })
                    );
                    return result;
            } catch (error) {
                console.error("scanOC failed:", error);
                req.reject(500, error.message);
            }
        });



        srv.on('getScannedOCData', async (req) => {
            const { OCID } = req.data;
            if (!OCID) return req.reject(400, "OCID is required");

            const outerContainer = await external.run(
                SELECT.one.from('OuterContainer').where({ OCID })
            );
            if (!outerContainer) return req.reject(404, `No OC found for ${OCID}`);

            const innerContainers = await external.run(
                SELECT.from('InnerContainer').where({ OC_OCID: OCID })
            ) || [];

            const materialBoxes = await external.run(
                SELECT.from('MaterialBox').where({ 'IC.OC_OCID': OCID })
            ) || [];

            let groupedICs = (innerContainers || []).map(ic => ({
                ICID: ic.ICID,
                ICQRCode: ic.ICQRCode,
                ICQRCodeURL: ic.ICQRCodeURL,
                Boxes: (materialBoxes || []).filter(b => b.IC_ICID === ic.ICID)
            }));

            return {
                ...outerContainer,
                ICs: groupedICs || []
            };
        });


        srv.on('getSalesOrderMappedData', async (req) => {
            const { SalesOrder, Item } = req.data;
            if (!SalesOrder) {
                return req.reject(400, "SalesOrder is required");
            }
            try {
                let where = { SalesOrder };
                if (Item) {
                    where.Item = Item;
                }
                const ocRows = await external.run(
                    SELECT.from('OuterContainer').where(where)
                );
                if (!ocRows || ocRows.length === 0) {
                    return req.reject(
                        404,
                        `No data found for SalesOrder: ${SalesOrder}${Item ? ", Item: " + Item : ""}`
                    );
                }
                const s4 = await cds.connect.to("glassco_dev_0106");
                let formattedItem = "";
                if (Item) {
                    formattedItem = Item.toString().padStart(6, "0");
                }
                let filter = `ReferenceSDDocument eq '${SalesOrder}'`;
                if (formattedItem) {
                    filter += ` and ReferenceSDDocumentItem eq '${formattedItem}'`;
                }
                const path = `/A_OutbDeliveryItem?$filter=${encodeURIComponent(filter)}&$select=DeliveryDocument,ReferenceSDDocument,ReferenceSDDocumentItem`;
                const deliveryResponse = await s4.get(path);
                const deliveryItems = deliveryResponse?.value || deliveryResponse || [];
                let deliveryDoc = null;
                if (deliveryItems.length > 0) {
                    deliveryDoc = deliveryItems[0].DeliveryDocument || null;
                }
                const combined = ocRows.map(row => ({
                    ...row,
                    DeliveryDocument: deliveryDoc,
                }));
                console.log("Final Combined Result:", combined);
                return combined;
            } catch (error) {
                console.error("Error in getSalesOrderMappedData:", error);
                return req.reject(500, error.message || "Internal Server Error");
            }
        });


        srv.on('validateSalesOrderMaterial', async (req) => {
            const { SalesOrder, SalesOrderItem, Material } = req.data;

            if (!SalesOrder || !SalesOrderItem || !Material) {
            return req.reject(400, 'SalesOrder, SalesOrderItem and Material are required.');
            }

            try {
            const soAPI = await cds.connect.to('glassco_dev_0109'); 
            const rawItem = SalesOrderItem.toString().trim();
            const paddedItem = rawItem.length >= 6 ? rawItem : rawItem.padStart(6, '0');
            let soItem = await soAPI.run(
                SELECT.one.from('A_SalesOrderItem')
                .columns('Material')
                .where({ SalesOrder: SalesOrder, SalesOrderItem: paddedItem })
            );

            if (!soItem) {
                soItem = await soAPI.run(
                SELECT.one.from('A_SalesOrderItem')
                    .columns('Material')
                    .where({ SalesOrder: SalesOrder, SalesOrderItem: rawItem })
                );
            }

            if (!soItem) {
                console.log(`[validateSalesOrderMaterial] No SO item ${SalesOrder}/${paddedItem} or ${rawItem}`);
                return false;
            }

            const expectedMat = (soItem.Material || '').toString().trim();
            const givenMat = (Material || '').toString().trim();

            const match = expectedMat === givenMat;
            console.log(`[validateSalesOrderMaterial] SO:${SalesOrder} Item:${paddedItem} expected:${expectedMat} given:${givenMat} => ${match}`);

            return {isCorrect : match}; 

            } catch (err) {
            console.error('validateSalesOrderMaterial error:', err);
            return req.reject(500, err.message || 'Internal error validating material');
            }
        });


        srv.on('getProductionTrackingDashboardData', async (req) => {
            const { OCIDs } = req.data;

            if (!OCIDs || !Array.isArray(OCIDs) || OCIDs.length === 0) {
                return req.reject(400, "'OCIDs' is required as a non-empty array.");
            }
            let finalResult = [];

            for (const ocid of OCIDs) {
                const oc = await external.run(
                    SELECT.one
                        .from("OuterContainer")
                        .columns([
                            "OCID", "OCQRCode", "OCQRCodeurl",
                            "OrderNo", "BatchID", "Status", "SalesOrder", "Item"
                        ])
                        .where({ OCID: ocid })
                );

                if (!oc) continue;
                const icList = await external.run(
                    SELECT
                        .from("InnerContainer")
                        .columns([
                            "ICID", "ICQRCode", "ICQRCodeurl",
                            "BatchID", "Material", "SalesOrder", "OrderNo"
                        ])
                        .where({ OCID: ocid })
                ) || [];

                const icIDs = icList.map(i => i.ICID);

                let boxList = [];
                if (icIDs.length > 0) {
                    boxList = await external.run(
                        SELECT
                            .from("MaterialBox")
                            .columns([
                                "ICID",
                                "BoxID", "BoxIDCode", "BoxQRCodeurl",
                                "Material", "OrderNo", "SalesOrder",
                                "BatchID", "Piece"
                            ])
                            .where({ ICID: { in: icIDs } })
                    ) || [];
                }

                let groupedICs = icList.map(ic => ({
                    ICID: ic.ICID,
                    ICQRCode: ic.ICQRCode,
                    ICQRCodeURL: ic.ICQRCodeURL,
                    Material: ic.Material,
                    Boxes: boxList.filter(b => b.ICID === ic.ICID).map(b => ({
                        ID: b.BoxID,
                        BoxQRCode: b.BoxIDCode,
                        BoxQRCodeURL: b.BoxQRCodeurl,
                        Material: b.Material,
                        PO: b.OrderNo,
                        Sales: b.SalesOrder,
                        batchID: b.BatchID,
                        piece: b.Piece
                    }))
                }));

                finalResult.push({
                    ...oc,
                    ICs: groupedICs
                });
            }

            return finalResult;
        });
   

        srv.on('CREATE', 'MaterialBox', async (req) => {
            try {
                const { ConfirmationGroup } = req.data;
                if (!ConfirmationGroup)
                return req.reject(400, "ConfirmationGroup is required");
                console.log("MaterialBox CREATE for:", ConfirmationGroup);
                const matlDocs = await glassco_dev_0522.run(
                SELECT.from('ProdnOrdConfMatlDocItm').where({ ConfirmationGroup })
                );
                if (!matlDocs?.length) {
                return req.reject(404, `No Material Document found for ConfirmationGroup: ${ConfirmationGroup}`);
                }
                const maxDoc = matlDocs.sort((a, b) => b.ConfirmationCount - a.ConfirmationCount)[0];
                const material = maxDoc.Material;
                const totalPieces = Number(maxDoc.QuantityInEntryUnit) || 0;
                if (totalPieces <= 0) {
                return req.reject(400, `Invalid quantity in MaterialDoc for ${ConfirmationGroup}`);
                }
                console.log(`Material: ${material}, Total Qty: ${totalPieces}`);
                const packData = await glassco_dev_0009.run(
                SELECT.from('A_ProductUnitsOfMeasure').where({ Product: material })
                );
                let piecesPerPack = 1;
                if (packData?.length) {
                const packEntry = packData.find(p => p.AlternativeUnit !== p.BaseUnit);
                if (packEntry) {
                    piecesPerPack = Number(packEntry.QuantityNumerator) / Number(packEntry.QuantityDenominator);
                }
                }
                console.log(`→ ${piecesPerPack} pieces per pack`);
                const totalPacks = Math.ceil(totalPieces / piecesPerPack);
                console.log(`→ ${totalPacks} QR boxes to create`);
                const now = new Date();
                const week = Math.ceil((((now - new Date(now.getFullYear(), 0, 1)) / 86400000) + now.getDay() + 1) / 7);
                const boxIdPrefix = `${week}${now.getFullYear()}`;
                const last = await cds.run(
                SELECT.one.from('MaterialBox').columns('BoxID').orderBy({ BoxID: 'desc' })
                );
                let startIndex = 1;
                if (last?.BoxID) {
                const lastNo = parseInt(last.BoxID.split('-').pop());
                if (!isNaN(lastNo)) startIndex = lastNo + 1;
                }

                const entries = [];
                for (let i = 0; i < totalPacks; i++) {
                const uniqueNo = Math.floor(1000000000 + Math.random() * 9000000000);
                const qrCode = `Box${uniqueNo}`;
                const paddedNo = String(startIndex + i).padStart(8, "0");
                const boxId = `${boxIdPrefix}-${paddedNo}`;
                const qrCodeURL = createBoxQRCodeURL(qrCode);

                entries.push({
                    ConfirmationGroup,
                    BoxID: boxId,
                    BoxQRCode: qrCode,
                    BoxQRCodeURL: qrCodeURL,
                    Material: material,
                    OrderNo: maxDoc.OrderID,
                    SalesOrder: maxDoc.SalesOrder,
                    SalesOrderItem: maxDoc.SalesOrderItem,
                    BatchID: maxDoc.Batch,
                    Quantity: 1,
                    Piece: piecesPerPack, 
                    Plant: maxDoc.Plant,
                    StorageLocation: maxDoc.StorageLocation
                });
                }
                if (entries.length > 0)
                await cds.run(INSERT.into('MaterialBox').entries(entries));
                console.log(`${entries.length} QR boxes created for ${material}`);
                return entries;
            } catch (error) {
                console.error("Error in MaterialBox CREATE:", error);
                req.reject(500, error.message);
            }
        });

    
        srv.on('CREATE', 'OuterContainer', async (req) => {
            const { OCID } = req.data;
            if (!OCID) {
                req.error(400, "OCID (Date in YYYY-MM-DD format) is required.");
            }
            try {
                const dateString = OCID.replace(/-/g, "");
                const newOCID = await generateUniqueID(dateString, 'OCID', 10000000);
                const OCQRCode = generateQRCode(newOCID, 'OCID');
                // const qrCodePayload = {
                //     OCID: newOCID,
                //     OCQRCode: OCQRCode,
                // };
                // const OCQRCodeURL = createQRCodeURL(qrCodePayload);
                const OCQRCodeURL = createBoxQRCodeURL(newOCID);
                const outerContainerData = {
                    OCID: newOCID,
                    OCQRCode: OCQRCode,
                    OCQRCodeURL: OCQRCodeURL,
                };
                await cds.run(INSERT.into('OuterContainer').entries(outerContainerData));
                return outerContainerData;
            } catch (error) {
                console.error("Error creating OuterContainer:", error.message);
                req.error(500, `Failed to create OuterContainer: ${error.message}`);
            }
        });

    // create method for InnerContainer

        srv.on('CREATE', 'InnerContainer', async (req) => {
            const { ICID } = req.data;
            if (!ICID) {
                req.error(400, "ICID (Date in YYYY-MM-DD format) is required.");
            }
            try {
                const dateString = ICID.replace(/-/g, "");
                const newICID = await generateUniqueID(dateString, 'ICID', 1);
                const ICQRCode = generateQRCode(newICID, 'ICID');
                // const qrCodePayload = {
                //     ICID: newICID,
                //     ICQRCode: ICQRCode,
                // };
                // const ICQRCodeURL = createQRCodeURL(qrCodePayload);
                const ICQRCodeURL = createBoxQRCodeURL(newICID);
                const innerContainerData = {
                    ICID: newICID,
                    ICQRCode: ICQRCode,
                    ICQRCodeURL: ICQRCodeURL,
                };
                await cds.run(INSERT.into('InnerContainer').entries(innerContainerData));
                return innerContainerData;
            } catch (error) {
                console.error("Error creating InnerContainer:", error.message);
                req.error(500, `Failed to create InnerContainer: ${error.message}`);
            }
        });

        async function generateUniqueID(dateString, type, startSequence) {
            try {
                if (type !== 'OCID' && type !== 'ICID') {
                    throw new Error("Invalid type. Must be either 'OCID' or 'ICID'.");
                }
                const table = type === 'OCID' ? 'OuterContainer' : 'InnerContainer';
                const keyField = type === 'OCID' ? 'OCID' : 'ICID';
                const query = SELECT.one(keyField)
                    .from(`${table}`)
                    .orderBy(`${keyField} desc`);
                const lastID = await cds.run(query);
                let nextSequence = startSequence;
                if (lastID && lastID[keyField]) {
                    const lastSequence = parseInt(lastID[keyField].slice(10), 10) || 0;
                    nextSequence = lastSequence + 1;
                }
                const typePrefix = type === 'OCID' ? 'OC' : 'IC';
                return `${dateString}${typePrefix}${nextSequence.toString().padStart(8, "0")}`;
            } catch (error) {
                console.error(`Error generating unique ${type}:`, error.message);
                throw new Error(`Failed to generate unique ${type}.`);
            }
        }


        function generateQRCode(id, type) {
            const hash = crypto.createHash('sha256').update(id).digest('hex');

            const digits = '0123456789';
            const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

            let numericPart = '';
            let alphabeticPart = '';

            if (type === 'ICID') {

                for (let i = 0; i < 5; i++) {
                    const randomIndex = parseInt(hash[i % hash.length], 16) % letters.length;
                    alphabeticPart += letters[randomIndex];
                }

                for (let i = 5; i < 10; i++) {
                    const randomIndex = parseInt(hash[i % hash.length], 16) % digits.length;
                    numericPart += digits[randomIndex];
                }
            }
            else if (type === 'OCID') {
                for (let i = 0; i < 5; i++) {
                    const randomIndex = parseInt(hash[i % hash.length], 16) % digits.length;
                    numericPart += digits[randomIndex];
                }

                for (let i = 5; i < 10; i++) {
                    const randomIndex = parseInt(hash[i % hash.length], 16) % letters.length;
                    alphabeticPart += letters[randomIndex];
                }
            }

            return numericPart + alphabeticPart; 
        };


        srv.on('getScannedICData', async (req) => {
            try {
                const { ICID } = req.data;
                console.log("ICID",ICID);
                if (!ICID) {
                    return req.reject(400, "ICID is a required parameter.");
                }
                const icData = await external.run(
                    SELECT.one
                        .from('InnerContainer')
                        .columns(['ICID', 'ICQRCode', 'ICQRCodeurl', 'BatchID','OCID'])
                        .where({ ICID })
                );

                if (!icData) {
                    return req.reject(404, `No data found for ICID: ${ICID}`);
                }
                const BatchID = icData.BatchID;

                const boxData = await external.run(
                    SELECT.from('MaterialBox')
                        .columns(['ICID as ICID', 'BoxIDCode', 'BoxQRCodeurl','Material','OrderNo','BoxID','BatchID','Piece'])
                        .where({ 'ICID': ICID })
                ) || [];

                const batchDetails = BatchID
                    ? await ZTRACK_TRACE_SRV.run(
                        SELECT.one
                            .from('zbatchdetails_Track')
                            .columns(['ProductionOrder', 'Material'])
                            .where({ BatchNo: BatchID })
                    )
                    : {};

                const response = {
                    ICID: icData.ICID,
                    ICQRCode: icData.ICQRCode,
                    ICQRCodeURL: icData.ICQRCodeURL,
                    BatchID: icData.BatchID,
                    OC_OCID: icData.OC_OCID,
                    ProductionOrder: batchDetails?.ProductionOrder || "",
                    Material: batchDetails?.Material || "",
                    Boxes: boxData.map(box => ({
                        BoxQRCode: box.BoxQRCode,
                        BoxQRCodeURL: box.BoxQRCodeURL,
                        Material: box.Material,
                        Id : box.BoxID,
                        batch : box.BatchID,
                        orderNo : box.OrderNo,
                        piece : box.Piece
                    }))
                };
                return response;
            } catch (error) {
                console.error("Error in getScannedICData:", error);
                return req.reject(500, error.message || "Internal Server Error");
            }
        });


        srv.on("getSalesOrderWithItems", async (req) => {
            const { SalesOrder } = req.data;
            if (!SalesOrder) {
                return req.reject(400, "SalesOrder is required");
            }
            try {
                const soAPI = await cds.connect.to("glassco_dev_0109");
                const matDocAPI = await cds.connect.to("glassco_dev_0108");
                const uomAPI = await cds.connect.to("glassco_dev_0009");
                const soItems = await soAPI.run(
                    SELECT.from("A_SalesOrderItem")
                        .columns([
                            "SalesOrder",
                            "SalesOrderItem",
                            "Material",
                            "RequestedQuantity",
                            "RequestedQuantityUnit"
                        ])
                        .where({ SalesOrder })
                );

                if (!soItems.length) return [];
                const uniqueMaterials = [...new Set(soItems.map(i => i.Material))];
                let packData = [];

                if (uniqueMaterials.length) {
                    try {
                        packData = await uomAPI.run(
                            SELECT.from("A_ProductUnitsOfMeasure")
                                .columns([
                                    "Product",
                                    "AlternativeUnit",
                                    "BaseUnit",
                                    "QuantityNumerator",
                                    "QuantityDenominator"
                                ])
                                .where({ Product: { in: uniqueMaterials } })
                        );
                    } catch (err) {
                        console.error("Pack size fetch failed:", err.message);
                    }
                }

                const piecesPerPackMap = {};
                for (const mat of uniqueMaterials) {
                    const entries = packData.filter(p => p.Product === mat);
                    let piecesPerPack = 1;
                    
                    if (entries.length) {
                        const packEntry = entries.find(p => p.AlternativeUnit !== p.BaseUnit) || entries[0];
                        if (packEntry?.QuantityNumerator && packEntry?.QuantityDenominator) {
                            piecesPerPack = Number(packEntry.QuantityNumerator) / Number(packEntry.QuantityDenominator);
                        }
                    }
                    
                    piecesPerPackMap[mat] = piecesPerPack || 1;
                }

                const results = [];
                
                for (const item of soItems) {
                    
                    
                    // Get 3-Level Mapping Data (OC → IC → Box)                    
                    const ocs = await external.run(
                        SELECT.from("OuterContainer").where({
                            SalesOrder: item.SalesOrder,
                            Item: item.SalesOrderItem
                        })
                    );
                    
                    const ocIDs = (ocs || []).map(oc => oc.OCID);
                    
                    // Get ICs under these OCs
                    const icsUnderOC = ocIDs.length
                        ? await external.run(
                            SELECT.from("InnerContainer").where({ OCID: { in: ocIDs } })
                        )
                        : [];
                    
                    const icIDsFrom3Level = (icsUnderOC || []).map(ic => ic.ICID);
                    
                    // Get boxes under these ICs (3-Level)
                    const boxes3Level = icIDsFrom3Level.length
                        ? await external.run(
                            SELECT.from("MaterialBox")
                                .columns(["ICID", "BoxID", "Piece"])
                                .where({ ICID: { in: icIDsFrom3Level } })
                        )
                        : [];
                    
                    // Get 2-Level Mapping Data (IC → Box)                    
                    const standaloneICs = await external.run(
                        SELECT.from("InnerContainer").where({
                            SalesOrder: item.SalesOrder,
                            Item: item.SalesOrderItem,
                            OCID: null || ""  // or OCID = ''
                        })
                    );
                    console.log("ICs data",standaloneICs);
                    
                    
                    const icIDsFrom2Level = (standaloneICs || []).map(ic => ic.ICID);
                    
                    // Get boxes under these standalone ICs (2-Level)
                    const boxes2Level = icIDsFrom2Level.length
                        ? await external.run(
                            SELECT.from("MaterialBox")
                                .columns(["ICID", "BoxID", "Piece"])
                                .where({ ICID: { in: icIDsFrom2Level } })
                        )
                        : [];
                    
                    const allBoxes = [...boxes3Level, ...boxes2Level];
                    const totalBoxes = allBoxes.length;
                    
                    const totalScannedPieces = allBoxes.reduce(
                        (sum, box) => sum + Number(box.Piece || 0),
                        0
                    );
                    
                    const transferDocs = await matDocAPI.run(
                        SELECT.from("A_MaterialDocumentItem")
                            .columns("StorageLocation", "QuantityInBaseUnit")
                            .where({
                                SalesOrder: item.SalesOrder,
                                SalesOrderItem: item.SalesOrderItem,
                                GoodsMovementType: "311",
                                StorageLocation: "ST13"
                            })
                    );

                    const transferQty = transferDocs.reduce(
                        (sum, row) => sum + Number(row.QuantityInBaseUnit || 0),
                        0
                    );
                    
                    const piecesPerPack = piecesPerPackMap[item.Material] || 1;
                    const requestedQty = Number(item.RequestedQuantity || 0);
                    const requiredBoxes = Math.ceil(requestedQty / piecesPerPack);
                    
                    const pendingQty = Math.max(requestedQty - totalScannedPieces, 0);
                    
                    const pendingBoxes = Math.max(requiredBoxes - totalBoxes, 0);
                    
                    const pendingTransfer = Math.max(requestedQty - transferQty, 0);
                    
                    results.push({
                        SalesOrder: item.SalesOrder,
                        SalesOrderItem: item.SalesOrderItem,
                        Material: item.Material,
                        RequestedQuantity: requestedQty,
                        RequestedQuantityUnit: item.RequestedQuantityUnit,
                        
                        InnerScanned: piecesPerPack,          
                        PackSize: requiredBoxes,              
                        ScannedQty: totalScannedPieces,       
                        PendingQty: pendingQty,                                       
                        TransferQty: transferQty,             
                        PendingTransfer: pendingTransfer,                              
                        TotalBoxesScanned: totalBoxes,         
                        Boxes3Level: boxes3Level.length,       
                        Boxes2Level: boxes2Level.length,       
                        ICs3Level: icIDsFrom3Level.length,     
                        ICs2Level: icIDsFrom2Level.length,    
                        OCCount: ocIDs.length                  
                    });
                }
                
                console.log(`getSalesOrderWithItems: Processed ${results.length} items for SO ${SalesOrder}`);
                
                return results;
                
            } catch (error) {
                console.error("Error in getSalesOrderWithItems:", error);
                return req.reject(500, error.message);
            }
        });

        srv.on("RemoveMapping", "MaterialBox", async (req) => {
                const ID = req.params[0].ID; 
                if (!ID) {
                    return req.error(400, "ID missing");
                }
                await UPDATE("MaterialBox")
                    .set({ ICID: null })
                    .where({ ID });
                return {
                    Status: "REMOVED"
                };
            });

// srv/service.js

    srv.on('getMappingDataBySalesOrder', async (req) => {

    const { SalesOrder, Item } = req.data;

    if (!SalesOrder) {
        return req.reject(400, "Sales Order is required");
    }

    try {

        let results = [];

        // Build where clause
        const where = { SalesOrder };
        if (Item && Item.trim() !== '') {
            where.Item = Item;
        }

        // ============================================================
        // ✅ STEP 1: Get 3-Level Mappings (via OuterContainer)
        // ============================================================
        
        const ocList = await external.run(
            SELECT.from("OuterContainer").where(where)
        );

        console.log(`Found ${ocList?.length || 0} OCs for SO ${SalesOrder}`);

        if (ocList && ocList.length > 0) {

            for (const oc of ocList) {

                console.log(`Processing OC: ${oc.OCID}`);

                // Get all ICs under this OC
                const ocsICs = await external.run(
                    SELECT.from("InnerCont").where({ OCID: oc.OCID })
                );

                console.log(`  Found ${ocsICs?.length || 0} ICs under OC ${oc.OCID}`);

                if (ocsICs && ocsICs.length > 0) {

                    for (const ic of ocsICs) {

                        // Get boxes for this IC
                        const boxes = await external.run(
                            SELECT.from("MaterialBox").where({ ICID: ic.ICID })
                        );

                        console.log(`    Found ${boxes?.length || 0} boxes under IC ${ic.ICID}`);

                        if (boxes && boxes.length > 0) {

                            boxes.forEach(box => {
                                results.push({
                                    ocId: oc.OCID,
                                    ICID: ic.ICID,
                                    BoxID: box.BoxID || '',
                                    mappingType: '3-Level',
                                    SalesOrder: oc.SalesOrder,
                                    Item: oc.Item || '',
                                    material: box.Material || '',
                                    batchId: box.BatchID || '',
                                    piece: box.Piece || '',
                                    OrderNo: box.OrderNo || '',
                                    Status: oc.Status || 'Open'
                                });
                            });

                        } else {
                            // IC exists but no boxes
                            results.push({
                                ocId: oc.OCID,
                                ICID: ic.ICID,
                                BoxID: '',
                                mappingType: '3-Level',
                                SalesOrder: oc.SalesOrder,
                                Item: oc.Item || '',
                                material: '',
                                batchId: '',
                                piece: '',
                                OrderNo: oc.OrderNo || '',
                                Status: oc.Status || 'Open'
                            });
                        }
                    }

                } else {
                    // OC exists but no ICs yet
                    results.push({
                        ocId: oc.OCID,
                        ICID: '',
                        BoxID: '',
                        mappingType: '3-Level',
                        SalesOrder: oc.SalesOrder,
                        Item: oc.Item || '',
                        material: '',
                        batchId: '',
                        piece: '',
                        OrderNo: oc.OrderNo || '',
                        Status: oc.Status || 'Open'
                    });
                }
            }
        }

        // ============================================================
        // ✅ STEP 2: Get 2-Level Mappings (via InnerContainer directly)
        // ============================================================
        
        const icList = await external.run(
            SELECT.from("InnerCont").where(where)
        );

        console.log(`Found ${icList?.length || 0} ICs with SalesOrder ${SalesOrder}`);

        if (icList && icList.length > 0) {

            // ✅ Filter only standalone ICs (those NOT part of any OC)
            const standaloneICs = icList.filter(ic => {
                if (!ic.OCID) return true;
                const trimmed = ic.OCID.trim();
                return trimmed === "" || trimmed === '""' || trimmed === "''";
            });

            console.log(`  Standalone ICs (2-Level): ${standaloneICs.length}`);

            for (const ic of standaloneICs) {

                const boxes = await external.run(
                    SELECT.from("MaterialBox").where({ ICID: ic.ICID })
                );

                console.log(`    Found ${boxes?.length || 0} boxes under IC ${ic.ICID}`);

                if (boxes && boxes.length > 0) {

                    boxes.forEach(box => {
                        results.push({
                            ocId: '',
                            ICID: ic.ICID,
                            BoxID: box.BoxID || '',
                            mappingType: '2-Level',
                            SalesOrder: ic.SalesOrder,
                            Item: ic.Item || '',
                            material: box.Material || '',
                            batchId: box.BatchID || '',
                            piece: box.Piece || '',
                            OrderNo: box.OrderNo || '',
                            Status: 'Open'
                        });
                    });

                } else {
                    // IC exists but no boxes
                    results.push({
                        ocId: '',
                        ICID: ic.ICID,
                        BoxID: '',
                        mappingType: '2-Level',
                        SalesOrder: ic.SalesOrder,
                        Item: ic.Item || '',
                        material: '',
                        batchId: '',
                        piece: '',
                        OrderNo: ic.OrderNo || '',
                        Status: 'Open'
                    });
                }
            }
        }

        console.log(`Total results: ${results.length}`);
        return results;

    } catch (error) {
        console.error("Error in getMappingDataBySalesOrder:", error);
        return req.reject(500, error.message);
    }

});


srv.on('getTotalScannedQuantity', async (req) => {
    const { SalesOrder, Item } = req.data;
    
    if (!SalesOrder) {
        return req.reject(400, "Sales Order is required");
    }
    
    try {
        const where = { SalesOrder };
        if (Item && Item.trim() !== '') {
            where.Item = Item;
        }
        
        const ocList = await external.run(
            SELECT.from("OuterContainer").where(where)
        );
        
        let total3Level = 0;
        if (ocList && ocList.length > 0) {
            for (const oc of ocList) {
                const icsUnderOC = await external.run(
                    SELECT.from("InnerContainer").where({ OCID: oc.OCID })
                );
                
                for (const ic of icsUnderOC) {
                    const boxes = await external.run(
                        SELECT.from("MaterialBox").where({ ICID: ic.ICID })
                    );
                    
                    boxes.forEach(box => {
                        total3Level += Number(box.Piece || 0);
                    });
                }
            }
        }
        
        const icList = await external.run(
            SELECT.from("InnerContainer").where(where)
        );
        
        
        let total2Level = 0;
        if (icList && icList.length > 0) {
            const standaloneICs = icList.filter(ic => !ic.OCID || ic.OCID.trim() === "");
            
            for (const ic of standaloneICs) {
                const boxes = await external.run(
                    SELECT.from("MaterialBox").where({ ICID: ic.ICID })
                );
                
                
                boxes.forEach(box => {
                    total2Level += Number(box.Piece || 0);
                });
            }
        }
        
        const totalQuantity = total3Level + total2Level;
        
        console.log(`Total scanned: ${totalQuantity} (3-Level: ${total3Level}, 2-Level: ${total2Level})`);
        
        return {
            totalQuantity,
            level3Quantity: total3Level,
            level2Quantity: total2Level
        };
        
    } catch (error) {
        console.error("Error in getTotalScannedQuantity:", error);
        return req.reject(500, error.message);
    }
});


      }
