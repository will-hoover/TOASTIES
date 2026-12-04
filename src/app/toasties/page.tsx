"use client";
import GradientBanner from "@/components/GradientBanner";
import RoomMenu from "@/components/RoomMenu";
import { ToastContext } from "@/context/ToastContext";
import { endToast } from "@/utilities/toastiesActions";
import { Box, Button, Stack, Typography } from "@mui/material";
import { use, useState } from "react";
import AdminConfirm from "@/components/Feedback/AdminConfirm";

const ToastiesHome = () => {
  const { toast, setToast } = use(ToastContext);
  const [confirmEndOpen, setConfirmEndOpen] = useState<boolean>(false);
  const confirmEndMessage = `Are you sure you're ready to end ${toast?.name}? Toasts cannot be restarted, so if more edits are needed, you'll need to get The Hoove involved.`;

  const handleConfirmEnd = async (password: string) => {
    const response = await endToast({ password: password, payload: null });
    if (response.code !== 204) {
      // TODO: display error to user
      console.log("Error ending toast");
      return false;
    }
    setToast(null);
    // TODO: set this to the pantry stats page for this toast when implemented
    window.location.href = "/";
    return true;
  };

  // const handleAddRoom = async () => {
  //   setLoading(true);
  //   const newRoom = await addRoom();
  //   if (typeof newRoom !== "number") {
  //     setLoading(false);
  //     return;
  //   }
  //   if (toast) toast.rooms = newRoom;
  //   setRoomCount(newRoom);
  //   setLoading(false);
  //   setRoomSuccessOpen(true);
  // };

  return toast ? (
    // <Stack
    //   direction="column"
    //   spacing={7}
    // >
    <>
      <GradientBanner>
        <Typography
          variant="h1"
          align="center"
          sx={{ fontWeight: 400, color: "white" }}
        >
          {toast.name}
        </Typography>
      </GradientBanner>
      <Typography variant="h2" sx={{ textAlign: "center", padding: 5 }}>
        Game Options
      </Typography>
      <Box sx={{ maxWidth: "300px", margin: "auto" }}>
        <Stack direction={"column"} spacing={3}>
          <Stack direction={"row"} sx={{ width: "100%" }}>
            <RoomMenu
              text="Start packet"
              roomCount={toast.rooms}
              sx={{ marginRight: "10px", width: "145px" }}
            />
            <RoomMenu
              text="Stats"
              roomCount={toast.rooms}
              stats
              sx={{ width: "145px" }}
            />
          </Stack>
          <Button
            variant="outlined"
            color="error"
            onClick={() => setConfirmEndOpen(true)}
          >
            End {toast.name}
          </Button>
        </Stack>
      </Box>
      <AdminConfirm
        open={confirmEndOpen}
        message={confirmEndMessage}
        onConfirm={handleConfirmEnd}
        onCancel={() => setConfirmEndOpen(false)}
      />
    </>
  ) : (
    // </Stack>
    <p>:(</p>
  );
};

export default ToastiesHome;
