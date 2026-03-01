
using glassco_dev_0109 from './external/glassco_dev_0109.cds';
using glassco_dev_0108 from './external/glassco_dev_0108.cds';
using glassco_dev_0106 from './external/glassco_dev_0106.cds';
using glassco_dev_0164 from './external/glassco_dev_0164.cds';
using glassco_dev_0009 from './external/glassco_dev_0009.cds';
using glassco_dev_ZOUTERCONTAINER_REST from './external/glassco_dev_ZOUTERCONTAINER_REST.cds';



service qrMapping {

    entity Delivery as projection on glassco_dev_ZOUTERCONTAINER_REST.Delivery
    {        key DeliveryDocument, DeliveryQrCode, DeliveryQrCodeUrl, TotalOcCount, TotalIcCount, TotalBoxCount, TotalPieces, PgiStatus, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages     }    ;

    entity InnerCont as projection on glassco_dev_ZOUTERCONTAINER_REST.InnerCont
    {        key ICID, OCID, ICQRCode, ICQRCodeURL, BatchID, Material, SalesOrder, OrderNo, Item, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages     }    ;

    entity InnerContainer as projection on glassco_dev_ZOUTERCONTAINER_REST.InnerContainer
    {        key ICID, OCID, ICQRCode, ICQRCodeurl, BatchID, Material, SalesOrder, Item, OrderNo, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages,_Boxes   }    ;

    entity Material as projection on glassco_dev_ZOUTERCONTAINER_REST.Material
    {        key BoxID, ICID, BoxIDCode, BoxQRCodeurl, ConfirmationGroup, Material, Item, BatchID, Piece, SalesOrder, OrderNo, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt     }    ;

    entity MaterialBox as projection on glassco_dev_ZOUTERCONTAINER_REST.MaterialBox
    {        key BoxID, ICID, BoxIDCode, BoxQRCodeurl, ConfirmationGroup, Material, Item, BatchID, Piece, SalesOrder, OrderNo, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages     }    ;

    entity OuterContainer as projection on glassco_dev_ZOUTERCONTAINER_REST.OuterContainer
    {        key OCID, OCQRCode, OCQRCodeurl, Item, BatchID, Material, SalesOrder, OrderNo, Status, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt,_ICs     }    ;

     function getDecryptedQR(encryptedQR: String) returns array of {
        SerialNo         : String;
        BatchID          : String;
        Material         : String;
        ProductionOrder  : String;
    };

    extend entity MaterialBox with actions {
        action RemoveMapping();
    };

    function getFinishedGoodsData() returns array of String;



    // sales order creation
    function getSalesOrderValueHelpData(SalesOrder:String) returns array of String;
    action scanOC(OCID : String, SalesOrder : String,Item : String) returns OuterContainer;
    function getScannedOCData(OCID : String) returns OuterContainer;
    function getBoxByQRCode(BoxQRCode : String) returns MaterialBox;
    function getICsByOC(OCID : String) returns many InnerContainer;
    function getOcsBySalesOrder(SalesOrder : String,Item : String) returns many OuterContainer; 
    function getIcsBySalesOrder(SalesOrder : String,Item : String) returns many OuterContainer; 
    function getSalesOrderMappedData(SalesOrder: String,Item : String) returns array of String;

 function getMappingDataBySalesOrder(
    SalesOrder : String, 
    Item : String
) returns array of {
    ocId : String;
    ICID : String;
    mappingType : String;
    SalesOrder : String;
    Item : String;
    BoxID : String;
    material : String;
    batchId : String;
    piece : String;
    OrderNo : String;
    Status : String;
};

function getTotalScannedQuantity(
    SalesOrder : String, 
    Item : String
) returns {
    totalQuantity : Integer;
    level3Quantity : Integer;
    level2Quantity : Integer;
};

    action getProductionTrackingDashboardData(OCIDs: array of String) 
    returns array of {
    OCID          : String;
    OCQRCode      : String;
    OCQRCodeURL   : String;
    BatchID       : String;
    Status        : String;
    SalesOrder    : String;
    ICs           : array of {
        ICID        : String;
        ICQRCode    : String;
        ICQRCodeURL : String;
        Boxes       : array of String;
    };
};


  action mapICToOuterContainer(
    ICID     : String,
    OCID  : String
  ) returns String;

   action assignBoxToIC(BoxID : String, ICID : String) returns String;


   
    function getScannedICData(ICID: String)                                  returns {
        ICID            : String;
        ICQRCode        : String;
        ICQRCodeURL     : String;
        BatchID         : String;
        ManufactureDt   : DateTime;
        ExpiryDt        : DateTime;
        ProductionOrder : Int64;
        Material        : String;
        Boxes           : array of {
            SerialNo     : String;
            BoxQRCode    : String;
            BoxQRCodeURL : String;
        };
    };


//   invoice
function getSalesOrderWithItems(SalesOrder : String)
returns array of {
  SalesOrder            : String;
  SalesOrderItem        : String;
  Material              : String;
  RequestedQuantity     : Decimal(13,3);
  RequestedQuantityUnit : String;
  InnerScanned          : Decimal(13,3);  
  PackSize              : Decimal(13,3);  
  ScannedQty            : Integer;        
  PendingQty            : Decimal(13,3);  
  TransferQty           : Decimal(13,3);  
  PendingTransfer       : Decimal(13,3);  
};

       entity A_ProductUnitsOfMeasure as projection on glassco_dev_0009.A_ProductUnitsOfMeasure
    {        key Product, key AlternativeUnit, QuantityNumerator, QuantityDenominator, MaterialVolume, VolumeUnit, GrossWeight, WeightUnit, GlobalTradeItemNumber, GlobalTradeItemNumberCategory, UnitSpecificProductLength, UnitSpecificProductWidth, UnitSpecificProductHeight, ProductMeasurementUnit, LowerLevelPackagingUnit, RemainingVolumeAfterNesting, MaximumStackingFactor, CapacityUsage, BaseUnit     }  





// sales order
entity A_SalesOrder as projection on glassco_dev_0109.A_SalesOrder
    {        key SalesOrder, SalesOrderType, SalesOrderTypeInternalCode, SalesOrganization, DistributionChannel, OrganizationDivision, SalesGroup, SalesOffice, SalesDistrict, SoldToParty, CreationDate, CreatedByUser, LastChangeDate, SenderBusinessSystemName, ExternalDocumentID, LastChangeDateTime, ExternalDocLastChangeDateTime, PurchaseOrderByCustomer, PurchaseOrderByShipToParty, CustomerPurchaseOrderType, CustomerPurchaseOrderDate, SalesOrderDate, TotalNetAmount, OverallDeliveryStatus, TotalBlockStatus, OverallOrdReltdBillgStatus, OverallSDDocReferenceStatus, TransactionCurrency, SDDocumentReason, PricingDate, PriceDetnExchangeRate, BillingPlan, RequestedDeliveryDate, ShippingCondition, CompleteDeliveryIsDefined, ShippingType, HeaderBillingBlockReason, DeliveryBlockReason, DeliveryDateTypeRule, IncotermsClassification, IncotermsTransferLocation, IncotermsLocation1, IncotermsLocation2, IncotermsVersion, CustomerPriceGroup, PriceListType, CustomerPaymentTerms, PaymentMethod, FixedValueDate, AssignmentReference, ReferenceSDDocument, ReferenceSDDocumentCategory, AccountingDocExternalReference, CustomerAccountAssignmentGroup, AccountingExchangeRate, CustomerGroup, AdditionalCustomerGroup1, AdditionalCustomerGroup2, AdditionalCustomerGroup3, AdditionalCustomerGroup4, AdditionalCustomerGroup5, SlsDocIsRlvtForProofOfDeliv, CustomerTaxClassification1, CustomerTaxClassification2, CustomerTaxClassification3, CustomerTaxClassification4, CustomerTaxClassification5, CustomerTaxClassification6, CustomerTaxClassification7, CustomerTaxClassification8, CustomerTaxClassification9, TaxDepartureCountry, VATRegistrationCountry, SalesOrderApprovalReason, SalesDocApprovalStatus, OverallSDProcessStatus, TotalCreditCheckStatus, OverallTotalDeliveryStatus, OverallSDDocumentRejectionSts, BillingDocumentDate, ContractAccount, AdditionalValueDays, CustomerPurchaseOrderSuplmnt, ServicesRenderedDate     }    
;
    entity A_SalesOrderBillingPlan as projection on glassco_dev_0109.A_SalesOrderBillingPlan
    {        key SalesOrder, key BillingPlan, BillingPlanStartDate, BillingPlanStartDateRule, ReferenceBillingPlan, BillingPlanCategory, BillingPlanType, BillingPlanEndDate, BillingPlanEndDateRule, BillingPlanSearchTerm     }    
;
    entity A_SalesOrderBillingPlanItem as projection on glassco_dev_0109.A_SalesOrderBillingPlanItem
    {        key SalesOrder, key BillingPlan, key BillingPlanItem, BillingPlanDateCategory, BillingPlanBillingDate, BillingPlanAmount, TransactionCurrency, BillingPlanAmountPercent, CustomerPaymentTerms, ProposedBillingDocumentType, BillingPlanDateDescriptionCode, BillingBlockReason, BillingPlanServiceStartDate, BillingPlanServiceEndDate, BillingPlanRelatedBillgStatus, BillingPlanType, AdoptingBillingDateID, BillingPlanBillingRule, BillingPlanMilestoneUsage, BillgPlnDteCorrectionRfndType, AccountingExchangeRate, PostponementReason     }    
;
    entity A_SalesOrderHeaderPartner as projection on glassco_dev_0109.A_SalesOrderHeaderPartner
    {        key SalesOrder, key PartnerFunction, PartnerFunctionInternalCode, Customer, Supplier, Personnel, ContactPerson, WorkAssignmentExternalID, ReferenceBusinessPartner, BusinessPartnerAddressUUID, BPRefAddrForDocSpcfcAddrUUID, AddressID, VATRegistration     }    
;
    entity A_SalesOrderHeaderPrElement as projection on glassco_dev_0109.A_SalesOrderHeaderPrElement
    {        key SalesOrder, key PricingProcedureStep, key PricingProcedureCounter, ConditionType, PricingDateTime, PriceConditionDeterminationDte, ConditionCalculationType, ConditionBaseValue, ConditionRateValue, ConditionCurrency, ConditionQuantity, ConditionQuantityUnit, ConditionQuantitySAPUnit, ConditionQuantityISOUnit, ConditionCategory, ConditionIsForStatistics, PricingScaleType, ConditionOrigin, IsGroupCondition, ConditionRecord, ConditionSequentialNumber, TaxCode, WithholdingTaxCode, CndnRoundingOffDiffAmount, ConditionAmount, TransactionCurrency, ConditionControl, ConditionInactiveReason, ConditionClass, PrcgProcedureCounterForHeader, FactorForConditionBasisValue, StructureCondition, PeriodFactorForCndnBasisValue, PricingScaleBasis, ConditionScaleBasisValue, ConditionScaleBasisUnit, ConditionScaleBasisCurrency, CndnIsRelevantForIntcoBilling, ConditionIsManuallyChanged, ConditionIsForConfiguration, VariantCondition     }    
;
    entity A_SalesOrderItem as projection on glassco_dev_0109.A_SalesOrderItem
    {        key SalesOrder, key SalesOrderItem, HigherLevelItem, HigherLevelItemUsage, SalesOrderItemCategory, SalesOrderItemText, PurchaseOrderByCustomer, PurchaseOrderByShipToParty, UnderlyingPurchaseOrderItem, ExternalItemID, Material, MaterialByCustomer, PricingDate, PricingReferenceMaterial, BillingPlan, RequestedQuantity, RequestedQuantityUnit, RequestedQuantitySAPUnit, RequestedQuantityISOUnit, OrderQuantityUnit, OrderQuantitySAPUnit, OrderQuantityISOUnit, ConfdDelivQtyInOrderQtyUnit, ItemGrossWeight, ItemNetWeight, ItemWeightUnit, ItemWeightSAPUnit, ItemWeightISOUnit, ItemVolume, ItemVolumeUnit, ItemVolumeSAPUnit, ItemVolumeISOUnit, OriginallyRequestedMaterial, TransactionCurrency, NetAmount, TotalSDDocReferenceStatus, SDDocReferenceStatus, MaterialSubstitutionReason, MaterialGroup, MaterialPricingGroup, AdditionalMaterialGroup1, AdditionalMaterialGroup2, AdditionalMaterialGroup3, AdditionalMaterialGroup4, AdditionalMaterialGroup5, BillingDocumentDate, ContractAccount, AdditionalValueDays, ServicesRenderedDate, Batch, ProductionPlant, OriginalPlant, AltvBsdConfSubstitutionStatus, StorageLocation, DeliveryGroup, ShippingPoint, ShippingType, DeliveryPriority, DeliveryDateQuantityIsFixed, DeliveryDateTypeRule, IncotermsClassification, IncotermsTransferLocation, IncotermsLocation1, IncotermsLocation2, TaxAmount, ProductTaxClassification1, ProductTaxClassification2, ProductTaxClassification3, ProductTaxClassification4, ProductTaxClassification5, ProductTaxClassification6, ProductTaxClassification7, ProductTaxClassification8, ProductTaxClassification9, MatlAccountAssignmentGroup, CostAmount, CustomerPaymentTerms, FixedValueDate, CustomerGroup, SalesDocumentRjcnReason, ItemBillingBlockReason, SlsDocIsRlvtForProofOfDeliv, WBSElement, ProfitCenter, AccountingExchangeRate, ReferenceSDDocument, ReferenceSDDocumentItem, SDProcessStatus, DeliveryStatus, OrderRelatedBillingStatus, Subtotal1Amount, Subtotal2Amount, Subtotal3Amount, Subtotal4Amount, Subtotal5Amount, Subtotal6Amount     }    
;
    entity A_SalesOrderItemBillingPlan as projection on glassco_dev_0109.A_SalesOrderItemBillingPlan
    {        key SalesOrder, key SalesOrderItem, key BillingPlan, BillingPlanIsInHeader, BillingPlanStartDate, BillingPlanStartDateRule, ReferenceBillingPlan, BillingPlanCategory, BillingPlanType, BillingPlanEndDate, BillingPlanEndDateRule, BillingPlanSearchTerm     }    
;
    entity A_SalesOrderItemPartner as projection on glassco_dev_0109.A_SalesOrderItemPartner
    {        key SalesOrder, key SalesOrderItem, key PartnerFunction, PartnerFunctionInternalCode, Customer, Supplier, Personnel, ContactPerson, WorkAssignmentExternalID, ReferenceBusinessPartner, BusinessPartnerAddressUUID, BPRefAddrForDocSpcfcAddrUUID, AddressID, VATRegistration     }    
;
    entity A_SalesOrderItemPartnerAddress as projection on glassco_dev_0109.A_SalesOrderItemPartnerAddress
    {        key SalesOrder, key SalesOrderItem, key PartnerFunction, key AddressRepresentationCode, CorrespondenceLanguage, AddresseeFullName, OrganizationName1, OrganizationName2, OrganizationName3, OrganizationName4, CityName, DistrictName, PostalCode, StreetName, StreetPrefixName1, StreetPrefixName2, StreetSuffixName1, StreetSuffixName2, HouseNumber, Country, Region, FormOfAddress, TaxJurisdiction, TransportZone, POBox, POBoxPostalCode, EmailAddress, MobilePhoneCountry, MobileNumber, PhoneNumberCountry, PhoneNumber, PhoneExtensionNumber, FaxNumberCountry, FaxAreaCodeSubscriberNumber, FaxExtensionNumber     }    
;
    entity A_SalesOrderItemPrElement as projection on glassco_dev_0109.A_SalesOrderItemPrElement
    {        key SalesOrder, key SalesOrderItem, key PricingProcedureStep, key PricingProcedureCounter, ConditionType, PricingDateTime, PriceConditionDeterminationDte, ConditionCalculationType, ConditionBaseValue, ConditionRateValue, ConditionCurrency, ConditionQuantity, ConditionQuantityUnit, ConditionQuantitySAPUnit, ConditionQuantityISOUnit, ConditionCategory, ConditionIsForStatistics, PricingScaleType, IsRelevantForAccrual, CndnIsRelevantForInvoiceList, ConditionOrigin, IsGroupCondition, ConditionRecord, ConditionSequentialNumber, TaxCode, WithholdingTaxCode, CndnRoundingOffDiffAmount, ConditionAmount, TransactionCurrency, ConditionControl, ConditionInactiveReason, ConditionClass, PrcgProcedureCounterForHeader, FactorForConditionBasisValue, StructureCondition, PeriodFactorForCndnBasisValue, PricingScaleBasis, ConditionScaleBasisValue, ConditionScaleBasisUnit, ConditionScaleBasisCurrency, CndnIsRelevantForIntcoBilling, ConditionIsManuallyChanged, ConditionIsForConfiguration, VariantCondition     }    
;
    entity A_SalesOrderItemRelatedObject as projection on glassco_dev_0109.A_SalesOrderItemRelatedObject
    {        key SalesOrder, key SalesOrderItem, key SDDocRelatedObjectSequenceNmbr, SDDocumentRelatedObjectType, SDDocRelatedObjectSystem, SDDocRelatedObjectReference1, SDDocRelatedObjectReference2     }    
;
    entity A_SalesOrderItemText as projection on glassco_dev_0109.A_SalesOrderItemText
    {        key SalesOrder, key SalesOrderItem, key Language, key LongTextID, LongText     }    
;
    entity A_SalesOrderItmPrecdgProcFlow as projection on glassco_dev_0109.A_SalesOrderItmPrecdgProcFlow
    {        key SalesOrder, key SalesOrderItem, key DocRelationshipUUID, PrecedingDocument, PrecedingDocumentItem, PrecedingDocumentCategory, ProcessFlowLevel, RelatedProcFlowDocStsFieldName, SDProcessStatus, AccountingTransferStatus, PrelimBillingDocumentStatus, CreationDate, CreationTime, LastChangeDate     }    
;
    entity A_SalesOrderItmSubsqntProcFlow as projection on glassco_dev_0109.A_SalesOrderItmSubsqntProcFlow
    {        key SalesOrder, key SalesOrderItem, key DocRelationshipUUID, SubsequentDocument, SubsequentDocumentItem, SubsequentDocumentCategory, ProcessFlowLevel, RelatedProcFlowDocStsFieldName, SDProcessStatus, AccountingTransferStatus, PrelimBillingDocumentStatus, SubsqntDocItmPrecdgDocument, SubsqntDocItmPrecdgDocItem, SubsqntDocItmPrecdgDocCategory, CreationDate, CreationTime, LastChangeDate     }    
;
    entity A_SalesOrderPartnerAddress as projection on glassco_dev_0109.A_SalesOrderPartnerAddress
    {        key SalesOrder, key PartnerFunction, key AddressRepresentationCode, CorrespondenceLanguage, AddresseeFullName, OrganizationName1, OrganizationName2, OrganizationName3, OrganizationName4, CityName, DistrictName, PostalCode, StreetPrefixName1, StreetPrefixName2, StreetName, StreetSuffixName1, StreetSuffixName2, HouseNumber, Country, Region, FormOfAddress, TaxJurisdiction, TransportZone, POBox, POBoxPostalCode, EmailAddress, MobilePhoneCountry, MobileNumber, PhoneNumberCountry, PhoneNumber, PhoneExtensionNumber, FaxNumberCountry, FaxAreaCodeSubscriberNumber, FaxExtensionNumber     }    
;
    entity A_SalesOrderPrecdgProcFlow as projection on glassco_dev_0109.A_SalesOrderPrecdgProcFlow
    {        key SalesOrder, key DocRelationshipUUID, PrecedingDocument, PrecedingDocumentCategory, ProcessFlowLevel, OverallSDProcessStatus, CreationDate, CreationTime, LastChangeDate     }    
;
    entity A_SalesOrderRelatedObject as projection on glassco_dev_0109.A_SalesOrderRelatedObject
    {        key SalesOrder, key SDDocRelatedObjectSequenceNmbr, SDDocumentRelatedObjectType, SDDocRelatedObjectSystem, SDDocRelatedObjectReference1, SDDocRelatedObjectReference2     }    
;
    entity A_SalesOrderScheduleLine as projection on glassco_dev_0109.A_SalesOrderScheduleLine
    {        key SalesOrder, key SalesOrderItem, key ScheduleLine, RequestedDeliveryDate, ConfirmedDeliveryDate, OrderQuantityUnit, OrderQuantitySAPUnit, OrderQuantityISOUnit, ScheduleLineOrderQuantity, ConfdOrderQtyByMatlAvailCheck, DeliveredQtyInOrderQtyUnit, OpenConfdDelivQtyInOrdQtyUnit, CorrectedQtyInOrderQtyUnit, DelivBlockReasonForSchedLine     }    
;
    entity A_SalesOrderSubsqntProcFlow as projection on glassco_dev_0109.A_SalesOrderSubsqntProcFlow
    {        key SalesOrder, key DocRelationshipUUID, SubsequentDocument, SubsequentDocumentCategory, ProcessFlowLevel, OverallSDProcessStatus, CreationDate, CreationTime, LastChangeDate     }    
;
    entity A_SalesOrderText as projection on glassco_dev_0109.A_SalesOrderText
    {        key SalesOrder, key Language, key LongTextID, LongText     }    
;
    entity A_SlsOrdPaymentPlanItemDetails as projection on glassco_dev_0109.A_SlsOrdPaymentPlanItemDetails
    {        key SalesOrder, key PaymentPlanItem, PaymentPlan, ElectronicPaymentType, ElectronicPayment, EPaytValidityStartDate, EPaytValidityEndDate, ElectronicPaymentHolderName, AuthorizedAmountInAuthznCrcy, AuthorizationCurrency, AuthorizationByDigitalPaytSrvc, AuthorizationByAcquirer, AuthorizationDate, AuthorizationTime, AuthorizationStatusName, EPaytByDigitalPaymentSrvc, ElectronicPaymentCallStatus, EPaytAuthorizationResult, EPaytToBeAuthorizedAmount, EPaytAuthorizationIsExpired, EPaytAmountIsChanged, PreauthorizationIsRequested, PaymentServiceProvider, PaymentByPaymentServicePrvdr, TransactionByPaytSrvcPrvdr, MerchantByClearingHouse, PaymentCardAuthznRelationID, MaximumToBeAuthorizedAmount, PaytPlnForAuthorizationItem, PaytPlnItmForAuthorizationItem     }    
;
    entity A_SlsOrderItemBillingPlanItem as projection on glassco_dev_0109.A_SlsOrderItemBillingPlanItem
    {        key SalesOrder, key SalesOrderItem, key BillingPlan, key BillingPlanItem, BillingPlanDateCategory, BillingPlanBillingDate, BillingPlanAmount, TransactionCurrency, BillingPlanAmountPercent, CustomerPaymentTerms, ProposedBillingDocumentType, BillingPlanDateDescriptionCode, BillingBlockReason, BillingPlanServiceStartDate, BillingPlanServiceEndDate, BillingPlanRelatedBillgStatus, BillingPlanType, AdoptingBillingDateID, BillingPlanBillingRule, BillingPlanMilestoneUsage, BillgPlnDteCorrectionRfndType, AccountingExchangeRate, PostponementReason     }    
;

// material document

    entity A_MaterialDocumentHeader as projection on glassco_dev_0108.A_MaterialDocumentHeader
    {        key MaterialDocumentYear, key MaterialDocument, InventoryTransactionType, DocumentDate, PostingDate, CreationDate, CreationTime, CreatedByUser, MaterialDocumentHeaderText, ReferenceDocument, VersionForPrintingSlip, ManualPrintIsTriggered, CtrlPostgForExtWhseMgmtSyst, GoodsMovementCode     }    
;
    
    entity A_MaterialDocumentItem as projection on glassco_dev_0108.A_MaterialDocumentItem
    {        key MaterialDocumentYear, key MaterialDocument, key MaterialDocumentItem, Material, Plant, StorageLocation, Batch, BatchBySupplier, GoodsMovementType, InventoryStockType, InventoryValuationType, InventorySpecialStockType, Supplier, Customer, SalesOrder, SalesOrderItem, SalesOrderScheduleLine, PurchaseOrder, PurchaseOrderItem, WBSElement, ManufacturingOrder, ManufacturingOrderItem, GoodsMovementRefDocType, GoodsMovementReasonCode, Delivery, DeliveryItem, AccountAssignmentCategory, CostCenter, ControllingArea, CostObject, GLAccount, FunctionalArea, ProfitabilitySegment, ProfitCenter, MasterFixedAsset, FixedAsset, MaterialBaseUnitISOCode, MaterialBaseUnitSAPCode, MaterialBaseUnit, QuantityInBaseUnit, EntryUnitISOCode, EntryUnitSAPCode, EntryUnit, QuantityInEntryUnit, CompanyCodeCurrency, GdsMvtExtAmtInCoCodeCrcy, SlsPrcAmtInclVATInCoCodeCrcy, FiscalYear, FiscalYearPeriod, FiscalYearVariant, IssgOrRcvgMaterial, IssgOrRcvgBatch, IssuingOrReceivingPlant, IssuingOrReceivingStorageLoc, IssuingOrReceivingStockType, IssgOrRcvgSpclStockInd, IssuingOrReceivingValType, IsCompletelyDelivered, MaterialDocumentItemText, GoodsRecipientName, UnloadingPointName, ShelfLifeExpirationDate, ManufactureDate, SerialNumbersAreCreatedAutomly, Reservation, ReservationItem, ReservationItemRecordType, ReservationIsFinallyIssued, SpecialStockIdfgSalesOrder, SpecialStockIdfgSalesOrderItem, SpecialStockIdfgWBSElement, IsAutomaticallyCreated, MaterialDocumentLine, MaterialDocumentParentLine, HierarchyNodeLevel, GoodsMovementIsCancelled, ReversedMaterialDocumentYear, ReversedMaterialDocument, ReversedMaterialDocumentItem, ReferenceDocumentFiscalYear, InvtryMgmtRefDocumentItem, InvtryMgmtReferenceDocument, MaterialDocumentPostingType, InventoryUsabilityCode, EWMWarehouse, EWMStorageBin, DebitCreditCode     }    
;
  
    entity A_SerialNumberMaterialDocument as projection on glassco_dev_0108.A_SerialNumberMaterialDocument
    {        key Material, key SerialNumber, key MaterialDocument, key MaterialDocumentItem, key MaterialDocumentYear, ManufacturerSerialNumber, SerialNumberIsRecursive     }    
;

// delivery screen cds

    entity A_MaintenanceItemObject as projection on glassco_dev_0106.A_MaintenanceItemObject
    {        Assembly, Equipment, FunctionalLocation, key MaintenanceItemObject, key MaintenanceItemObjectList, MaintenanceNotification, MaintObjectLocAcctAssgmtNmbr, Material, SerialNumber     }    
;
    entity A_OutbDeliveryAddress as projection on glassco_dev_0106.A_OutbDeliveryAddress
    {        AdditionalStreetPrefixName, AdditionalStreetSuffixName, key AddressID, AddressTimeZone, Building, BusinessPartnerName1, BusinessPartnerName2, BusinessPartnerName3, BusinessPartnerName4, CareOfName, CityCode, CityName, CitySearch, CompanyPostalCode, CorrespondenceLanguage, Country, County, DeliveryServiceNumber, DeliveryServiceTypeCode, District, FaxNumber, Floor, FormOfAddress, FullName, HomeCityName, HouseNumber, HouseNumberSupplementText, Nation, Person, PhoneNumber, POBox, POBoxDeviatingCityName, POBoxDeviatingCountry, POBoxDeviatingRegion, POBoxIsWithoutNumber, POBoxLobbyName, POBoxPostalCode, PostalCode, PrfrdCommMediumType, Region, RoomNumber, SearchTerm1, StreetName, StreetPrefixName, StreetSearch, StreetSuffixName, TaxJurisdiction, TransportZone     }    
;
    entity A_OutbDeliveryDocFlow as projection on glassco_dev_0106.A_OutbDeliveryDocFlow
    {        Deliveryversion, key PrecedingDocument, PrecedingDocumentCategory, key PrecedingDocumentItem, Subsequentdocument, QuantityInBaseUnit, SubsequentDocumentItem, SDFulfillmentCalculationRule, key SubsequentDocumentCategory, TransferOrderInWrhsMgmtIsConfd     }    
;
    entity A_OutbDeliveryHeader as projection on glassco_dev_0106.A_OutbDeliveryHeader
    {        Shippinglocationtimezone, ActualDeliveryRoute, Receivinglocationtimezone, ActualGoodsMovementDate, ActualGoodsMovementTime, BillingDocumentDate, BillOfLading, CompleteDeliveryIsDefined, ConfirmationTime, CreatedByUser, CreationDate, CreationTime, CustomerGroup, DeliveryBlockReason, DeliveryDate, key DeliveryDocument, DeliveryDocumentBySupplier, DeliveryDocumentType, DeliveryIsInPlant, DeliveryPriority, DeliveryTime, DeliveryVersion, DepreciationPercentage, DistrStatusByDecentralizedWrhs, DocumentDate, ExternalIdentificationType, ExternalTransportSystem, FactoryCalendarByCustomer, GoodsIssueOrReceiptSlipNumber, GoodsIssueTime, HandlingUnitInStock, HdrGeneralIncompletionStatus, HdrGoodsMvtIncompletionStatus, HeaderBillgIncompletionStatus, HeaderBillingBlockReason, HeaderDelivIncompletionStatus, HeaderGrossWeight, HeaderNetWeight, HeaderPackingIncompletionSts, HeaderPickgIncompletionStatus, HeaderVolume, HeaderVolumeUnit, HeaderWeightUnit, IncotermsClassification, IncotermsTransferLocation, IntercompanyBillingDate, InternalFinancialDocument, IsDeliveryForSingleWarehouse, IsExportDelivery, LastChangeDate, LastChangedByUser, LoadingDate, LoadingPoint, LoadingTime, MeansOfTransport, MeansOfTransportRefMaterial, MeansOfTransportType, OrderCombinationIsAllowed, OrderID, OverallDelivConfStatus, OverallDelivReltdBillgStatus, OverallGoodsMovementStatus, OverallIntcoBillingStatus, OverallPackingStatus, OverallPickingConfStatus, OverallPickingStatus, OverallProofOfDeliveryStatus, OverallSDProcessStatus, OverallWarehouseActivityStatus, OvrlItmDelivIncompletionSts, OvrlItmGdsMvtIncompletionSts, OvrlItmGeneralIncompletionSts, OvrlItmPackingIncompletionSts, OvrlItmPickingIncompletionSts, PaymentGuaranteeProcedure, PickedItemsLocation, PickingDate, PickingTime, PlannedGoodsIssueDate, ProofOfDeliveryDate, ProposedDeliveryRoute, ReceivingPlant, RouteSchedule, SalesDistrict, SalesOffice, SalesOrganization, SDDocumentCategory, ShipmentBlockReason, ShippingCondition, ShippingPoint, ShippingType, ShipToParty, SoldToParty, SpecialProcessingCode, StatisticsCurrency, Supplier, TotalBlockStatus, TotalCreditCheckStatus, TotalNumberOfPackage, TransactionCurrency, TransportationGroup, TransportationPlanningDate, TransportationPlanningStatus, TransportationPlanningTime, UnloadingPointName, Warehouse, WarehouseGate, WarehouseStagingArea,to_DeliveryDocumentItem     }    
;
    entity A_OutbDeliveryItem as projection on glassco_dev_0106.A_OutbDeliveryItem
    {        ActualDeliveredQtyInBaseUnit, DeliveryVersion, ActualDeliveryQuantity, AdditionalCustomerGroup1, AdditionalCustomerGroup2, AdditionalCustomerGroup3, AdditionalCustomerGroup4, AdditionalCustomerGroup5, AdditionalMaterialGroup1, AdditionalMaterialGroup2, AdditionalMaterialGroup3, AdditionalMaterialGroup4, AdditionalMaterialGroup5, AlternateProductNumber, BaseUnit, Batch, BatchBySupplier, BatchClassification, BOMExplosion, BusinessArea, ConsumptionPosting, ControllingArea, CostCenter, CreatedByUser, CreationDate, CreationTime, CustEngineeringChgStatus, key DeliveryDocument, key DeliveryDocumentItem, DeliveryDocumentItemCategory, DeliveryDocumentItemText, DeliveryGroup, DeliveryQuantityUnit, DeliveryRelatedBillingStatus, DeliveryToBaseQuantityDnmntr, DeliveryToBaseQuantityNmrtr, DepartmentClassificationByCust, DistributionChannel, Division, FixedShipgProcgDurationInDays, GLAccount, GoodsMovementReasonCode, GoodsMovementStatus, GoodsMovementType, HigherLevelItem, InspectionLot, InspectionPartialLot, IntercompanyBillingStatus, InternationalArticleNumber, InventorySpecialStockType, InventoryValuationType, IsCompletelyDelivered, IsNotGoodsMovementsRelevant, IsSeparateValuation, IssgOrRcvgBatch, IssgOrRcvgMaterial, IssgOrRcvgSpclStockInd, IssgOrRcvgStockCategory, IssgOrRcvgValuationType, IssuingOrReceivingPlant, IssuingOrReceivingStorageLoc, ItemBillingBlockReason, ItemBillingIncompletionStatus, ItemDeliveryIncompletionStatus, ItemGdsMvtIncompletionSts, ItemGeneralIncompletionStatus, ItemGrossWeight, ItemIsBillingRelevant, ItemNetWeight, ItemPackingIncompletionStatus, ItemPickingIncompletionStatus, ItemVolume, ItemVolumeUnit, ItemWeightUnit, LastChangeDate, LoadingGroup, ManufactureDate, Material, MaterialByCustomer, MaterialFreightGroup, MaterialGroup, MaterialIsBatchManaged, MaterialIsIntBatchManaged, NumberOfSerialNumbers, OrderID, OrderItem, OriginalDeliveryQuantity, OriginallyRequestedMaterial, OverdelivTolrtdLmtRatioInPct, PackingStatus, PartialDeliveryIsAllowed, PaymentGuaranteeForm, PickingConfirmationStatus, PickingControl, PickingStatus, Plant, PrimaryPostingSwitch, ProductAvailabilityDate, ProductAvailabilityTime, ProductConfiguration, ProductHierarchyNode, ProfitabilitySegment, ProfitCenter, ProofOfDeliveryRelevanceCode, ProofOfDeliveryStatus, QuantityIsFixed, ReceivingPoint, ReferenceDocumentLogicalSystem, ReferenceSDDocument, ReferenceSDDocumentCategory, ReferenceSDDocumentItem, RetailPromotion, SalesDocumentItemType, SalesGroup, SalesOffice, SDDocumentCategory, SDProcessStatus, ShelfLifeExpirationDate, StatisticsDate, StockType, StorageBin, StorageLocation, StorageType, SubsequentMovementType, TransportationGroup, UnderdelivTolrtdLmtRatioInPct, UnlimitedOverdeliveryIsAllowed, VarblShipgProcgDurationInDays, Warehouse, WarehouseActivityStatus, WarehouseStagingArea, WarehouseStockCategory, WarehouseStorageBin     }    
;
    entity A_OutbDeliveryPartner as projection on glassco_dev_0106.A_OutbDeliveryPartner
    {        AddressID, ContactPerson, Customer, key PartnerFunction, Personnel, key SDDocument, SDDocumentItem, Supplier     }    
;
    entity A_SerialNmbrDelivery as projection on glassco_dev_0106.A_SerialNmbrDelivery
    {        DeliveryDate, DeliveryDocument, DeliveryDocumentItem, key MaintenanceItemObjectList, SDDocumentCategory     }  

// material stock api

 entity A_MatlStkInAcctMod as projection on glassco_dev_0164.A_MatlStkInAcctMod
    {        key Material, key Plant, key StorageLocation, key Batch, key Supplier, key Customer, key WBSElementInternalID, key SDDocument, key SDDocumentItem, key InventorySpecialStockType, key InventoryStockType, WBSElementExternalID, MaterialBaseUnit, MatlWrhsStkQtyInMatlBaseUnit     }   

 entity A_MaterialStock as projection on glassco_dev_0164.A_MaterialStock
    {        key Material, MaterialBaseUnit     }  
    
action validateSalesOrderMaterial(
  SalesOrder     : String,
  SalesOrderItem : String,
  Material       : String
) returns array of String;   

}

