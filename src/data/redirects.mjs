// Every .html URL on the previous site, mapped to its new page.
// scripts/build-redirects.mjs writes vercel.json and public/_redirects from this list.
const closed = '/malls/';

export const redirects = [
  ['/index.html', '/'],
  ['/aboutus.html', '/about/'],
  ['/contactus.html', '/contact/'],
  ['/contactusls.html', '/leasing/'],
  ['/contactusrf.html', '/leasing/#spaces'],
  ['/contactusvpmrf.html', '/leasing/#spaces'],
  ['/contactusvpsrf.html', '/leasing/#spaces'],
  ['/eventss.html', '/whats-new/'],
  ['/events1.html', '/whats-new/#past-events'],
  ['/gallery.html', '/csr/#habagat'],
  ['/gallery2.html', '/csr/#yolanda'],
  ['/gallery3.html', '/csr/#child-haus'],
  ['/support.html', '/csr/'],
  ['/gettingtherevps.html', '/getting-there/#antipolo'],
  ['/gettingtherevpm.html', '/getting-there/#pasay'],
  ['/gettingtherevtc.html', '/getting-there/#bulacan'],
  ['/gettingtherevtcl.html', '/getting-there/#lemery'],
  ['/leasingvps.html', '/leasing/'],
  ['/leasingvpm.html', '/leasing/'],
  ['/leasingvtc.html', '/leasing/'],
  ['/leasingvtcl.html', '/leasing/'],
  ['/whatsnewvps.html', '/whats-new/'],
  ['/whatsnewvpm.html', '/whats-new/'],
  ['/whatsnewvtc.html', '/whats-new/'],
  ['/whatsnewvtcl.html', '/whats-new/'],
  ['/victorypark&shopantipolo.html', '/malls/antipolo/'],
  ['/vmpas.html', '/malls/pasay/'],
  ['/victorytowncenterbulacan.html', '/malls/bulacan/'],
  ['/victorytowncenterlemery.html', '/malls/lemery/'],
  ['/victorymall&markettanauan.html', '/malls/tanauan/'],
  ['/victorylacsonunderpass.html', '/malls/quiapo/'],
  ['/victoryfoodmarket.html', '/malls/baclaran/'],

  // Closed malls go to the malls list: Victory Uptown Market (Tarlac), then Victory Central Mall (Caloocan).
  ['/victoryuptownmarkettarlac.html', closed],
  ['/victorycentralmallcaloocan.html', closed],
  ['/vcmfeatures.html', closed],
  ['/contactusvcmrf.html', closed],
  ['/leasingvcm.html', closed],
  ['/gettingtherevcm.html', closed],
  ['/whatsnewvcm.html', closed],
  ['/eventsvcm.html', closed],
  ['/eventsvcm1.html', closed],
  ['/events2.html', closed],
  ['/storedirectoryvcm.html', closed],
  ...[...'ABCDEFGHIJKLMNPRSTUVWXYZ'].map((l) => [`/storedirectoryvcm${l}.html`, closed]),
  ['/images/storedirectoryvcmH.html', closed],

  // Demo page that shipped with a vendored jQuery UI copy.
  ['/jss/jquery-ui-1.11.0.custom/index.html', '/'],

  // Linked from old pages but already missing on the old site.
  ['/gettingthere.html', '/getting-there/'],
  ['/promotions.html', '/whats-new/'],
  ['/shopdirectory.html', '/directory/'],
];
