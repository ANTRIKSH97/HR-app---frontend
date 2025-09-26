import React, { useState, useEffect, useMemo } from "react";

const myRequests = useMemo(
    () => requests.filter((r) => r.userId === currentUser.id),
    [requests, currentUser]
  );

export default myRequests;