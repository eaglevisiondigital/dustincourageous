# TLC 4 scroll matrix

Exact PR #2 head `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. Chromium waited for the route to stabilize, reset the scroll to zero, walked the surface in viewport-sized increments and checked that the final offset equaled the limit. Each document width equaled its viewport. The fixture used no hosted household or protected publication. Browser and console error counts were zero.

| Surface | 1440 | 320 | 390 | 430 | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| family overview | 2860 | 6295 | 5751 | 5447 | PASS |
| family progress grid | 2860 | 6295 | 5751 | 5447 | PASS |
| child detail progress | 2860 | 6295 | 5751 | 5447 | PASS |
| child detail rewards | 2860 | 6295 | 5751 | 5447 | PASS |
| child detail notifications | 2860 | 6295 | 5751 | 5447 | PASS |
| child detail reading | 2860 | 6295 | 5751 | 5447 | PASS |
| membership access | 2737 | 4946 | 4300 | 4108 | PASS |
| membership privacy | 2737 | 4946 | 4300 | 4108 | PASS |
| membership referral support | 2737 | 4946 | 4300 | 4108 | PASS |
| membership settings | 2737 | 4946 | 4300 | 4108 | PASS |
| membership order history | 2737 | 4946 | 4300 | 4108 | PASS |
| membership plan | 2737 | 4946 | 4300 | 4108 | PASS |
| settings notifications | 2322 | 4345 | 3844 | 3692 | PASS |
| settings household | 2561 | 4704 | 4195 | 4029 | PASS |
| settings pin | 1995 | 3696 | 3275 | 3135 | PASS |
| family activities | 867 | 2171 | 1724 | 1655 | PASS |
| family faith | 867 | 2171 | 1724 | 1655 | PASS |
| family groups | 4 | 185 | 107 | 107 | PASS |
| family events | 4 | 88 | 37 | 37 | PASS |
| family store | 86 | 872 | 780 | 805 | PASS |
| family store catalog | 86 | 872 | 780 | 805 | PASS |
| family store cart | 349 | 1603 | 1411 | 1436 | PASS |
| kid home | 819 | 2384 | 2270 | 2147 | PASS |
| kid personal comet | 819 | 2424 | 2270 | 2147 | PASS |
| kid personal nova | 819 | 2384 | 2270 | 2147 | PASS |
| kid bible | 58 | 963 | 812 | 732 | PASS |
| bible memory | 0 | 673 | 526 | 526 | PASS |
| bible devotionals | 0 | 340 | 335 | 335 | PASS |
| bible who i am | 0 | 340 | 335 | 335 | PASS |
| bible prayer | 0 | 340 | 335 | 335 | PASS |
| kid books | 807 | 2810 | 2518 | 2319 | PASS |
| kid trophies | 773 | 2005 | 1868 | 1739 | PASS |
| kid activities | 1226 | 3823 | 3521 | 3517 | PASS |
| game scramble | 1226 | 3823 | 3521 | 3517 | PASS |
| game puzzle | 1532 | 3534 | 3455 | 3452 | PASS |
| game puzzle 40 | 1560 | 3790 | 3656 | 3633 | PASS |
| activity missions | 1340 | 4399 | 3902 | 3842 | PASS |
| activity missions shield | 1340 | 4399 | 3902 | 3842 | PASS |
| activity coloring | 1370 | 4470 | 3805 | 3815 | PASS |
| activity coloring shield | 1370 | 4470 | 3805 | 3815 | PASS |
| activity coloring studio | 2544 | 5719 | 4894 | 4903 | PASS |
| club return status | 547 | 1921 | 1681 | 1706 | PASS |

```text
phone-320 42 measured; zero document overflow, uncaught browser errors or console errors
desktop 42 measured; zero document overflow, uncaught browser errors or console errors
phone-430 42 measured; zero document overflow, uncaught browser errors or console errors
phone-390 42 measured; zero document overflow, uncaught browser errors or console errors
```

Separate reader modal test used the publicly available cover as both placeholder pages. It advanced and saved both positions, reached the modal bottom and closed at all four widths. The picture book page files were unneeded. [Reader output](reader.log)

[Full matrix output](browser.log)
