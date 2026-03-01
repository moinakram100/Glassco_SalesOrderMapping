using glassco_dev_ZOUTERCONTAINER_REST from './external/glassco_dev_ZOUTERCONTAINER_REST.cds';

service glassco_dev_ZOUTERCONTAINER_RESTSampleService{

    entity Delivery as projection on glassco_dev_ZOUTERCONTAINER_REST.Delivery
    {        key DeliveryDocument, DeliveryQrCode, DeliveryQrCodeUrl, TotalOcCount, TotalIcCount, TotalBoxCount, TotalPieces, PgiStatus, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages     }    ;

    entity InnerCont as projection on glassco_dev_ZOUTERCONTAINER_REST.InnerCont
    {        key ICID, OCID, ICQRCode, ICQRCodeURL, BatchID, Material, SalesOrder, OrderNo, Item, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages     }    ;

    entity InnerContainer as projection on glassco_dev_ZOUTERCONTAINER_REST.InnerContainer
    {        key ICID, OCID, ICQRCode, ICQRCodeurl, BatchID, Material, SalesOrder, Item, OrderNo, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages     }    ;

    entity Material as projection on glassco_dev_ZOUTERCONTAINER_REST.Material
    {        key BoxID, ICID, BoxIDCode, BoxQRCodeurl, ConfirmationGroup, Material, Item, BatchID, Piece, SalesOrder, OrderNo, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt     }    ;

    entity MaterialBox as projection on glassco_dev_ZOUTERCONTAINER_REST.MaterialBox
    {        key BoxID, ICID, BoxIDCode, BoxQRCodeurl, ConfirmationGroup, Material, Item, BatchID, Piece, SalesOrder, OrderNo, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages     }    ;

    entity OuterContainer as projection on glassco_dev_ZOUTERCONTAINER_REST.OuterContainer
    {        key OCID, OCQRCode, OCQRCodeurl, Item, BatchID, Material, SalesOrder, OrderNo, Status, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, SAP__Messages     }    ;
}