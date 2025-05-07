export const SidebarData = [
  {
    tittle: "MAIN",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "Dashboard",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [
          {
            menuValue: "Admin Dashboard",
            route: "/admin-dashboard",
          },
          {
            menuValue: "Manager Dashboard",
            route: "/manager-dashboard",
          },
          {
            menuValue: "SiteIncharge Dashboard",
            route: "/site-incharge-dashboard",
          },
          {
            menuValue: "HR Dashboard",
            route: "/hr-dashboard",
          },
          {
            menuValue: "Inventory Dashboard",
            route: "/inventory-dashboard",
          }, 
          {
            menuValue: "Purches Dashboard",
            route: "/purches-dashboard",
          },
          {
            menuValue: "Account Dashboard",
            route: "/account-dashboard",
          }, 
          {
            menuValue: "Employee Dashboard",
            route: "/employee-dashboard",
          },
        ],
      },
    ],
  },


  // System Admin

  {
    tittle: "System Admin",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "System Admin",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [
          {
            menuValue: "Company Profile",
            route: "/company-profile",
          },
          {
            menuValue: "Branch",
            route: "/branch",
          },
          {
            menuValue: "Department",
            route: "/all-department",
          },
          {
            menuValue: "Designation",
            route: "/designation",
          },
        ],
      },
    ],
  },


  // HRM

  {
    tittle: "HRM",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "HRM",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [
          {
            menuValue: "All Employees",
            route: "/employees",
          },
          {
            menuValue: "Attendance (Employee)",
            route: "/attendance-employee",
          },
          {
            menuValue: "Attendance (Admin)",
            route: "/adminattendance",
          },
          {
            menuValue: "Employee Salary",
            route: "/emp-salary",
          },
          {
            menuValue: "Shift",
            route: "/emp-assignShift",
          },
          {
            menuValue: "Leave",
            route: "/employee-leave",
          },
          {
            menuValue: "Holidays",
            route: "/holiday",
          },
          {
            menuValue: "Loan",
            route: "/loan",
          },
          {
            menuValue: "OverTime",
            route: "/overtime",
          },
          {
            menuValue: "OutDoor Duty",
            route: "/outdoorDuty",
          },
        ],
      },
      {
        menuValue: " Salary Master",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [

          {
            menuValue: "Grade Master",
            route: "/gradeMaster",
          },
          {
            menuValue: "Profrssional Tax Master",
            route: "/profrssional-Tax-master",
          },
          {
            menuValue: "Income Tax Master",
            route: "/income-Tax-master",
          },
          {
            menuValue: "Salary Master",
            route: "/salaryMaster",
          },
        ],
      },
    ],
  },

  // Projects

  {
    tittle: "Project",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "Project",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [

          {
            menuValue: "Project",
            route: "/projects-master",
          },
          {
            menuValue: "Bill Of Quantity",
            route: "/billing-work",
          },
          {
            menuValue: "Bill Of Material",
            route: "/bill-materials-list",
          },
          {
            menuValue: "Machinary",
            route: "/machinery-list",
          },
          {
            menuValue: "Manpower",
            route: "/manpower-table",
          },
        ],
      },
    ],
  },

  // Purches
  {
    tittle: "Purches",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "Purchase",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [

          {
            menuValue: "Purchase Order",
            route: "/purches-master",
          },
          {
            menuValue: "Purchase Receipt (GRN)",
            route: "/grn-Receipt",
          },
          {
            menuValue: "Supplier",
            route: "/supplier-masterList",
          },
        ],
      },
    ],
  },

  //Inventory

  {
    tittle: "Inventory",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "Inventory",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [

          {
            menuValue: "Item Master",
            route: "/item-masterList",
          },
          {
            menuValue: "Inventory",
            route: "/inventory",
          },
          {
            menuValue: "Register Issue",
            route: "/issue-register",
          },
          {
            menuValue: "Stock",
            route: "/avialable-stock-list",
          },
          {
            menuValue: "Return",
            route: "/return-product-list",
          },
        ],
      },
    ],
  },

  //Contractor
  {
    tittle: "Contractor",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "Contractor",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [

          {
            menuValue: "Contractor",
            route: "/contract-masterList",
          },
          {
            menuValue: "Job Order",
            route: "/jobOrder-list",
          },
        ],
      },
    ],
  },

  // Site Manager

  {
    tittle: "Site Manager",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "Site Incharge",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [

          {
            menuValue: "Site Incharge",
            route: "/site-project-list",
          },
          {
            menuValue: "Work Report",
            route: "/work-report",
          },
          {
            menuValue: "Machinary Report",
            route: "/machinary-report",
          },
          {
            menuValue: "Local Purches",
            route: "/local-purches-list",
          },
          {
            menuValue: "Labor Master",
            route: "/labor-table-list",
          },
          {
            menuValue: "Labor Attendence",
            route: "/labor-attendence",
          },
        ],
      },
    ],
  },

  // Accounts

  {
    tittle: "Accounts",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "Accounting",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [

          {
            menuValue: "Payable",
            route: "/payble",
          },
          {
            menuValue: "Salary",
            route: "/salary",
          },
          {
            menuValue: "Expenses",
            route: "/expenses",
          },
        ],
      },
    ],
  },


  // Approval

  {
    tittle: "Approve",
    showAsTab: false,
    separateRoute: false,
    menu: [
      {
        menuValue: "Approval Master",
        hasSubRoute: true,
        showSubRoute: false,
        route: "#",
        icon: "la la-dashcube",
        subMenus: [

          {
            menuValue: "OutDoor Approval",
            route: "/overDoor-approval",
          },
          {
            menuValue: "OverTime Approval",
            route: "/overTime-approval",
          },
          {
            menuValue: "Leave Approval",
            route: "/adminleaves",
          },
          {
            menuValue: "Purchase Order Approval",
            route: "/purches-master",
          },
          {
            menuValue: "Job Order Approval",
            route: "/job-order-master",
          },
          {
            menuValue: "Local Purchase Approval",
            route: "/local-purches-approval",
          },
          {
            menuValue: "Loan Approval",
            route: "/loan-master",
          },
          {
            menuValue: "Holiday Approval",
            route: "/holidays-master",
          },
        ],
      },
    ],
  },


  // {
  //   tittle: "Master",
  //   showAsTab: false,
  //   separateRoute: false,
  //   menu: [
  //     {
  //       menuValue: " Approve Master",
  //       hasSubRoute: true,
  //       showSubRoute: false,
  //       route: "#",
  //       icon: "la la-dashcube",
  //       subMenus: [

  //         {
  //           menuValue: "Leave Master",
  //           route: "/adminleaves",
  //         },
  //         {
  //           menuValue: "Shift Master",
  //           route: "/shift-scheduling",
  //         },
  //         {
  //           menuValue: "OverTime Master",
  //           route: "/overtime",
  //         },
  //         {
  //           menuValue: "Loan Master",
  //           route: "/loan-master",
  //         },
  //         {
  //           menuValue: "Holiday Master",
  //           route: "/holidays-master",
  //         },
  //         {
  //           menuValue: "Project Master",
  //           route: "/projects-master",
  //         },
  //         {
  //           menuValue: "Purchase Order",
  //           route: "/purches-master",
  //         },
          
  //       ],
  //     },


  //   ],
  // },












 



  {
    tittle: "HR",
    showAsTab: false,
    separateRoute: false,
    menu: [

      {
        menuValue: "HR",
        hasSubRoute: true,
        showSubRoute: false,
        icon: "la la-money",
        subMenus: [

          {
            menuValue: "HR",
            route: "/",
          },
          {
            menuValue: "HR",
            route: "/",
          },
        ],
      },

    ],
  },



  // {
  //   tittle: "PERFORMANCE",
  //   showAsTab: false,
  //   separateRoute: false,
  //   menu: [
  //     {
  //       menuValue: "Performance",
  //       hasSubRoute: true,
  //       showSubRoute: false,
  //       icon: "la la-graduation-cap",
  //       subMenus: [
  //         {
  //           menuValue: "Performance Indicator",
  //           route: "/performance-indicator",
  //         },
  //         {
  //           menuValue: "Performance Review",
  //           route: "/performance",
  //         },
  //         {
  //           menuValue: "Performance Appraisal",
  //           route: "/performance-appraisal",
  //         },
  //       ],
  //     },

  //     {
  //       menuValue: "Goals",
  //       hasSubRoute: true,
  //       showSubRoute: false,
  //       icon: "la la-crosshairs",
  //       subMenus: [
  //         {
  //           menuValue: "Goal List",
  //           route: "/goal-tracking",
  //         },
  //         {
  //           menuValue: "Goal Type",
  //           route: "/goal-type",
  //         },
  //       ],
  //     },
  //     {
  //       menuValue: "Training",
  //       hasSubRoute: true,
  //       showSubRoute: false,
  //       icon: "la la-edit",
  //       subMenus: [
  //         {
  //           menuValue: "Training List",
  //           route: "/training",
  //         },
  //         {
  //           menuValue: "Trainers",
  //           route: "/trainers",
  //         },
  //         {
  //           menuValue: "Training Type",
  //           route: "/training-type",
  //         },
  //       ],
  //     },
  //     {
  //       menuValue: "Promotion",
  //       hasSubRoute: false,
  //       showSubRoute: false,
  //       route: "/promotion",
  //       icon: "la la-bullhorn",
  //     },
  //     {
  //       menuValue: "Resignation",
  //       hasSubRoute: false,
  //       showSubRoute: false,
  //       route: "/resignation",
  //       icon: "la la-external-link-square",
  //     },
  //     {
  //       menuValue: "Termination",
  //       hasSubRoute: false,
  //       showSubRoute: false,
  //       route: "/termination",
  //       icon: "la la-times-circle",
  //     },
  //   ],
  // },

  // {
  //   tittle: "ADMINISTRATION",
  //   showAsTab: false,
  //   separateRoute: false,
  //   menu: [
  //     {
  //       menuValue: "Users",
  //       hasSubRoute: false,
  //       showSubRoute: false,
  //       route: "/users",
  //       icon: "la la-user-plus",
  //     },
  //     {
  //       menuValue: "Settings",
  //       hasSubRoute: false,
  //       showSubRoute: false,
  //       route: "/company-settings",
  //       icon: "la la-cog",
  //     },
  //   ],
  // },
  // {
  //   tittle: "PAGES",
  //   showAsTab: false,
  //   separateRoute: false,
  //   menu: [
  //     {
  //       menuValue: "Profile",
  //       hasSubRoute: true,
  //       showSubRoute: false,
  //       icon: "la la-user-tag",
  //       subMenus: [
  //         {
  //           menuValue: "Employee Profile",
  //           route: "/profile",
  //         },
  //         {
  //           menuValue: "Client Profile",
  //           route: "/client-profile",
  //         },
  //       ],
  //     },
  //     // {
  //     //   menuValue: "Authentication",
  //     //   hasSubRoute: true,
  //     //   showSubRoute: false,
  //     //   icon: "la la-key",
  //     //   subMenus: [
  //     //     {
  //     //       menuValue: "Login",
  //     //       route: "/"
  //     //     },
  //     //     {
  //     //       menuValue: "Register",
  //     //       route: "/register"
  //     //     },
  //     //     {
  //     //       menuValue: "Forgot Password",
  //     //       route: "/forgot-password"
  //     //     },
  //     //     {
  //     //       menuValue: "OTP",
  //     //       route: "/otp"
  //     //     },
  //     //     {
  //     //       menuValue: "Lock Screen",
  //     //       route: "/lock-screen"
  //     //     }
  //     //   ]
  //     // },
  //     // {
  //     //   menuValue: "Error Pages",
  //     //   hasSubRoute: true,
  //     //   showSubRoute: false,
  //     //   icon: "la la-exclamation-triangle",
  //     //   subMenus: [
  //     //     {
  //     //       menuValue: "404 Error",
  //     //       route: "/error-404"
  //     //     },
  //     //     {
  //     //       menuValue: "500 Error",
  //     //       route: "/error-500"
  //     //     }
  //     //   ]
  //     // },
  //     {
  //       menuValue: "Subscriptions",
  //       hasSubRoute: true,
  //       showSubRoute: false,
  //       icon: "la la-history",
  //       subMenus: [
  //         {
  //           menuValue: "Subscriptions (Admin)",
  //           route: "/subscriptions"
  //         },
  //         {
  //           menuValue: "Subscriptions (Company)",
  //           route: "/subscriptions-company"
  //         },
  //         {
  //           menuValue: "Subscribed Companies",
  //           route: "/subscribed-companies"
  //         }
  //       ]
  //     },
  //     {
  //       menuValue: "Pages",
  //       hasSubRoute: true,
  //       showSubRoute: false,
  //       icon: "la la-columns",
  //       subMenus: [
  //         {
  //           menuValue: "Search",
  //           route: "/search",
  //         },
  //         {
  //           menuValue: "FAQ",
  //           route: "/faq",
  //         },
  //         {
  //           menuValue: "Terms",
  //           route: "/terms",
  //         },
  //         {
  //           menuValue: "Privacy Policy",
  //           route: "/privacy-policy",
  //         },
  //         {
  //           menuValue: "Blank Page",
  //           route: "/blank-page",
  //         },
  //         {
  //           menuValue: "Coming Soon",
  //           route: "/coming-soon",
  //         },
  //         {
  //           menuValue: "Under Maintenance",
  //           route: "/under-maintenance",
  //         },
  //       ],
  //     },
  //   ],
  // },


];
