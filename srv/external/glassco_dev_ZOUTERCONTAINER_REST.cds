/* checksum : 79ff2ae73d54d14ca12d4e7b7e9f8601 */
@cds.external : true
@Common.CreatedBy : CreatedBy
@Common.CreatedAt : CreatedAt
@Common.ChangedBy : LastChangedBy
@Common.ChangedAt : LastChangedAt
@Common.Label : 'OC Root Entity'
@Common.Messages : SAP__Messages
@Common.ApplyMultiUnitBehaviorForSortingAndFiltering : true
@Capabilities.FilterFunctions : [
  'eq',
  'ne',
  'gt',
  'ge',
  'lt',
  'le',
  'and',
  'or',
  'contains',
  'startswith',
  'endswith',
  'any',
  'all'
]
@SAP__support.TechnicalInfoLinks.Url : '../../../../default/iwbep/common/0001/$metadata'
@SAP__support.TechnicalInfoLinks.FunctionImport : 'GetTechnicalInfoLinks'
@Capabilities.SupportedFormats : [ 'application/json', 'application/pdf' ]
@PDF.Features.DocumentDescriptionReference : '../../../../default/iwbep/common/0001/$metadata'
@PDF.Features.DocumentDescriptionCollection : 'MyDocumentDescriptions'
@PDF.Features.ArchiveFormat : true
@PDF.Features.Border : true
@PDF.Features.CoverPage : true
@PDF.Features.FitToPage : true
@PDF.Features.FontName : true
@PDF.Features.FontSize : true
@PDF.Features.HeaderFooter : true
@PDF.Features.IANATimezoneFormat : true
@PDF.Features.Margin : true
@PDF.Features.Padding : true
@PDF.Features.ResultSizeDefault : 20000
@PDF.Features.ResultSizeMaximum : 20000
@PDF.Features.Signature : true
@PDF.Features.TextDirectionLayout : true
@PDF.Features.Treeview : true
@PDF.Features.UploadToFileShare : true
@Capabilities.KeyAsSegmentSupported : true
@Capabilities.AsynchronousRequestsSupported : true
service glassco_dev_ZOUTERCONTAINER_REST {
  @cds.external : true
  type SAP__Message {
    code : String not null;
    message : String not null;
    target : String;
    additionalTargets : many String not null;
    transition : Boolean not null;
    @odata.Type : 'Edm.Byte'
    numericSeverity : Integer not null;
    longtextUrl : String;
  };

  @cds.external : true
  @cds.persistence.skip : true
  @Common.Label : 'Projection View For Delivery Qr'
  @Common.Messages : SAP__Messages
  @Capabilities.SearchRestrictions.Searchable : false
  @Capabilities.UpdateRestrictions.DeltaUpdateSupported : true
  @Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
  @Capabilities.DeepUpdateSupport.ContentIDSupported : true
  entity Delivery {
    key DeliveryDocument : String(10) not null;
    DeliveryQrCode : String(40) not null;
    DeliveryQrCodeUrl : String(255) not null;
    TotalOcCount : String(5) not null;
    TotalIcCount : String(5) not null;
    TotalBoxCount : String(5) not null;
    TotalPieces : String(10) not null;
    PgiStatus : String(20) not null;
    CreatedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    CreatedAt : Timestamp;
    LastChangedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    LastChangedAt : Timestamp;
    SAP__Messages : many SAP__Message not null;
  };

  @cds.external : true
  @cds.persistence.skip : true
  @Common.Label : 'Composition View for Inner Container'
  @Common.Messages : SAP__Messages
  @Capabilities.SearchRestrictions.Searchable : false
  @Capabilities.UpdateRestrictions.DeltaUpdateSupported : true
  @Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
  @Capabilities.DeepUpdateSupport.ContentIDSupported : true
  entity InnerCont {
    key ICID : String(20) not null;
    OCID : String(20) not null;
    ICQRCode : String(40) not null;
    ICQRCodeURL : String(255) not null;
    BatchID : String(50) not null;
    Material : String(50) not null;
    SalesOrder : String(50) not null;
    OrderNo : String(50) not null;
    Item : String(10) not null;
    CreatedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    CreatedAt : Timestamp;
    LastChangedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    LastChangedAt : Timestamp;
    SAP__Messages : many SAP__Message not null;
  };

  @cds.external : true
  @cds.persistence.skip : true
  @Capabilities.NavigationRestrictions.RestrictedProperties : [
    { NavigationProperty: _Boxes, InsertRestrictions: { Insertable: false } },
    {
      NavigationProperty: _OC,
      InsertRestrictions: { Insertable: false },
      DeepUpdateSupport: { Supported: false }
    }
  ]
  @Capabilities.SearchRestrictions.Searchable : false
  @Capabilities.UpdateRestrictions.DeltaUpdateSupported : true
  @Capabilities.UpdateRestrictions.NonUpdatableProperties : [ 'OCID' ]
  @Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_Boxes', '_OC' ]
  @Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
  @Capabilities.DeepUpdateSupport.ContentIDSupported : true
  @Capabilities.InsertRestrictions.Insertable : false
  entity InnerContainer {
    key ICID : String(20) not null;
    OCID : String(20) not null;
    ICQRCode : String(40) not null;
    ICQRCodeurl : String(255) not null;
    BatchID : String(50) not null;
    Material : String(50) not null;
    SalesOrder : String(50) not null;
    Item : String(10) not null;
    OrderNo : String(50) not null;
    CreatedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    CreatedAt : Timestamp;
    LastChangedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    LastChangedAt : Timestamp;
    SAP__Messages : many SAP__Message not null;
    _Boxes : Association to many Material {  };
    _OC : Association to one OuterContainer;
  };

  @cds.external : true
  @cds.persistence.skip : true
  @Common.CreatedBy : CreatedBy
  @Common.CreatedAt : CreatedAt
  @Common.ChangedBy : LastChangedBy
  @Common.ChangedAt : LastChangedAt
  @Common.Label : 'Box Grandchild Entity'
  @Capabilities.SearchRestrictions.Searchable : false
  @Capabilities.InsertRestrictions.Insertable : false
  @Capabilities.DeleteRestrictions.Deletable : false
  @Capabilities.UpdateRestrictions.Updatable : false
  @Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
  entity Material {
    key BoxID : String(30) not null;
    ICID : String(20) not null;
    BoxIDCode : String(40) not null;
    BoxQRCodeurl : String(255) not null;
    ConfirmationGroup : String(20) not null;
    Material : String(50) not null;
    Item : String(10) not null;
    BatchID : String(50) not null;
    Piece : String(50) not null;
    SalesOrder : String(50) not null;
    OrderNo : String(50) not null;
    CreatedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    CreatedAt : Timestamp;
    LastChangedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    LastChangedAt : Timestamp;
  };

  @cds.external : true
  @cds.persistence.skip : true
  @Common.Label : 'Compostion View for material Box'
  @Common.Messages : SAP__Messages
  @Capabilities.SearchRestrictions.Searchable : false
  @Capabilities.UpdateRestrictions.DeltaUpdateSupported : true
  @Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
  @Capabilities.DeepUpdateSupport.ContentIDSupported : true
  entity MaterialBox {
    key BoxID : String(30) not null;
    ICID : String(20) not null;
    BoxIDCode : String(40) not null;
    BoxQRCodeurl : String(255) not null;
    ConfirmationGroup : String(20) not null;
    Material : String(50) not null;
    Item : String(10) not null;
    BatchID : String(50) not null;
    Piece : String(50) not null;
    SalesOrder : String(50) not null;
    OrderNo : String(50) not null;
    CreatedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    CreatedAt : Timestamp;
    LastChangedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    LastChangedAt : Timestamp;
    SAP__Messages : many SAP__Message not null;
  };

  @cds.external : true
  @cds.persistence.skip : true
  @Capabilities.NavigationRestrictions.RestrictedProperties : [
    { NavigationProperty: _ICs, InsertRestrictions: { Insertable: true } }
  ]
  @Capabilities.SearchRestrictions.Searchable : false
  @Capabilities.UpdateRestrictions.DeltaUpdateSupported : true
  @Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_ICs' ]
  @Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
  @Capabilities.DeepUpdateSupport.ContentIDSupported : true
  entity OuterContainer {
    key OCID : String(20) not null;
    OCQRCode : String(40) not null;
    OCQRCodeurl : String(255) not null;
    Item : String(50) not null;
    BatchID : String(50) not null;
    Material : String(50) not null;
    SalesOrder : String(50) not null;
    OrderNo : String(50) not null;
    Status : String(50) not null;
    CreatedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    CreatedAt : Timestamp;
    LastChangedBy : String(12) not null;
    @odata.Precision : 7
    @odata.Type : 'Edm.DateTimeOffset'
    LastChangedAt : Timestamp;
    SAP__Messages : many SAP__Message not null;
    _ICs : Composition of many InnerContainer;
  };
};

