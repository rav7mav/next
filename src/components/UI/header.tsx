"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
} from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Logo = () => {
  return (
    <Image
      src="/Logo.jpg"
      alt="Татарская куйхня"
      width={50}
      height={50}
      //   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className="rounded-xl shadow-md mr-4"
      priority
    />
  );
};

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Рецепты" },
    { href: "/ingredients", label: "Ингридиенты" },
    { href: "/about", label: "О нас" },
  ];

  const navList = navItems.map((el) => {
    const isActive = pathname === el.href;
    return (
      <NavbarItem key={el.href}>
        <Link
          color="foreground"
          href={el.href}
          className={`
            hover:bg-white hover:text-black rounded-xl p-2
            ${isActive ? "bg-white text-black" : "text-inherit"}
          `}
        >
          {el.label}
        </Link>
      </NavbarItem>
    );
  });

  return (
    <Navbar>
      <NavbarBrand>
        <Link href="/" className="flex items-center">
          <Logo />
          <p className="font-bold text-inherit">Татарская кухня</p>
        </Link>
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {navList}
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Link href="#">Login</Link>
        </NavbarItem>
        <NavbarItem>
          <Button as={Link} color="primary" href="#" variant="flat">
            Sign Up
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
