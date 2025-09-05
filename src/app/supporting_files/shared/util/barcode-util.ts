import { Directive, OnDestroy, OnInit } from "@angular/core";
import { LocationService } from "../services/location.service";
import { WebsocketService } from "../services/websocket.service";
import { distinctUntilChanged, filter, Subscription } from "rxjs";
import { MatSnackBar } from "@angular/material/snack-bar";
import { showErrorMessage } from "./raster-utils";


@Directive()
export class BarCodeUtil implements OnDestroy, OnInit {

    private deviceSubscription!: Subscription;

    constructor(private locationService: LocationService,
        private webSocketService: WebsocketService,
        private snackbar: MatSnackBar
    ) {
        this.initialize();
    }
    ngOnInit(): void {
    }

    initialize(): void {
        this.deviceSubscription = this.locationService.locationDevice$
            .pipe(
                filter(device => device !== null && device !== undefined),
                distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr))
            )
            .subscribe((device) => {
                if (device) {
                    if (device.ipAddress && device.port) {
                        this.webSocketService.disconnect();
                        setTimeout(() => {
                            this.webSocketService.connect(device.ipAddress, device.port);
                        }, 500);
                    } else {
                        console.error('Invalid device: Missing ipAddress or port');
                    }
                } else {
                    console.error('Received an invalid device: device is null or undefined');
                }
            });
    }


    sendPrintData(base64String: string) {
        const currentDevice = this.locationService.getCurrentLocationDevice();
        if (!currentDevice || !currentDevice.name) {
            console.error('No printer selected or device name missing.');
            showErrorMessage(this.snackbar, 'No printer selected');
            return;
        }
        const payload = {
            printerName: currentDevice.name,
            data: base64String,
        };
        // console.log('Sending print data:', payload);
        this.webSocketService.sendPrintDataToLocalPrinter(payload);
    }

    public diconnectSocket() {
        this.webSocketService.disconnect();
        if (this.deviceSubscription) {
            this.deviceSubscription.unsubscribe();
        }
    }


    ngOnDestroy(): void {
        if (this.deviceSubscription) {
            this.deviceSubscription.unsubscribe();
        }

    }
}
