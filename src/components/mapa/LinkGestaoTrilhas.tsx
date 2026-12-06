"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./mapa.module.css";

export function LinkGestaoTrilhas() {
  const { account, hasPermission } = useAuth();
  const podeGerenciar =
    account?.perfis.includes("ADMIN") &&
    (hasPermission("trilhas:criar") || hasPermission("trilhas:editar"));

  if (!podeGerenciar) return null;

  return (
    <Link href="/gestao/trilhas" className={styles.linkGestaoTrilhas}>
      Gerenciar trilhas
    </Link>
  );
}
