"use client";

import type { ReactNode } from "react";
import type { FeatureFlagKey } from "@/app/(private)/instellingen/_featureFlags";
import { useFlag } from "./flagsContext";

/** Shows the children only while the flag is off. */
const WithoutFlag = ({
  flag,
  children,
}: {
  flag: FeatureFlagKey;
  children: ReactNode;
}) => (useFlag(flag) ? null : children);

export default WithoutFlag;
