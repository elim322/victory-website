// Every .html URL on the previous site, mapped to its new page.
// scripts/build-redirects.mjs writes vercel.json and public/_redirects from this list.
const vcm = '/malls/';

export const redirects = [
  ['/index.html', '/'],
  ['/aboutus.html', '/about/'],
  ['/contactus.html', '/contact/'],
  ['/contactusls.html', '/leasing/inquiry/'],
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
  ['/victoryuptownmarkettarlac.html', '/malls/tarlac/'],

  // Victory Central Mall (Caloocan) is closed: all of its pages go to the malls list.
  ['/victorycentralmallcaloocan.html', vcm],
  ['/vcmfeatures.html', vcm],
  ['/contactusvcmrf.html', vcm],
  ['/leasingvcm.html', vcm],
  ['/gettingtherevcm.html', vcm],
  ['/whatsnewvcm.html', vcm],
  ['/eventsvcm.html', vcm],
  ['/eventsvcm1.html', vcm],
  ['/events2.html', vcm],
  ['/storedirectoryvcm.html', vcm],
  ...[...'ABCDEFGHIJKLMNPRSTUVWXYZ'].map((l) => [`/storedirectoryvcm${l}.html`, vcm]),
  ['/images/storedirectoryvcmH.html', vcm],

  // Demo page that shipped with a vendored jQuery UI copy.
  ['/jss/jquery-ui-1.11.0.custom/index.html', '/'],

  // Linked from old pages but already missing on the old site.
  ['/gettingthere.html', '/getting-there/'],
  ['/promotions.html', '/whats-new/'],
  ['/shopdirectory.html', '/directory/'],
];
