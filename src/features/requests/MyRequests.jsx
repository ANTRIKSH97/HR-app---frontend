import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

const myRequests = useMemo(
    () => requests.filter((r) => r.userId === currentUser.id),
    [requests, currentUser]
  );

export default myRequests;