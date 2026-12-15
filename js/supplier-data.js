/* Sample supplier records shared by the Edit and Remove pages (looked up by ?supplier=SUP-001).
   Names, cities, emails, contacts and numbers come from the Suppliers table; supplier codes,
   supply types, provinces, zip codes and street addresses are placeholders.
   Replace this file with a backend lookup. */
const SUPPLIERS = [
  { code: "SUP-001", name: "PattyPro Meats",   type: "Meat",       status: "Active",   contact: "Iñigo Borromeo",     email: "inventory@pattypro.com",    phone: "0949 586 7652", address: "123 Industrial Road", city: "Makati City",   province: "Metro Manila", zip: "1200", notes: "" },
  { code: "SUP-002", name: "Golden Bun Co.",   type: "Bread",      status: "Active",   contact: "Luisita Valladares", email: "procurement@goldenbun.com", phone: "0936 201 0562", address: "123 Industrial Road", city: "Pasig City",    province: "Metro Manila", zip: "1600", notes: "" },
  { code: "SUP-003", name: "Freshleaf Foods",  type: "Vegetables", status: "Active",   contact: "Philomena Cruz",     email: "resources@freshleaf.com",   phone: "0945 136 4953", address: "123 Industrial Road", city: "Taguig City",   province: "Metro Manila", zip: "1630", notes: "" },
  { code: "SUP-004", name: "Melt Dairy Co.",   type: "Dairy",      status: "Inactive", contact: "Reese Madrid",       email: "procure@meltdairy.com",     phone: "0945 240 9367", address: "123 Industrial Road", city: "Quezon City",   province: "Metro Manila", zip: "1100", notes: "" },
  { code: "SUP-005", name: "Zesty Sauce Co.",  type: "Condiments", status: "Active",   contact: "Solene Clemente",    email: "inventory@zestysauce.com",  phone: "0961 949 6560", address: "123 Industrial Road", city: "Angeles City",  province: "Pampanga",     zip: "2009", notes: "" },
  { code: "SUP-006", name: "PattyPro Meat 2",  type: "Meat",       status: "Active",   contact: "Archie Angeles",     email: "storage@pattypro2.com",     phone: "0927 253 2570", address: "123 Industrial Road", city: "Calamba City",  province: "Laguna",       zip: "4027", notes: "" },
  { code: "SUP-007", name: "VeggieTales Inc.", type: "Vegetables", status: "On Hold",  contact: "Juan Dela Cruz",     email: "inventory@veggietale.com",  phone: "0949 744 7135", address: "123 Industrial Road", city: "Batangas City", province: "Batangas",     zip: "4200", notes: "" },
];