/** @odoo-module **/

import { registry } from '@web/core/registry';
import { uuid } from '@web/views/utils';
import { DeviceController } from '@iot/device_controller';

export const deliveryIoTNotificationService = {
    dependencies: ['multi_tab', 'bus_service', 'iot_longpolling', 'notification'],
    start(_, { multi_tab, bus_service, iot_longpolling, notification }) {
        function _printDocuments(identifier, iotIp, documents, iot_idempotent_ids) {
            const iotDevice = new DeviceController(iot_longpolling, { identifier, iot_ip: iotIp });
            for (const [i, document] of documents.entries()) {
                iotDevice.action({
                    document,
                    iot_idempotent_id: iot_idempotent_ids && iot_idempotent_ids[i],
                    print_id: uuid(),
                }).catch((e) => {
                    console.debug(
                        "Failed to send the broadcasted printing job to the IoT device " +
                        "(note that another connected user might have succeeded):", e
                    );
                });
            }
        }
        bus_service.subscribe("iot_print_documents", ({ documents, iot_device_identifier, iot_idempotent_ids, iot_ip }) => {
            if (multi_tab.isOnMainTab()) {
                _printDocuments(iot_device_identifier, iot_ip, documents, iot_idempotent_ids);
            }
        });
    },
};

registry.category('services').add('delivery_iot_notification_service', deliveryIoTNotificationService);
