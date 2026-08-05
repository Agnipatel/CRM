"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import { useIsMobile } from "@/hooks/use-mobile";

// ---- MENU DATA ----
const dashboardMenu = [
  { title: "Front Desk", href: "/front-desk" },
  { title: "Visitors Registration", href: "/visitors" },
  { title: "Mark Attendance", href: "/attendance" },
  { title: "Payment Report", href: "/payment-report" },
  { title: "Fee Due Report", href: "/fee-due" },
  { title: "Active Student List", href: "/active-students" },
];

const academicMenu = [
  { title: "Enquiry with OTP", href: "/academic/enquiry" },
  { title: "Academic Leads", href: "/academic/leads" },
  { title: "Academic Dropouts", href: "/academic/dropouts" },
  { title: "Sessions", href: "/academic/sessions" },
  { title: "Study Material", href: "/academic/study-material" },
  { title: "Student Academic Details", href: "/academic/details" },
];

const feesMenu = [
  { title: "Fee Completed List", href: "/fee/completed" },
  { title: "Fee Carry Forward", href: "/fee/carry-forward" },
  { title: "Balance Report", href: "/fee/balance" },
  { title: "Student Ledger", href: "/fee/ledger" },
  { title: "Fee Type", href: "/fee/type" },
  { title: "Financial Dropouts", href: "/fee/financial-dropouts" },
];

const courseMenu = [
  { title: "Course Setup", href: "/course/setup" },
  { title: "Course List", href: "/course/list" },
  { title: "Course Content", href: "/course/content" },
  { title: "Show Course Details", href: "/course/details" },
];

const examMenu = [
  { title: "Exam Setup", href: "/exam/setup" },
  { title: "Online Exam", href: "/exam/online" },
  { title: "Enter Marks", href: "/exam/enter-marks" },
  { title: "Marksheet Report", href: "/exam/marksheet" },
  { title: "Exam Attendance", href: "/exam/attendance" },
];

const staffMenu = [
  { title: "Add Staff", href: "/staff/add" },
  { title: "Staff List", href: "/staff/list" },
  { title: "Staff Attendance", href: "/staff/attendance" },
  { title: "Payroll", href: "/staff/payroll" },
  { title: "Assign Role", href: "/staff/roles" },
];

const accountsMenu = [
  { title: "Expenses", href: "/accounts/expenses" },
  { title: "Income", href: "/accounts/income" },
  { title: "Bank Payments", href: "/accounts/bank-payments" },
  { title: "Fund Transfer", href: "/accounts/fund-transfer" },
  { title: "Chart of Accounts", href: "/accounts/chart" },
];

const cmsMenu = [
  { title: "Manage Theme", href: "/cms/theme" },
  { title: "Home Slider", href: "/cms/home-slider" },
  { title: "News", href: "/cms/news" },
  { title: "Pages", href: "/cms/pages" },
  { title: "Photo Gallery", href: "/cms/gallery" },
  { title: "Video Gallery", href: "/cms/videos" },
];

// ---- COMPONENT ----
export function NavigationMenuDemo() {
  const isMobile = useIsMobile();

  return (
    <div className="w-full bg-blue-900 border-b shadow-sm px-4 py-3 flex items-center justify-between">
      
      {/* ---------- LEFT SIDE LOGO ----------- */}
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/logo.png"
          width={40}
          height={40}
          alt="Logo"
          className="rounded-md"
        />
        <span className="font-semibold text-lg  text-green-500 hidden sm:block">
          Anipixart
        </span>
      </Link>

      {/* ---------- CENTER NAVIGATION MENU ----------- */}
      <NavigationMenu viewport={isMobile}>
        <NavigationMenuList className="flex-wrap">

          <NavItem trigger="Dashboard" items={dashboardMenu} />
          <NavItem trigger="Academic" items={academicMenu} />
          <NavItem trigger="Fees" items={feesMenu} />
          <NavItem trigger="Course Setup" items={courseMenu} />
          <NavItem trigger="Examination" items={examMenu} />
          <NavItem trigger="Staff Management" items={staffMenu} />
          <NavItem trigger="Accounts" items={accountsMenu} />
          <NavItem trigger="CMS" items={cmsMenu} />

          <NavigationMenuItem>
           
          </NavigationMenuItem>

        </NavigationMenuList>
      </NavigationMenu>

     
    </div>
  );
}

// ---- Reusable Component ----
function NavItem({ trigger, items }: { trigger: string; items: any[] }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger>{trigger}</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-[250px] gap-2 p-3">
          {items.map((item) => (
            <li key={item.title}>
              <NavigationMenuLink asChild>
                <Link href={item.href} className="block px-2 py-1 hover:bg-muted rounded">
                  {item.title}
                </Link>
              </NavigationMenuLink>
            </li>
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
