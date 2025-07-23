module.exports = {
  top_menu_data: [
    {
      title: "Company",
      submenu: [
        { title: "About Us", link: "/aboutus.html" },
        { title: "Organization Chart", link: "/organization-chart.html" },
      ],
    },
    { title: "Contact", link: "/contactus.html" },
  ],
  second_menu_data: [
    {
      title: "Business Sectors",
      link: "/business-sectors.html",
      data: [
        {
          title: "Pumps & Systems",
          link: "/pumps",
          subData: [
            {
              title: "Grundfos",
              link: "/grundfos",
              subMenu: [
                {
                  title: "Water Intake/Supply/Transfer",
                  link: "/",
                  subMenuChild: [
                    { title: "Ground Water Intake", link: "/" },
                    { title: "Ground Water Intake", link: "/" },
                    { title: "Ground Water Intake", link: "/" },
                  ],
                },
                { title: "Water Treatment", link: "/" },
                { title: "Wastewater Treatment & Reuse", link: "/" },
                { title: "Industrial Heating", link: "/" },
                { title: "Industrial Cooling", link: "/" },
                { title: "Marchining", link: "/" },
                { title: "Cleaning Process", link: "/" },
                { title: "Process Fluid Transfer", link: "/" },
              ],
            },
            { title: "Netzsch", link: "/netzsch" },
            { title: "Sera", link: "/sera" },
            { title: "Yamada", link: "/yamada" },
            { title: "Fristam", link: "/fristam" },
          ],
        },
        {
          title: "ACMV System Products",
          link: "/acmv",
          subData: [
            { title: "Wolter", link: "/wolter.html" },
            { title: "Enrovent", link: "/enrovent.html" },
            { title: "Munter", link: "/munter.html" },
          ],
        },
        {
          title: "Bulk Powder Handling",
          link: "/bulk",
          subData: [
            { title: "WAMGrop", link: "/wamgroup.html" },
            { title: "Airlock", link: "/airlock.html" },
          ],
        },
        {
          title: "Wastewater & Separation",
          link: "/wastewater",
          subData: [{ title: "Saveco", link: "/saveco.html" }],
        },
      ],
    },
    {
      title: "Industries",
      link: "/industries.html",
      data: [
        {
          title: "Brewery & Beverages",
          link: "/",
          subData: [
            { title: "Pumps & Systems", link: "/pumpsandsystems.html" },
            { title: "ACMV System Products", link: "/acmv.html" },
            { title: "Bulk Powder Handling", link: "/bulkpowderhandling.html" },
            { title: "Wastewater & Separatioin", link: "/" },
          ],
        },
        { title: "Food Processing", link: "/brochures.html", data: [] },
        { title: "Feed Mill", link: "/", data: [] },
        { title: "Pharmaceutical", link: "/", data: [] },
        { title: "Building Material", link: "/", data: [] },
        { title: "Pulp & Paper", link: "/", data: [] },
        { title: "Chemical", link: "/", data: [] },
        { title: "ACMV System", link: "/", data: [] },
        { title: "Mining", link: "/", data: [] },
        { title: "Water & Wastewater", link: "/", data: [] },
        { title: "Power & Renewable Energy", link: "/", data: [] },
        { title: "Terminal,Oil and Gas", link: "/", data: [] },
      ],
    },
    {
      title: "Brochres",
      link: "/brochuremedia.html",
      data: [
        {
          title: "Sanpya Brochres",
          link: "/sanpyabrochures.html",
          subData: [
            { title: "SanPya Pumps & Systems", link: "/pumpsandsystems.html" },
            { title: "SanPya ACMV System Products", link: "/acmv.html" },
            {
              title: "SanPya Bulk Powder Handling",
              link: "/bulkpowderhandling.html",
            },
            { title: "SanPya Wastewater & Separatioin", link: "/" },
          ],
        },
        {
          title: "Product Brochres",
          link: "/",
          subData: [
            { title: "SanPya Pumps & Systems", link: "/pumpsandsystems.html" },
            { title: "SanPya ACMV System Products", link: "/acmv.html" },
            {
              title: "SanPya Bulk Powder Handling",
              link: "/bulkpowderhandling.html",
            },
            { title: "SanPya Wastewater & Separatioin", link: "/" },
          ],
        },
        {
          title: "Industry Brochres",
          link: "/",
          subData: [
            { title: "SanPya Pumps & Systems", link: "/pumpsandsystems.html" },
            { title: "SanPya ACMV System Products", link: "/acmv.html" },
            {
              title: "SanPya Bulk Powder Handling",
              link: "/bulkpowderhandling.html",
            },
            { title: "SanPya Wastewater & Separatioin", link: "/" },
          ],
        },
      ],
    },
    { title: "News & Events", link: "/newsevent.html", data: [] },
    { title: "About Us", link: "/aboutus.html", data: [] },
  ],
};
