sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],
function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("project5.project5.controller.View1", {

        onInit: function () {

        },

        onFilterCompanies: function (oEvent) {

            let aFilters = [];
            let sQuery = oEvent.getParameter("query");

            if (sQuery) {
                aFilters.push(
                    new Filter("Carrid", FilterOperator.EQ, sQuery)
                );
            }

            let oListCompany = this.byId("companyList");

            let oBinding = oListCompany.getBinding("items");

            oBinding.filter(aFilters);
        }

    });
});