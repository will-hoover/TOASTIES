"use client";

import { PlayerContext } from "@/context/PlayerContext";
import { Buzz } from "@/utilities/types";
import { Button, Divider, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import { use } from "react";
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';

type BuzzValueProps = {
  buzz: Buzz;
  onDelete: () => void;
};

const BuzzValue = ({ buzz, onDelete }: BuzzValueProps) => {
  const { getFullName } = use(PlayerContext);

  return (
    <Stack direction="row">
      <Typography variant="body1" sx={{ padding: "0 1.5vw", width: "13rem" }}>
        {getFullName(buzz.player)}
      </Typography>
      <Divider orientation="vertical" flexItem />
      <Typography variant="body1" sx={{ padding: "0 1vw", width: 50 }}>
        {buzz.points}
      </Typography>
      <Divider orientation="vertical" flexItem />
      <Tooltip title="Delete Buzz">
        <IconButton onClick={onDelete}>
          <DeleteTwoToneIcon fontSize="small"/>
        </IconButton>
      </Tooltip>
    </Stack>
  );
};

export default BuzzValue;
