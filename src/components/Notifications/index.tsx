import React, { useEffect, useRef, useState } from "react";
import {
    Box,
    Divider,
    IconButton,
    List,
    ListItem,
    Popover,
    Typography,
} from "@mui/material";
import {
    AdminPanelSettings,
    AttachMoney,
    LocalShipping,
    Notifications as NotificationIcon,
} from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import { Notification, NotificationCategory } from "@/types";
import { timeDifference } from "@/utils/common";

function Notifications() {
    const ref = useRef<any>(null);
    const [isOpen, setOpen] = useState<boolean>(false);
    const [notifications, setNotifications] = useState<Array<Notification>>([]);

    useEffect(() => {
        Apis.getNotifications().then((res) => {
            if (res.success) {
                setNotifications(res.data);
            }
        });
    }, []);

    const handleOpen = (): void => {
        setOpen(true);
    };

    const handleClose = (): void => {
        setOpen(false);
    };

    const onDeleteNotification = async (notificationId: number) => {
        const res = await Apis.deleteNotification(notificationId);
        if (res.success) {
            setNotifications(notifications.filter((n) => n.id !== notificationId));
        } else {
            toast.notify(res.error_message, { type: "error" });
        }
    };

    const onClearAll = async () => {
        const res = await Apis.deleteAllNotifications();
        if (res.success) {
            setNotifications([]);
        } else {
            toast.notify(res.error_message, { type: "error" });
        }
        setOpen(false);
    };

    const num = notifications.length;

    return (
        <>
            <div className="bg-white rounded-2xl p-4">
                <div
                    ref={ref}
                    onClick={handleOpen}
                    className="cursor-pointer"
                >
                    <NotificationIcon />
                    {num > 0 && (
                        <div className="absolute top-[12pz] right-[12px] w-[10px] h-[10px] rounded-full bg-red-600" />
                    )}
                </div>
            </div>
            <Popover
                anchorEl={ref.current}
                onClose={handleClose}
                open={isOpen}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <Box
                    sx={{ p: 2 }}
                    display="flex"
                    alignItems="center"
                    justifyContent="flex-end"
                >
                    {
                        notifications.length > 0 ?
                        <Typography
                            variant="button"
                            className="cursor-pointer"
                            onClick={() => onClearAll()}
                        >
                            Clear All
                        </Typography>
                            :
                        <div className="title4 w-[260px] h-[90px] flex items-center justify-center">No New Notifications</div>
                    }
                </Box>
                <Divider />
                <List sx={{ p: 0 }}>
                    {notifications.map((n, index) => {
                        let typeIcon = <AttachMoney />;
                        if (n.category == NotificationCategory.System) {
                            typeIcon = <AdminPanelSettings />;
                        } else if (n.category == NotificationCategory.Shipment) {
                            typeIcon = <LocalShipping />;
                        }

                        return (
                            <ListItem
                                key={index}
                                sx={{
                                    p: 1,
                                    minWidth: 350,
                                    display: { xs: "block", sm: "flex" },
                                }}
                            >
                                <Box display="flex" className="gap-2 w-full">
                                    {typeIcon}
                                    <Box className="flex-grow">
                                        <Box display="flex" justifyContent="space-between">
                                            <Typography sx={{ fontWeight: "bold" }}>
                                                {n.title}
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                sx={{ textTransform: "none" }}
                                            >
                                                {timeDifference(n.createdAt)}
                                            </Typography>
                                        </Box>
                                        <Typography
                                            component="span"
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {" "}
                                            {n.description}
                                        </Typography>
                                    </Box>
                                </Box>
                                <IconButton
                                    onClick={() => onDeleteNotification(n.id)}
                                    className="dark:text-white"
                                >
                                    <CloseIcon width={24} height={24} />
                                </IconButton>
                            </ListItem>
                        );
                    })}
                </List>
            </Popover>
        </>
    );
}

export default Notifications;
