const cds = require('@sap/cds');

module.exports = async (srv) => 
{        
    // Using CDS API      
    const glassco_dev_ZOUTERCONTAINER_REST = await cds.connect.to("glassco_dev_ZOUTERCONTAINER_REST"); 
      srv.on('READ', 'Delivery', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('READ', 'InnerCont', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('READ', 'InnerContainer', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('READ', 'Material', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('READ', 'MaterialBox', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
      srv.on('READ', 'OuterContainer', req => glassco_dev_ZOUTERCONTAINER_REST.run(req.query)); 
}