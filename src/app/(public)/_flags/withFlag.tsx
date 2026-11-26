"use client";

import type { ReactNode } from "react";
import type { FeatureFlagKey } from "@/app/(private)/instellingen/_featureFlags";
import { useFlag } from "./flagsContext";

/** Shows the children only while the flag is on. */
const WithFlag = ({
  flag,
  children,
}: {
  flag: FeatureFlagKey;
  children: ReactNode;
}) => (useFlag(flag) ? children : null);

export default WithFlag;
