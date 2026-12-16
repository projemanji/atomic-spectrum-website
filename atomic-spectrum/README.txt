دانشنامه طیف اتمی — نسخه به‌روزشده

تغییرات این نسخه:
- تصویر ارسالی کاربر به‌عنوان پس‌زمینه اختصاصی theory.html اضافه شد.
- بخش بزرگ «مسیرهای شناخت دنیای اتم» از صفحه اصلی حذف شد.
- فهرست ۱۴ موضوع به‌شکل لینک‌های متنی ظریف در انتهای محتوای صفحه اصلی قرار گرفت.
- فهرست موضوعات theory.html حفظ شد و درست پیش از اعتبار نویسنده و استاد راهنما قرار دارد.
- رنگ لینک‌های فهرست‌ها یکدست و هماهنگ با تم بنفش انتخاب شد.
- فونت Vazirmatn از Google Fonts بارگذاری می‌شود؛ در صورت نبود اینترنت، فونت‌های جایگزین سیستم استفاده می‌شوند.
- فایل موسیقی ارسالی با نام assets/site-background-music.mp3 به‌صورت موسیقی پس‌زمینه در همه صفحات قرار گرفت. پخش خودکار ممکن است به‌دلیل محدودیت مرورگر مسدود شود؛ کنترل کوچک «پخش موسیقی» برای شروع دستی در نظر گرفته شده است.
- ویدئوی پس‌زمینه صفحه اصلی و سایر فایل‌های رسانه‌ای موجود حفظ شدند.
- فایل صوتی قبلی assets/background-music.mp3 نیز حفظ شده است.

اجرا:
ZIP را استخراج و index.html را باز کنید. برای عملکرد بهتر ویدئو و رسانه‌ها، اجرای پوشه با وب‌سرور محلی توصیه می‌شود.


Revision 2026-12-16:
- Theory hero background replaced with the newly supplied abstract purple/blue image.
- Homepage spectroscopy feature now uses the newly supplied laser experiment image.
- Homepage topic index compacted and kept at the bottom of the main content.
- Shared background music remembers playback state and timestamp across page navigation; browser autoplay restrictions may require one initial user click.

EVAN portal update:
- New root index.html is the EVAN entry page, inspired by the supplied 4-second iridescent-orb video.
- The existing Atomic Spectrum Encyclopedia is preserved under atomic-spectrum/ with its original relative asset paths.
- A separate, intentionally empty Physics Encyclopedia landing page is available at physics/index.html.
- The EVAN host loads the encyclopedia inside an iframe and owns the background audio player, so the same audio element remains alive while navigating between encyclopedia pages.
- The simulator at atomic-spectrum/lab.html now provides an interactive 3D-style conceptual model for each of the 14 topic areas, with topic navigation, drag/slider rotation, scale parameter and display modes.
- Simulator geometry is an educational visual representation, not a physically exact quantum-mechanical orbital solver. The models and controls run locally without a 3D library or external runtime dependency.


Revision 2026-12-16 (v3 — real 3D):
- lab.html rewritten with real WebGL (three.js r147, bundled locally in vendor/; works offline). Spheres are true spheres, with lighting, orbit/zoom/pan.
- Atom models for ANY element Z=1..118: Dalton (solid sphere), Thomson (plum pudding), Rutherford, Bohr (shells from real ground-state configuration), Quantum (probability cloud from hydrogen-like radial functions with Slater effective Z).
- Orbitals: Monte-Carlo samples of |psi|^2 for 1s,2s,2p,3s,3p,3d (real harmonics; blue/orange = phase sign).
- Bohr transitions, hydrogen series (Rydberg formula, air-corrected), photon/EM wave (E=hf=hc/lambda), mass spectrometer (r = sqrt(2mV/q)/B, real isotope masses), blackbody (Planck, Wien, Rayleigh-Jeans).
- periodic-table.html: all 118 elements (data: mendeleev package), click for info + 3D Bohr atom + emission-line spectrum.
- spectrometer.html: type an element name -> 3D spectrometer (source, slit, 600 lines/mm grating, CCD) with real diffraction angles.
- DATA NOTE: emission lines exist for ~40 elements (data/elements.js, EVAN_LINES). Hydrogen is computed exactly. Other values are typed from standard tables and should be spot-checked against NIST ASD before publication; elements without data show a notice.
