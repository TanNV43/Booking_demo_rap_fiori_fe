sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"booking5/test/integration/pages/BookingSRVList.gen",
	"booking5/test/integration/pages/BookingSRVObjectPage.gen",
	"booking5/test/integration/pages/BookingItemSRVObjectPage.gen"
], function (JourneyRunner, BookingSRVListGenerated, BookingSRVObjectPageGenerated, BookingItemSRVObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('booking5') + '/test/flp.html#app-preview',
        pages: {
			onTheBookingSRVListGenerated: BookingSRVListGenerated,
			onTheBookingSRVObjectPageGenerated: BookingSRVObjectPageGenerated,
			onTheBookingItemSRVObjectPageGenerated: BookingItemSRVObjectPageGenerated
        },
        async: true
    });

    return runner;
});

