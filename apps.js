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
        status: 'live',
        children: [
            {
                name: 'مشغل القرآن',
                detail: 'الورد والتسميع والبحث بالسورة',
                icon: 'quran',
                href: 'https://ustadha-aisha-adly.github.io/hizb-player/',
                status: 'live',
            },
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
        name: 'الدروس الدينية',
        detail: 'أمسيات تربوية وحلقة جابر',
        icon: 'book',
        status: 'live',
        children: [
            {
                name: 'الأمسيات التربوية',
                detail: '٧٩ درس + حلقة جابر · تنزيل وأوفلاين',
                icon: 'book',
                href: 'https://ustadha-aisha-adly.github.io/app-hub/durus/',
                status: 'live',
            },
        ],
    },
    {
        name: 'العربية',
        detail: 'الآجرومية',
        icon: 'pen',
        status: 'live',
        children: [
            {
                name: 'الآجرومية',
                detail: 'شرح الشيخ عثمان الخميس',
                icon: 'pen',
                href: 'https://sharh-ajurrumiyya-app.surge.sh',
                status: 'live',
                note: 'دي النسخة اللي بتتثبت على الشاشة. لو الأيقونة القديمة مش بتفتح، امسحيها وثبتي دي.',
            },
        ],
    },
    {
        name: 'التجويد',
        detail: 'الجزرية وتحفة الأطفال',
        icon: 'book',
        children: [],
    },
    {
        name: 'عمره فيما أفناه',
        detail: 'يومك وساعاته',
        icon: 'clock',
        href: 'https://ustadha-aisha-adly.github.io/hizb-player/ayf-7k2q/',
        status: 'live',
    },
    {
        name: 'حاجات مهمة',
        detail: 'أرقام وأوراق وروشتات وعلاجات',
        icon: 'grid',
        href: 'https://ustadha-aisha-adly.github.io/app-hub/hagat/',
        status: 'live',
    },
    {
        name: 'المنصة',
        detail: 'الدروس والتقارير',
        icon: 'layers',
        href: 'https://files.instinct.com/dnijvhriglsq',
        status: 'live',
    },
];
