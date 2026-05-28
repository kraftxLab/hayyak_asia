# مخطط تدفق المستخدم - منصة الدوحة 2030
# User Flow Diagram - Doha 2030 Platform

---

## 1. مخطط التدفق الرئيسي (Main User Flow)

```mermaid
flowchart TD
    subgraph START [" 🚀 البداية "]
        A[("👤 دخول المستخدم<br/>للموقع")]
    end

    subgraph HOME [" 🏠 الصفحة الرئيسية "]
        B["🏠 الصفحة الرئيسية<br/>DOHA 2030"]
        B1["🔍 شريط البحث"]
        B2["⚡ التنقل السريع"]
        B3["🌐 اختيار اللغة<br/>عربي / English"]
    end

    subgraph MAIN_PAGES [" 📄 الصفحات الرئيسية "]
        C["📅 الفعاليات<br/>Events"]
        D["🏟️ الأماكن<br/>Venues"]
        E["🎫 التذاكر<br/>Tickets"]
        F["🌏 الثقافة<br/>Culture"]
        G["🚇 النقل<br/>Transport"]
        H["🚨 الطوارئ<br/>Emergency"]
    end

    subgraph EVENTS_FLOW [" 📅 تدفق الفعاليات "]
        C1["📋 قائمة الفعاليات"]
        C2["🔎 تصفية حسب:<br/>الرياضة / التاريخ / المكان"]
        C3["📖 تفاصيل الفعالية"]
        C4["🎟️ اختيار التذاكر"]
    end

    subgraph VENUES_FLOW [" 🏟️ تدفق الأماكن "]
        D1["📋 قائمة الملاعب"]
        D2["📖 تفاصيل الملعب"]
        D3["♿ معلومات الوصول"]
        D4["📍 الموقع والاتجاهات"]
    end

    subgraph CULTURE_FLOW [" 🌏 تدفق الثقافة "]
        F1["🗺️ خريطة الدول"]
        F2["🇯🇵 اختيار دولة"]
        F3["📖 معلومات الدولة:<br/>التقاليد / المأكولات / الرياضيين"]
    end

    subgraph CART_FLOW [" 🛒 تدفق السلة "]
        CART["🛒 سلة التسوق"]
        CART1["📝 مراجعة الطلب"]
        CART2["💳 الدفع"]
        CART3["✅ تأكيد الحجز"]
    end

    subgraph END_POINTS [" 🏁 نقاط النهاية "]
        END1[("✅ إتمام الحجز<br/>تذكرة جاهزة")]
        END2[("📱 QR Code<br/>للدخول")]
        END3[("🚪 خروج")]
    end

    %% Main Flow
    A --> B
    B --> B1
    B --> B2
    B --> B3

    B2 --> C
    B2 --> D
    B2 --> E
    B2 --> F
    B2 --> G
    B2 --> H

    B1 -->|"بحث"| C
    B1 -->|"بحث"| D

    %% Events Flow
    C --> C1
    C1 --> C2
    C2 --> C3
    C3 --> C4
    C4 --> CART

    %% Venues Flow
    D --> D1
    D1 --> D2
    D2 --> D3
    D2 --> D4
    D2 -->|"عرض الفعاليات"| C1

    %% Culture Flow
    F --> F1
    F1 --> F2
    F2 --> F3

    %% Tickets Direct
    E --> CART

    %% Cart Flow
    CART --> CART1
    CART1 --> CART2
    CART2 --> CART3
    CART3 --> END1
    END1 --> END2

    %% Exit Points
    B --> END3
    F3 --> B
    D4 --> B
    G --> B
    H --> B

    %% Styling
    style A fill:#8D1B3D,color:#fff
    style B fill:#F9F6F1,color:#333
    style END1 fill:#10B981,color:#fff
    style END2 fill:#D4AF37,color:#333
    style END3 fill:#6B7280,color:#fff
    style CART fill:#8D1B3D,color:#fff
    style H fill:#DC2626,color:#fff
```

---

## 2. مخطط عملية حجز التذاكر (Ticket Booking Flow)

```mermaid
flowchart LR
    subgraph STEP1 [" 1️⃣ الخطوة الأولى "]
        A["📅 اختيار<br/>الفعالية"]
    end

    subgraph STEP2 [" 2️⃣ الخطوة الثانية "]
        B["📖 عرض<br/>التفاصيل"]
    end

    subgraph STEP3 [" 3️⃣ الخطوة الثالثة "]
        C["💺 اختيار<br/>المقاعد"]
    end

    subgraph STEP4 [" 4️⃣ الخطوة الرابعة "]
        D["🛒 إضافة<br/>للسلة"]
    end

    subgraph STEP5 [" 5️⃣ الخطوة الخامسة "]
        E["📝 مراجعة<br/>الطلب"]
    end

    subgraph STEP6 [" 6️⃣ الخطوة السادسة "]
        F["💳 الدفع"]
    end

    subgraph STEP7 [" 7️⃣ الخطوة الأخيرة "]
        G["✅ التأكيد<br/>+ QR Code"]
    end

    A --> B --> C --> D --> E --> F --> G

    style A fill:#8B9A46,color:#fff
    style B fill:#C9A86C,color:#333
    style C fill:#8D1B3D,color:#fff
    style D fill:#C75B4A,color:#fff
    style E fill:#D4AF37,color:#333
    style F fill:#6B1530,color:#fff
    style G fill:#10B981,color:#fff
```

---

## 3. مخطط بنية الصفحات (Page Structure)

```mermaid
flowchart TB
    subgraph HEADER [" 📌 الرأس (Header) "]
        H1["🏷️ الشعار"]
        H2["📑 قائمة التنقل"]
        H3["🌐 اللغة"]
    end

    subgraph PAGES [" 📄 الصفحات "]
        direction LR
        P1["🏠<br/>الرئيسية"]
        P2["📅<br/>الفعاليات"]
        P3["🏟️<br/>الأماكن"]
        P4["🎫<br/>التذاكر"]
        P5["🌏<br/>الثقافة"]
        P6["🚇<br/>النقل"]
        P7["🚨<br/>الطوارئ"]
    end

    subgraph DYNAMIC [" 🔄 صفحات ديناميكية "]
        D1["📖 تفاصيل الفعالية<br/>/events/[id]"]
        D2["📖 تفاصيل الملعب<br/>/venues/[id]"]
        D3["📖 تفاصيل الدولة<br/>/culture/[id]"]
    end

    subgraph CART [" 🛒 السلة "]
        C1["🛒 سلة التسوق<br/>/cart"]
    end

    subgraph FOOTER [" 📌 التذييل (Footer) "]
        F1["🔗 روابط سريعة"]
        F2["📞 الدعم"]
        F3["⚖️ قانوني"]
    end

    HEADER --> PAGES
    P2 --> D1
    P3 --> D2
    P5 --> D3
    D1 --> C1
    PAGES --> FOOTER

    style P1 fill:#F9F6F1,color:#333
    style P7 fill:#DC2626,color:#fff
    style C1 fill:#8D1B3D,color:#fff
```

---

## 4. مخطط تدفق اللغات (Language Flow)

```mermaid
flowchart LR
    subgraph USER [" 👤 المستخدم "]
        A["🌐 اختيار اللغة"]
    end

    subgraph ARABIC [" 🇶🇦 العربية "]
        AR["العربية<br/>/ar"]
        AR1["اتجاه RTL ➡️"]
        AR2["ترجمة كاملة"]
    end

    subgraph ENGLISH [" 🇬🇧 الإنجليزية "]
        EN["English<br/>/en"]
        EN1["اتجاه LTR ⬅️"]
        EN2["Full Translation"]
    end

    A -->|"عربي"| AR
    A -->|"English"| EN
    AR --> AR1
    AR --> AR2
    EN --> EN1
    EN --> EN2

    style AR fill:#8D1B3D,color:#fff
    style EN fill:#D4AF37,color:#333
```

---

## 5. مخطط حالات المستخدم (User States)

```mermaid
stateDiagram-v2
    [*] --> زائر_جديد

    زائر_جديد --> تصفح_الموقع
    تصفح_الموقع --> اختيار_فعالية
    تصفح_الموقع --> استكشاف_ثقافة
    تصفح_الموقع --> معلومات_نقل
    تصفح_الموقع --> طوارئ

    اختيار_فعالية --> اضافة_للسلة
    اضافة_للسلة --> مراجعة_السلة
    مراجعة_السلة --> اتمام_الدفع
    اتمام_الدفع --> حجز_مؤكد

    حجز_مؤكد --> [*]
    استكشاف_ثقافة --> تصفح_الموقع
    معلومات_نقل --> تصفح_الموقع
    طوارئ --> اتصال_طوارئ

    اتصال_طوارئ --> [*]
```

---

## شرح المخططات

### المخطط 1: التدفق الرئيسي
يوضح رحلة المستخدم الكاملة من دخول الموقع حتى إتمام الحجز أو الخروج.

### المخطط 2: عملية الحجز
يوضح الخطوات السبع لحجز تذكرة من الاختيار حتى استلام QR Code.

### المخطط 3: بنية الصفحات
يوضح هيكل الموقع والعلاقة بين الصفحات الثابتة والديناميكية.

### المخطط 4: تدفق اللغات
يوضح كيفية التبديل بين العربية والإنجليزية.

### المخطط 5: حالات المستخدم
يوضح الحالات المختلفة التي يمكن أن يكون فيها المستخدم.

---

## ملاحظات تقنية

- **صيغة المخططات**: Mermaid (يمكن عرضها في GitHub, VS Code, أو أي محرر يدعم Mermaid)
- **لتحويل المخططات لصور**: استخدم [Mermaid Live Editor](https://mermaid.live/)
- **الألوان المستخدمة**:
  - العنابي (Qatar Maroon): `#8D1B3D`
  - الذهبي (Gold): `#D4AF37`
  - الأخضر (Success): `#10B981`
  - الأحمر (Emergency): `#DC2626`
  - الكريمي (Cream): `#F9F6F1`

---

**تاريخ الإنشاء**: فبراير 2026
**المشروع**: منصة الدوحة 2030 للألعاب الآسيوية
