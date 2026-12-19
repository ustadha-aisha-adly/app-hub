/* ============================================================
   قايمة تطبيقات App Hub — الملف الوحيد اللي بيتعدل.
   لإضافة تطبيق أو مجموعة: ضيفي عنصر واحد هنا.

   name     : الاسم اللي هيظهر على التايل
   detail   : سطر صغير تحت الاسم
   icon     : quran | clock | layers | pen | book | star | grid
   href     : لينك التطبيق (لو بيفتح على طول)
   status   : "live" (افتراضي) أو "soon" — «قريب» ما بيفتحش
   note     : ملاحظة تظهر تحت الشبكة
   children : تطبيقات فرعية جوه تايل واحد. التايل بيفتح شاشة تانية فيها الفرعيات.
              مجموعة فاضية (children: []) بتفتح وتقول «لسه ما فيهوش حاجة هنا».

   لنقل تطبيق من مجموعة لمجموعة تانية: انقلي العنصر بتاعه بس.
   ============================================================ */
window.APPS = [
    {
        name: 'قرآني',
        detail: 'مشغل القرآن وكنز أهل القرآن',
        icon: 'quran',
        href: 'https://ustadha-aisha-adly.github.io/hizb-player/',
        status: 'live',
        children: [
            {
                name: 'كنز أهل القرآن',
                detail: '٣ سور بدون نت',
                icon: 'star',
                href: 'https://ustadha-aisha-adly.github.io/app-hub/kanz/',
                status: 'live',
            },
        ],
    },
    {
        name: 'اورادي من الكتاب والسنة',
        detail: 'جدول الراسخات ومقرر السماع — صوت وصفحات بدون نت',
        icon: 'quran',
        href: 'https://ustadha-aisha-adly.github.io/app-hub/awradi-kitab-wasunnah/',
        status: 'live',
    },
    {
        name: 'تحصين',
        detail: 'البقرة والأذكار — بدون نت',
        icon: 'star',
        href: 'https://ustadha-aisha-adly.github.io/app-hub/app-hub/tahsin/',
        status: 'live',
    },
    {
        name: 'دماغي',
        detail: 'معلومة وتمرين ومؤقت — دماغ الـADHD',
        icon: 'brain',
        href: 'https://domaghi-app.surge.sh',
        status: 'live',
    },
    {
        name: 'دروسي',
        detail: 'دروس صوتية ومقاطع مختارة',
        icon: 'book',
        href: 'https://duroos-religious.surge.sh',
        status: 'live',
    },
    {
        name: 'العربية',
        detail: 'الآجرومية',
        icon: 'pen',
        href: 'https://sharh-ajurrumiyya-app.surge.sh',
        status: 'live',
        note: 'دي النسخة اللي بتتثبت على الشاشة. لو الأيقونة القديمة مش بتفتح، امسحيها وثبتي دي.',
    },
    {
        name: 'EnglishMap',
        detail: 'إنجليزي — خريطة تعلّم ودروس',
        icon: 'grid',
        href: 'https://shariefabdelmonem.github.io/EnglishMap/web/',
        status: 'live',
    },
    {
        name: 'التجويد',
        detail: 'الجزرية وتحفة الأطفال',
        icon: 'book',
        status: 'soon',
    },
    {
        name: 'المنصة',
        detail: 'الدروس والتقارير',
        icon: 'layers',
        href: 'https://files.instinct.com/95wkhufmpw0w-jannat-al-quran',
        status: 'live',
        openInBrowser: true,
    },
];
