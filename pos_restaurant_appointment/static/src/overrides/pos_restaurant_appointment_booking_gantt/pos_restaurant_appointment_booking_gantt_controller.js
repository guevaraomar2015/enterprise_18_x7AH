import { patch } from "@web/core/utils/patch";
import { AppointmentBookingGanttController } from "@appointment/views/gantt/gantt_controller";
import { hasTouch } from "@web/core/browser/feature_detection";

patch(AppointmentBookingGanttController, {
    template: "pos_restaurant_appointment.PosRestaurantAppointmentBookingGanttController",
});

patch(AppointmentBookingGanttController.prototype, {
    setup() {
        super.setup();
        this.autofocus = hasTouch() ? false : true;
    },
});
