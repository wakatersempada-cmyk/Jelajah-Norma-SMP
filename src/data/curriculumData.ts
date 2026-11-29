import { BadgeDefinition, MissionDefinition } from '../types/mpi';

export const LEARNING_OBJECTIVES = [
  {
    code: 'TP 1',
    title: 'Memahami Pengertian dan Konsep Norma',
    description:
      'Menjelaskan pengertian norma sebagai kaidah atau aturan yang mengatur tingkah laku manusia agar tercipta ketertiban dan keadilan.',
    missionRef: 'Misi 1',
  },
  {
    code: 'TP 2',
    title: 'Mengidentifikasi Jenis-Jenis Norma',
    description:
      'Mengenali empat macam norma dalam masyarakat Indonesia: norma agama, norma kesusilaan, norma kesopanan, dan norma hukum.',
    missionRef: 'Misi 2, 3, 4',
  },
  {
    code: 'TP 3',
    title: 'Membedakan Karakteristik Setiap Norma',
    description:
      'Membandingkan sumber asal, sifat, dan bentuk sanksi dari masing-masing norma secara tepat.',
    missionRef: 'Misi 2, 3, 4',
  },
  {
    code: 'TP 4',
    title: 'Menganalisis Contoh Penerapan Norma',
    description:
      'Mengelompokkan berbagai contoh nyata perilaku remaja SMP berdasarkan jenis norma yang mendasarinya.',
    missionRef: 'Misi 2, 4, 5',
  },
  {
    code: 'TP 5',
    title: 'Menilai Perilaku Sesuai dan Tidak Sesuai Norma',
    description:
      'Mengambil keputusan yang tepat saat menghadapi dilema sehari-hari di sekolah, rumah, dan jalan raya.',
    missionRef: 'Misi 1, 3, 5',
  },
  {
    code: 'TP 6',
    title: 'Menunjukkan Sikap Patuh terhadap Norma',
    description:
      'Membiasakan perilaku taat norma dalam lingkungan keluarga, sekolah, masyarakat, serta kehidupan berbangsa dan bernegara.',
    missionRef: 'Misi 5',
  },
];

export const USAGE_GUIDE_STEPS = [
  {
    step: '01',
    title: 'Jelajahi Peta Pulau 3D',
    detail:
      'Putar sudut pandang dengan menyeret layar (mouse atau sentuhan jari), perbesar dengan scroll/cubit, dan klik pulau misi yang ingin dikunjungi.',
  },
  {
    step: '02',
    title: 'Sentuh Objek 3D di Setiap Misi',
    detail:
      'Di dalam setiap misi, klik objek 3D yang bercahaya untuk menemukan materi penting. Anda juga dapat memilih objek lewat tombol cepat di bawah layar 3D.',
  },
  {
    step: '03',
    title: 'Selesaikan Aktivitas & Tantangan',
    detail:
      'Ikuti aktivitas interaktif (pilah perilaku, simulasi keputusan, mencocokkan ciri norma) lalu jawab kuis dengan membaca penjelasan umpan balik.',
  },
  {
    step: '04',
    title: 'Kumpulkan XP, Bintang, dan Lencana',
    detail:
      'Setiap tantangan menghasilkan poin XP dan hingga 3 bintang per misi. Selesaikan kelima misi untuk membuka Lencana Master dan Rekap Hasil Belajar.',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'badge-misi-1',
    title: 'Penjelajah Pemula',
    description: 'Berhasil memahami dasar pengertian dan fungsi norma di Lembah Gerbang Harmoni.',
    criteria: 'Selesaikan Misi 1: Mengenal Norma',
    accentHex: '#0284C7',
  },
  {
    id: 'badge-misi-2',
    title: 'Penjaga Cahaya Iman',
    description: 'Mampu membedakan perilaku yang sesuai dengan norma agama dan nilai toleransi.',
    criteria: 'Selesaikan Misi 2: Menjelajahi Norma Agama',
    accentHex: '#059669',
  },
  {
    id: 'badge-misi-3',
    title: 'Suara Hati Jujur',
    description: 'Berani memilih tindakan berintegritas sesuai bisikan hati nurani.',
    criteria: 'Selesaikan Misi 3: Meneladani Norma Kesusilaan',
    accentHex: '#D97706',
  },
  {
    id: 'badge-misi-4',
    title: 'Duta Tata Krama & Hukum',
    description: 'Memahami perbedaan sanksi sosial kesopanan dan sanksi tegas norma hukum.',
    criteria: 'Selesaikan Misi 4: Norma Kesopanan & Hukum',
    accentHex: '#4F46E5',
  },
  {
    id: 'badge-misi-5',
    title: 'Warga Harmoni Nusantara',
    description: 'Mampu menerapkan seluruh norma di keluarga, sekolah, masyarakat, dan negara.',
    criteria: 'Selesaikan Misi 5: Mewujudkan Norma',
    accentHex: '#0D9488',
  },
  {
    id: 'badge-master',
    title: 'Master Jelajah Norma',
    description: 'Menyelesaikan seluruh 5 misi petualangan dengan capaian bintang tinggi.',
    criteria: 'Tuntaskan Misi 1–5 (Minimal 12 Bintang)',
    accentHex: '#B45309',
  },
];

export const MISSIONS: MissionDefinition[] = [
  {
    id: 'misi-1',
    order: 1,
    title: 'Misi 1: Mengenal Norma',
    islandName: 'Lembah Gerbang Harmoni',
    subtitle: 'Pengertian, fungsi, dan pentingnya aturan dalam hidup bermasyarakat',
    themeColor: '#0284C7',
    themeBgClass: 'bg-sky-50 border-sky-200',
    themeTextClass: 'text-sky-700',
    mapPosition: [-10.5, 0, 5.5],
    storyIntro:
      'Selamat datang di Lembah Gerbang Harmoni! Nara menemukan gerbang masuk kepulauan dalam keadaan ramai karena warga saling berebut jalan. Bantulah Nara memahami mengapa manusia membutuhkan norma agar hidup bersama tetap tertib dan damai.',
    summaryPoints: [
      {
        label: 'Pengertian Norma',
        value: 'Aturan atau ketentuan yang mengatur tingkah laku manusia dalam masyarakat.',
      },
      {
        label: 'Tujuan Utama',
        value: 'Menciptakan ketertiban, keamanan, kedamaian, dan keadilan bersama.',
      },
      {
        label: 'Mengapa Diperlukan',
        value: 'Mencegah benturan kepentingan antarindividu karena setiap orang punya kebutuhan berbeda.',
      },
    ],
    exploreObjects: [
      {
        id: 'm1-board',
        name: 'Papan Aturan Lembah',
        kind: 'board',
        position: [-2.8, 0, 1.2],
        accentHex: '#0284C7',
        shortHint: 'Klik untuk mempelajari pengertian dasar norma',
        keyTerm: 'Pengertian Norma',
        conceptTitle: 'Apa Itu Norma?',
        conceptBody:
          'Norma berasal dari bahasa Latin yang berarti ukuran atau pedoman. Dalam kehidupan bermasyarakat, norma adalah aturan atau kaidah yang menjadi pedoman tingkah laku manusia agar sesuai dengan harapan bersama.',
        concreteExample:
          'Contoh di sekolah: Aturan hadir tepat waktu, memakai seragam rapi, dan menjaga kebersihan kelas.',
      },
      {
        id: 'm1-scale',
        name: 'Timbangan Keadilan',
        kind: 'scale',
        position: [0, 0, -1.6],
        accentHex: '#D97706',
        shortHint: 'Klik untuk mengetahui tujuan keadilan dalam norma',
        keyTerm: 'Keadilan & Ketertiban',
        conceptTitle: 'Fungsi Norma bagi Masyarakat',
        conceptBody:
          'Manusia adalah makhluk sosial (zoon politikon) yang selalu berinteraksi. Tanpa aturan yang adil, orang yang kuat bisa merugikan yang lemah. Norma menyeimbangkan hak dan kewajiban setiap warga.',
        concreteExample:
          'Contoh di kantin: Budaya antre membuat semua siswa mendapat giliran secara adil tanpa saling dorong.',
      },
      {
        id: 'm1-compass',
        name: 'Kompas Penunjuk Arah',
        kind: 'compass',
        position: [2.8, 0, 1.2],
        accentHex: '#059669',
        shortHint: 'Klik untuk melihat fungsi norma sebagai pedoman hidup',
        keyTerm: 'Pedoman Perilaku',
        conceptTitle: 'Norma sebagai Kompas Sosial',
        conceptBody:
          'Norma berfungsi sebagai pedoman dalam bertingkah laku—menunjukkan mana perbuatan yang boleh dilakukan dan mana yang harus dihindari, serta menjadi sistem pengendalian sosial.',
        concreteExample:
          'Contoh di jalan raya: Lampu lalu lintas memberi kepastian kapan kendaraan harus berhenti dan berjalan.',
      },
    ],
    activity: {
      type: 'classify',
      title: 'Aktivitas 1: Dampak Ada vs Tidak Adanya Norma',
      instruction:
        'Kelompokkan situasi berikut ke dalam kondisi "Masyarakat Tertib Norma" atau "Kondisi Tanpa Norma" untuk memahami fungsi nyata aturan!',
      categories: [
        {
          id: 'tertib',
          label: 'Masyarakat Tertib Norma',
          description: 'Situasi yang mencerminkan aturan berjalan dengan baik',
          accentColor: '#059669',
        },
        {
          id: 'tanpa-norma',
          label: 'Kondisi Tanpa Norma',
          description: 'Situasi kekacauan saat aturan diabaikan',
          accentColor: '#DC2626',
        },
      ],
      items: [
        {
          id: 'm1-i1',
          text: 'Siswa berbaris antre rapi saat membeli makanan di kantin sekolah.',
          correctCategoryId: 'tertib',
          correctExplanation:
            'Tepat! Mengantre menunjukkan norma berjalan sebagai pedoman ketertiban sehingga semua siswa terlayani dengan adil.',
          wrongHint: 'Perhatikan apakah ada keteraturan dan penghargaan hak orang lain dalam perilaku ini.',
        },
        {
          id: 'm1-i2',
          text: 'Pengendara saling menerobos perempatan tanpa peduli arah lain hingga terjadi kemacetan.',
          correctCategoryId: 'tanpa-norma',
          correctExplanation:
            'Benar! Ketika norma lalu lintas diabaikan, kepentingan pribadi saling bertabrakan dan merugikan semua orang.',
          wrongHint: 'Coba bayangkan akibatnya jika semua orang menerobos seenaknya: apakah tercipta ketertiban?',
        },
        {
          id: 'm1-i3',
          text: 'Warga kampung bekerja bakti membersihkan saluran air sebelum musim hujan.',
          correctCategoryId: 'tertib',
          correctExplanation:
            'Benar! Kerja bakti memperlihatkan kepatuhan terhadap aturan sosial demi keamanan lingkungan bersama.',
          wrongHint: 'Apakah kegiatan ini membantu mencegah konflik dan menjaga kenyamanan bersama?',
        },
        {
          id: 'm1-i4',
          text: 'Murid berbicara bersamaan dengan keras saat guru sedang menjelaskan pelajaran.',
          correctCategoryId: 'tanpa-norma',
          correctExplanation:
            'Tepat! Tanpa kepatuhan terhadap aturan kelas, hak belajar teman lain menjadi terganggu.',
          wrongHint: 'Lihat dampaknya pada proses belajar: apakah suasana menjadi kondusif atau kacau?',
        },
      ],
    },
    quiz: [
      {
        id: 'm1-q1',
        prompt: 'Mengapa norma sangat dibutuhkan dalam kehidupan bermasyarakat?',
        options: [
          {
            id: 'a',
            text: 'Agar kebebasan individu dibatasi sehingga tidak boleh memiliki keinginan sendiri.',
            isCorrect: false,
            feedback:
              'Belum tepat. Norma bukan bertujuan menghilangkan kebebasan, melainkan mengatur agar kebebasan satu orang tidak merugikan orang lain.',
          },
          {
            id: 'b',
            text: 'Sebagai pedoman tingkah laku untuk menciptakan ketertiban, keamanan, dan keadilan.',
            isCorrect: true,
            feedback:
              'Benar sekali! Norma menjadi kompas perilaku bersama agar benturan kepentingan dapat dicegah dan keadilan terwujud.',
          },
          {
            id: 'c',
            text: 'Supaya seluruh masyarakat memiliki hobi dan pekerjaan yang persis sama.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Norma menghargai keberagaman pilihan hidup selama tetap selaras dengan ketertiban bersama.',
          },
        ],
        hint: 'Ingat kembali fungsi Timbangan Keadilan dan Kompas Penunjuk Arah yang baru saja kamu jelajahi.',
      },
      {
        id: 'm1-q2',
        contextCase:
          'Di sebuah kelas VII, tidak ada kesepakatan tentang jadwal piket maupun tata tertib berbicara. Akibatnya ruang kelas sering kotor dan diskusi kelas berakhir ribut.',
        prompt: 'Berdasarkan kasus tersebut, fungsi norma apa yang sedang hilang di kelas itu?',
        options: [
          {
            id: 'a',
            text: 'Norma sebagai pedoman bertingkah laku dan pengendali ketertiban bersama.',
            isCorrect: true,
            feedback:
              'Tepat! Tanpa pedoman dan pengendalian perilaku bersama, pembagian tanggung jawab tidak berjalan dan suasana menjadi tidak tertib.',
          },
          {
            id: 'b',
            text: 'Norma sebagai penentu nilai rapor akhir semester.',
            isCorrect: false,
            feedback:
              'Bukan itu fokus utamanya. Kasus ini menunjukkan hilangnya aturan perilaku sehari-hari untuk menjaga kenyamanan kelas.',
          },
          {
            id: 'c',
            text: 'Norma sebagai syarat mendirikan bangunan sekolah.',
            isCorrect: false,
            feedback:
              'Kurang sesuai dengan konteks masalah kebersihan dan diskusi kelas di atas.',
          },
        ],
        hint: 'Hubungkan masalah kelas kotor dan diskusi ribut dengan fungsi norma dalam mengatur perilaku.',
      },
      {
        id: 'm1-q3',
        prompt: 'Manakah pernyataan yang paling tepat mengenai pengertian norma?',
        options: [
          {
            id: 'a',
            text: 'Keinginan pribadi seseorang yang hanya berlaku untuk dirinya sendiri.',
            isCorrect: false,
            feedback:
              'Belum tepat. Norma berlaku dalam pergaulan hidup bermasyarakat, bukan sekadar keinginan pribadi.',
          },
          {
            id: 'b',
            text: 'Kaidah atau aturan yang mengatur tingkah laku manusia dalam kehidupan bermasyarakat.',
            isCorrect: true,
            feedback:
              'Sempurna! Itulah definisi inti norma dalam pembelajaran PPKn.',
          },
          {
            id: 'c',
            text: 'Hukuman fisik yang selalu diberikan oleh petugas keamanan.',
            isCorrect: false,
            feedback:
              'Belum tepat. Hukuman fisik hanyalah salah satu bentuk sanksi pada aturan tertentu, bukan pengertian norma itu sendiri.',
          },
        ],
        hint: 'Cek kembali kartu "Papan Aturan Lembah" di tahap eksplorasi.',
      },
    ],
    xpReward: 120,
    badgeId: 'badge-misi-1',
  },
  {
    id: 'misi-2',
    order: 2,
    title: 'Misi 2: Menjelajahi Norma Agama',
    islandName: 'Taman Cahaya Iman',
    subtitle: 'Sumber wahyu Tuhan, kejujuran spiritual, dan toleransi antarumat beragama',
    themeColor: '#059669',
    themeBgClass: 'bg-emerald-50 border-emerald-200',
    themeTextClass: 'text-emerald-700',
    mapPosition: [-6.5, 0, -6.5],
    storyIntro:
      'Nara menyeberangi jembatan kayu menuju Taman Cahaya Iman yang diterangi lentera hangat. Di pulau ini, kamu akan menelusuri kaidah hidup yang bersumber langsung dari Tuhan Yang Maha Esa serta belajar memelihara kerukunan antarumat beragama.',
    summaryPoints: [
      {
        label: 'Sumber Norma',
        value: 'Wahyu Tuhan Yang Maha Esa melalui kitab suci masing-masing agama.',
      },
      {
        label: 'Sifat Aturan',
        value: 'Mutlak dan abadi bagi pemeluk agama yang bersangkutan.',
      },
      {
        label: 'Sanksi',
        value: 'Tidak langsung di dunia, melainkan dosa dan balasan di akhirat.',
      },
    ],
    exploreObjects: [
      {
        id: 'm2-pavilion',
        name: 'Paviliun Doa Harmoni',
        kind: 'pavilion',
        position: [0, 0, -1.5],
        accentHex: '#059669',
        shortHint: 'Klik untuk mengenal sumber dan sifat norma agama',
        keyTerm: 'Sumber Wahyu Tuhan',
        conceptTitle: 'Sumber & Sifat Norma Agama',
        conceptBody:
          'Norma agama adalah sekumpulan kaidah atau peraturan hidup manusia yang sumbernya dari wahyu Tuhan Yang Maha Esa. Norma ini berisi perintah, larangan, dan anjuran yang bersifat mutlak bagi pemeluknya.',
        concreteExample:
          'Contoh: Berdoa sebelum belajar, melaksanakan ibadah sesuai agama dan kepercayaan masing-masing.',
      },
      {
        id: 'm2-lantern',
        name: 'Lentera Kejujuran',
        kind: 'lantern',
        position: [-2.8, 0, 1.3],
        accentHex: '#D97706',
        shortHint: 'Klik untuk memahami sanksi dalam norma agama',
        keyTerm: 'Sanksi Tidak Langsung',
        conceptTitle: 'Bentuk Sanksi Norma Agama',
        conceptBody:
          'Pelanggaran terhadap norma agama menimbulkan sanksi tidak langsung yang bersifat spiritual, yaitu dosa dan siksaan di akhirat kelak. Kesadaran ini mendorong seseorang tetap jujur meski tidak diawasi manusia.',
        concreteExample:
          'Contoh: Tidak mengambil barang milik teman yang tertinggal di laci karena sadar Tuhan Maha Melihat.',
      },
      {
        id: 'm2-tablet',
        name: 'Prasasti Toleransi',
        kind: 'tablet',
        position: [2.8, 0, 1.3],
        accentHex: '#0284C7',
        shortHint: 'Klik untuk melihat penerapan toleransi antarumat beragama',
        keyTerm: 'Toleransi Beragama',
        conceptTitle: 'Menjaga Kerukunan Antarumat',
        conceptBody:
          'Setiap agama mengajarkan kasih sayang, perdamaian, dan saling menghormati. Di sekolah yang beragam, penerapan norma agama tampak dari sikap toleran dan tidak mengganggu teman yang sedang beribadah.',
        concreteExample:
          'Contoh: Menjaga ketenangan di sekitar teman yang beragama lain saat ia berdoa atau merayakan hari besarnya.',
      },
    ],
    activity: {
      type: 'classify',
      title: 'Aktivitas 2: Pilah Perilaku Norma Agama',
      instruction:
        'Seret atau ketuk setiap kartu perilaku siswa SMP berikut ke keranjang yang tepat!',
      categories: [
        {
          id: 'sesuai-agama',
          label: 'Sesuai Norma Agama',
          description: 'Mencerminkan perintah kebaikan, kejujuran, ibadah, dan toleransi',
          accentColor: '#059669',
        },
        {
          id: 'melanggar-agama',
          label: 'Melanggar Norma Agama',
          description: 'Bertentangan dengan ajaran kebaikan, kejujuran, atau sikap toleran',
          accentColor: '#DC2626',
        },
      ],
      items: [
        {
          id: 'm2-i1',
          text: 'Berdoa dengan khusyuk sebelum memulai pelajaran di kelas.',
          correctCategoryId: 'sesuai-agama',
          correctExplanation:
            'Benar! Berdoa merupakan wujud ketaatan dan rasa syukur kepada Tuhan Yang Maha Esa.',
          wrongHint: 'Berdoa adalah ajaran ibadah yang dianjurkan oleh setiap agama.',
        },
        {
          id: 'm2-i2',
          text: 'Menghina atau menertawakan cara beribadah teman yang berbeda agama.',
          correctCategoryId: 'melanggar-agama',
          correctExplanation:
            'Tepat! Setiap agama melarang perbuatan merendahkan pemeluk agama lain dan mengajarkan saling menghormati.',
          wrongHint: 'Apakah menghina ibadah orang lain mencerminkan kasih sayang dan toleransi?',
        },
        {
          id: 'm2-i3',
          text: 'Mengakui dengan jujur saat tidak sengaja menjatuhkan vas bunga guru.',
          correctCategoryId: 'sesuai-agama',
          correctExplanation:
            'Benar! Kejujuran adalah nilai utama dalam ajaran agama meskipun mengakui kesalahan terasa berat.',
          wrongHint: 'Ingat ajaran Lentera Kejujuran: agama mewajibkan umatnya berkata benar dan jujur.',
        },
        {
          id: 'm2-i4',
          text: 'Mengambil uang kas kelas secara diam-diam karena merasa tidak ada yang melihat.',
          correctCategoryId: 'melanggar-agama',
          correctExplanation:
            'Tepat! Mengambil hak orang lain (mencuri) dilarang keras oleh seluruh agama dan mendatangkan dosa.',
          wrongHint: 'Meski tidak dilihat teman, perbuatan mengambil hak orang lain dilarang oleh wahyu Tuhan.',
        },
        {
          id: 'm2-i5',
          text: 'Memberi ucapan selamat dan menjaga ketenangan saat tetangga merayakan hari raya agamanya.',
          correctCategoryId: 'sesuai-agama',
          correctExplanation:
            'Bagus! Toleransi dan menjaga kedamaian antarpemeluk agama mencerminkan pengamalan norma agama di masyarakat.',
          wrongHint: 'Menghormati tetangga yang beribadah adalah bagian dari kerukunan yang diajarkan agama.',
        },
      ],
    },
    quiz: [
      {
        id: 'm2-q1',
        prompt: 'Dari manakah sumber utama norma agama berasal?',
        options: [
          {
            id: 'a',
            text: 'Keputusan rapat pengurus RT dan RW di lingkungan tempat tinggal.',
            isCorrect: false,
            feedback:
              'Belum tepat. Aturan hasil kesepakatan warga termasuk aturan sosial/adat setempat, bukan sumber norma agama.',
          },
          {
            id: 'b',
            text: 'Wahyu Tuhan Yang Maha Esa yang disampaikan melalui kitab suci.',
            isCorrect: true,
            feedback:
              'Tepat sekali! Norma agama bersumber langsung dari wahyu Tuhan Yang Maha Esa sehingga sifatnya mutlak bagi pemeluknya.',
          },
          {
            id: 'c',
            text: 'Peraturan tertulis yang disahkan oleh pemerintah daerah.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Peraturan resmi dari lembaga negara merupakan sumber norma hukum.',
          },
        ],
        hint: 'Ingat informasi dari Paviliun Doa Harmoni di tengah taman.',
      },
      {
        id: 'm2-q2',
        prompt: 'Apa bentuk sanksi khas bagi seseorang yang melanggar norma agama?',
        options: [
          {
            id: 'a',
            text: 'Denda uang tunai yang harus dibayar ke kantor polisi.',
            isCorrect: false,
            feedback:
              'Belum tepat. Denda uang dari aparat negara merupakan sanksi norma hukum.',
          },
          {
            id: 'b',
            text: 'Sanksi tidak langsung berupa dosa dan balasan di akhirat.',
            isCorrect: true,
            feedback:
              'Benar! Sanksi norma agama tidak selalu langsung terlihat saat itu juga di dunia, melainkan berupa dosa dan balasan Tuhan di akhirat.',
          },
          {
            id: 'c',
            text: 'Teguran keras dari panitia lomba kebersihan kelas.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Teguran atau celaan dari lingkungan sekitar merupakan ciri sanksi norma kesopanan.',
          },
        ],
        hint: 'Perhatikan sifat sanksi pada Lentera Kejujuran.',
      },
      {
        id: 'm2-q3',
        contextCase:
          'Saat jam istirahat, Raka melihat temannya Bima sedang bersiap beribadah sesuai agamanya di ruang ibadah sekolah. Di saat yang sama, teman-teman lain mengajak Raka bermain bola tepat di depan ruang tersebut.',
        prompt: 'Tindakan Raka yang mencerminkan penerapan norma agama adalah...',
        options: [
          {
            id: 'a',
            text: 'Mengajak teman-teman bermain di lapangan yang lebih jauh agar Bima dapat beribadah dengan tenang.',
            isCorrect: true,
            feedback:
              'Hebat! Menjaga ketenangan agar teman lain dapat beribadah adalah wujud nyata toleransi dan kepatuhan norma agama.',
          },
          {
            id: 'b',
            text: 'Tetap bermain di depan ruang ibadah karena jam istirahat adalah hak semua siswa.',
            isCorrect: false,
            feedback:
              'Kurang bijak. Menggunakan hak bermain tetap harus menghormati hak teman yang sedang beribadah.',
          },
          {
            id: 'c',
            text: 'Melarang Bima beribadah saat jam istirahat sekolah.',
            isCorrect: false,
            feedback:
              'Keliru! Setiap warga negara memiliki kebebasan menjalankan ibadah sesuai keyakinannya.',
          },
        ],
        hint: 'Pilih tindakan yang menghormati ketenangan ibadah tanpa memicu konflik.',
      },
    ],
    xpReward: 140,
    badgeId: 'badge-misi-2',
  },
  {
    id: 'misi-3',
    order: 3,
    title: 'Misi 3: Meneladani Norma Kesusilaan',
    islandName: 'Bukit Hati Nurani',
    subtitle: 'Bisikan kalbu, integritas diri, dan sanksi penyesalan batin',
    themeColor: '#D97706',
    themeBgClass: 'bg-amber-50 border-amber-200',
    themeTextClass: 'text-amber-700',
    mapPosition: [7.5, 0, -6.0],
    storyIntro:
      'Di puncak Bukit Hati Nurani berdiri Kristal Kejujuran yang memantulkan perasaan terdalam setiap penjelajah. Di sini kamu akan menghadapi dilema kehidupan sehari-hari dan belajar mendengarkan suara hati nurani.',
    summaryPoints: [
      {
        label: 'Sumber Norma',
        value: 'Suara hati nurani / bisikan kalbu manusia sendiri.',
      },
      {
        label: 'Ciri Utama',
        value: 'Universal, membimbing manusia membedakan perbuatan baik dan buruk.',
      },
      {
        label: 'Sanksi',
        value: 'Rasa bersalah, malu, gelisah, dan penyesalan dalam diri sendiri.',
      },
    ],
    exploreObjects: [
      {
        id: 'm3-crystal',
        name: 'Kristal Hati Nurani',
        kind: 'crystal',
        position: [0, 0, -1.4],
        accentHex: '#D97706',
        shortHint: 'Klik untuk mengenal sumber norma kesusilaan',
        keyTerm: 'Suara Hati Nurani',
        conceptTitle: 'Sumber Norma Kesusilaan',
        conceptBody:
          'Norma kesusilaan adalah peraturan hidup yang berkenaan dengan bisikan kalbu dan suara hati nurani manusia. Norma ini bersifat umum karena setiap manusia dibekali perasaan untuk membedakan kebaikan dan keburukan.',
        concreteExample:
          'Contoh: Merasa terdorong menolong teman yang terjatuh dari sepeda meski tidak ada guru yang memerintah.',
      },
      {
        id: 'm3-mirror',
        name: 'Cermin Kejujuran Diri',
        kind: 'mirror',
        position: [-2.7, 0, 1.3],
        accentHex: '#0284C7',
        shortHint: 'Klik untuk memahami sanksi batin norma kesusilaan',
        keyTerm: 'Rasa Menyesal & Gelisah',
        conceptTitle: 'Sanksi dari Dalam Diri',
        conceptBody:
          'Berbeda dengan hukuman denda atau teguran orang lain, sanksi norma kesusilaan datang dari dalam batin pelakunya sendiri, yaitu rasa bersalah, rasa malu, tidak tenang, dan penyesalan.',
        concreteExample:
          'Contoh: Seseorang yang berbohong kepada orang tuanya akan terus merasa gelisah dan tidak nyaman sampai ia berkata jujur.',
      },
      {
        id: 'm3-bridge',
        name: 'Jembatan Empati',
        kind: 'bridge',
        position: [2.7, 0, 1.3],
        accentHex: '#059669',
        shortHint: 'Klik untuk mempelajari keteladanan kesusilaan di sekolah',
        keyTerm: 'Integritas & Empati',
        conceptTitle: 'Meneladani Kesusilaan Setiap Hari',
        conceptBody:
          'Mematuhi norma kesusilaan melatih integritas—yakni tetap berbuat jujur dan peduli walaupun sedang sendirian. Nilai seperti kejujuran, empati, dan tanggung jawab adalah buah dari hati nurani yang bersih.',
        concreteExample:
          'Contoh: Tidak menyontek saat ujian meskipun pengawas sedang keluar sebentar, serta mengembalikan barang temuan.',
      },
    ],
    activity: {
      type: 'simulation',
      title: 'Aktivitas 3: Simulasi Keputusan Suara Hati',
      instruction:
        'Nara menghadapi dua situasi dilema nyata di sekolah. Pilihlah keputusan yang paling mencerminkan suara hati nurani dan amati dampaknya!',
      scenarios: [
        {
          id: 'm3-s1',
          environment: 'Koridor Sekolah (Saat Sepi)',
          situation:
            'Ketika pulang lebih lambat karena piket, kamu melihat sebuah dompet terjatuh di dekat bangku taman sekolah. Di dalamnya ada uang saku dan kartu pelajar milik adik kelas VII. Tidak ada orang lain di sekitar koridor.',
          question: 'Keputusan apa yang akan kamu ambil?',
          options: [
            {
              id: 'opt1',
              label: 'Menyerahkan dompet ke ruang piket/BK atau mengembalikannya langsung kepada pemiliknya.',
              isRecommended: true,
              consequenceTitle: 'Hati Tenang & Dipercaya',
              feedback:
                'Pilihan tepat! Kamu mendengarkan suara hati nurani meski tidak ada yang mengawasi. Pemilik dompet sangat terbantu dan hatimu terasa damai.',
              normInsight:
                'Norma kesusilaan bekerja dari kesadaran batin sendiri untuk jujur dan tidak mengambil hak orang lain.',
            },
            {
              id: 'opt2',
              label: 'Mengambil uangnya saja lalu membuang dompetnya karena merasa tidak ada saksi.',
              isRecommended: false,
              consequenceTitle: 'Rasa Bersalah & Gelisah',
              feedback:
                'Hati-hati! Meski tidak ada yang melihat, suara hati nuranimu akan mengingatkan bahwa pemiliknya pasti kebingungan. Kamu akan dihantui rasa bersalah dan cemas.',
              normInsight:
                'Pelanggaran norma kesusilaan langsung memunculkan sanksi batin berupa penyesalan dan ketidaktenangan.',
            },
            {
              id: 'opt3',
              label: 'Membiarkannya tergeletak di lantai koridor tanpa melakukan apa-apa.',
              isRecommended: false,
              consequenceTitle: 'Kurang Peduli terhadap Sesama',
              feedback:
                'Dompet tersebut bisa hilang atau diambil pihak yang tidak bertanggung jawab. Hati nurani mendorong kita berempati membantu sesama.',
              normInsight:
                'Menolong orang lain saat mampu adalah wujud kepedulian dari norma kesusilaan.',
            },
          ],
        },
        {
          id: 'm3-s2',
          environment: 'Ruang Kelas (Saat Ulangan Harian)',
          situation:
            'Sahabat dekatmu lupa belajar dan berbisik meminta jawaban nomor 4 saat guru sedang menulis di papan tulis. Kamu tahu jawaban yang benar, tetapi kamu juga tahu menyontek adalah perbuatan tidak jujur.',
          question: 'Bagaimana sikapmu menghadapi permintaan sahabatmu?',
          options: [
            {
              id: 'opt1',
              label: 'Memberikan jawaban supaya sahabatmu tidak marah padamu.',
              isRecommended: false,
              consequenceTitle: 'Batin Tidak Nyaman & Merugikan Teman',
              feedback:
                'Membantu menyontek justru membuat sahabatmu tidak belajar mandiri dan melanggar kejujuran. Setelah ulangan, batinmu akan merasa bersalah.',
              normInsight:
                'Kesetiakawanan sejati tidak dilakukan dengan cara melanggar kejujuran hati nurani.',
            },
            {
              id: 'opt2',
              label: 'Menolak memberi contekan dengan halus saat ujian, lalu menawarkan belajar bersama setelah pulang sekolah.',
              isRecommended: true,
              consequenceTitle: 'Berintegritas & Tetap Peduli',
              feedback:
                'Keputusan luar biasa! Kamu menjaga kejujuran saat ujian dan tetap menunjukkan empati dengan mengajak sahabatmu belajar bersama untuk pertemuan berikutnya.',
              normInsight:
                'Norma kesusilaan memadukan keteguhan hati pada kebenaran dengan rasa empati kepada sesama.',
            },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'm3-q1',
        prompt: 'Norma kesusilaan bersumber dari...',
        options: [
          {
            id: 'a',
            text: 'Bisikan kalbu dan suara hati nurani manusia.',
            isCorrect: true,
            feedback:
              'Benar! Suara hati nurani menjadi sumber yang membimbing manusia membedakan hal baik dan buruk.',
          },
          {
            id: 'b',
            text: 'Kebiasaan sopan santun yang hanya berlaku di daerah tertentu.',
            isCorrect: false,
            feedback:
              'Belum tepat. Aturan pergaulan yang berasal dari kebiasaan masyarakat daerah tertentu adalah norma kesopanan.',
          },
          {
            id: 'c',
            text: 'Undang-undang lalu lintas yang dibuat lembaga negara.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Undang-undang buatan badan resmi negara termasuk norma hukum.',
          },
        ],
        hint: 'Periksa kembali konsep pada Kristal Hati Nurani.',
      },
      {
        id: 'm3-q2',
        contextCase:
          'Dino berbohong kepada ibunya bahwa uang iuran buku sudah dibayarkan, padahal ia gunakan untuk membeli mainan. Sepanjang malam Dino tidak bisa tidur tenang karena terus memikirkan kebohongannya.',
        prompt: 'Perasaan gelisah yang dialami Dino menunjukkan bentuk sanksi dari norma...',
        options: [
          {
            id: 'a',
            text: 'Norma Hukum, karena ia harus dipenjara.',
            isCorrect: false,
            feedback:
              'Tidak tepat. Tidak ada hukuman penjara pada peristiwa di atas; rasa gelisah muncul dari dalam dirinya sendiri.',
          },
          {
            id: 'b',
            text: 'Norma Kesusilaan, karena sanksinya berupa rasa bersalah dan penyesalan batin.',
            isCorrect: true,
            feedback:
              'Tepat sekali! Penyesalan, rasa malu, dan kegelisahan batin merupakan ciri khas sanksi norma kesusilaan.',
          },
          {
            id: 'c',
            text: 'Norma Kesopanan, karena seluruh tetangga mencemoohnya.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Pada kasus ini belum ada cemoohan warga; gangguan terjadi di hati nurani Dino sendiri.',
          },
        ],
        hint: 'Fokus pada kalimat "Dino tidak bisa tidur tenang karena memikirkan kebohongannya".',
      },
      {
        id: 'm3-q3',
        prompt: 'Manakah contoh perilaku sehari-hari siswa SMP yang paling tepat meneladani norma kesusilaan?',
        options: [
          {
            id: 'a',
            text: 'Memakai helm standar SNI saat dibonceng sepeda motor di jalan raya.',
            isCorrect: false,
            feedback:
              'Memakai helm di jalan raya adalah kewajiban aturan lalu lintas yang termasuk norma hukum.',
          },
          {
            id: 'b',
            text: 'Mengakui kesalahan ketika merusakkan penggaris teman dan meminta maaf tulus.',
            isCorrect: true,
            feedback:
              'Benar! Kejujuran mengakui kesalahan dan empati meminta maaf berasal dari dorongan hati nurani.',
          },
          {
            id: 'c',
            text: 'Mengetuk pintu sebelum masuk ke ruang kepala sekolah.',
            isCorrect: false,
            feedback:
              'Mengetuk pintu merupakan tata krama pergaulan yang lebih erat dengan norma kesopanan.',
          },
        ],
        hint: 'Cari perilaku yang lahir dari kejujuran batin dan rasa tanggung jawab pribadi.',
      },
    ],
    xpReward: 150,
    badgeId: 'badge-misi-3',
  },
  {
    id: 'misi-4',
    order: 4,
    title: 'Misi 4: Norma Kesopanan & Norma Hukum',
    islandName: 'Alun-Alun Tata Krama & Balai Keadilan',
    subtitle: 'Perbedaan tata pergaulan masyarakat dengan aturan tegas dan memaksa dari negara',
    themeColor: '#4F46E5',
    themeBgClass: 'bg-indigo-50 border-indigo-200',
    themeTextClass: 'text-indigo-700',
    mapPosition: [10.5, 0, 5.5],
    storyIntro:
      'Alun-Alun ini terbagi menjadi dua sisi yang saling melengkapi: Gapura Tata Krama tempat warga berinteraksi santun, serta Balai Keadilan dengan rambu lalu lintas yang tegas. Bantu Nara membedakan karakteristik norma kesopanan dan norma hukum!',
    summaryPoints: [
      {
        label: 'Norma Kesopanan',
        value: 'Sumber: tata pergaulan/budaya masyarakat. Sanksi: celaan, teguran, cemoohan.',
      },
      {
        label: 'Norma Hukum',
        value: 'Sumber: peraturan badan resmi negara. Sifat: memaksa & mengikat seluruh warga.',
      },
      {
        label: 'Sanksi Hukum',
        value: 'Tegas dan nyata (denda, kurungan/penjara, atau sanksi administratif).',
      },
    ],
    exploreObjects: [
      {
        id: 'm4-arch',
        name: 'Gapura Tata Krama',
        kind: 'arch',
        position: [-3.0, 0, 0.8],
        accentHex: '#4F46E5',
        shortHint: 'Klik untuk mempelajari sumber dan sifat norma kesopanan',
        keyTerm: 'Norma Kesopanan',
        conceptTitle: 'Norma Kesopanan dalam Pergaulan',
        conceptBody:
          'Norma kesopanan berhubungan dengan pergaulan manusia sehari-hari dan bersumber dari tata kehidupan atau budaya masyarakat. Karena lahir dari adat/kebiasaan setempat, penerapannya bisa berbeda antardaerah.',
        concreteExample:
          'Contoh: Mengucap salam saat bertamu, bertutur kata santun kepada guru, dan menggunakan tangan kanan saat menerima sesuatu.',
      },
      {
        id: 'm4-scroll',
        name: 'Prasasti Sanksi Sosial',
        kind: 'scroll',
        position: [-1.1, 0, -1.8],
        accentHex: '#EC4899',
        shortHint: 'Klik untuk mengenal sanksi norma kesopanan',
        keyTerm: 'Sanksi Sosial',
        conceptTitle: 'Sanksi Celaan & Teguran Masyarakat',
        conceptBody:
          'Jika seseorang melanggar norma kesopanan, sanksinya datang dari masyarakat sekitar berupa teguran, cemoohan, gunjingan, atau dijauhi dari pergaulan agar ia memperbaiki sikapnya.',
        concreteExample:
          'Contoh: Siswa yang berbicara kasar atau menyerobot antrean akan ditegur dan kurang disukai teman-temannya.',
      },
      {
        id: 'm4-courthouse',
        name: 'Balai Keadilan Negara',
        kind: 'courthouse',
        position: [1.3, 0, -1.8],
        accentHex: '#0284C7',
        shortHint: 'Klik untuk mempelajari pengertian & sifat norma hukum',
        keyTerm: 'Norma Hukum',
        conceptTitle: 'Aturan Resmi yang Memaksa',
        conceptBody:
          'Norma hukum adalah peraturan tingkah laku manusia yang dibuat oleh badan-badan resmi negara (seperti DPR bersama Presiden). Sifatnya memaksa dan mengikat agar keadilan dan ketertiban negara terjaga.',
        concreteExample:
          'Contoh: Kewajiban memiliki KTP/SIM sesuai usia, larangan mencuri, serta kewajiban membayar pajak.',
      },
      {
        id: 'm4-traffic',
        name: 'Rambu Lalu Lintas 3D',
        kind: 'traffic',
        position: [3.1, 0, 0.8],
        accentHex: '#DC2626',
        shortHint: 'Klik untuk mengenal sanksi tegas norma hukum',
        keyTerm: 'Sanksi Tegas & Nyata',
        conceptTitle: 'Sanksi Nyata Norma Hukum',
        conceptBody:
          'Berbeda dengan norma lain, pelanggar norma hukum dijatuhi sanksi yang tegas, nyata, dan dapat dipaksakan oleh aparat penegak hukum, seperti tilang, denda uang, hingga hukuman penjara.',
        concreteExample:
          'Contoh: Pengendara motor yang menerobos lampu merah atau tanpa helm dapat ditilang dan dikenai denda oleh polisi.',
      },
    ],
    activity: {
      type: 'matching',
      title: 'Aktivitas 4: Jodohkan Karakteristik Kesopanan vs Hukum',
      instruction:
        'Pilih satu kartu di kolom kiri lalu pasangkan dengan penjelasan yang tepat di kolom kanan!',
      pairs: [
        {
          id: 'p1',
          leftText: 'Sumber Norma Kesopanan',
          rightText: 'Tata pergaulan dan kebiasaan budaya masyarakat setempat',
          explanation:
            'Benar! Norma kesopanan tumbuh dari kebiasaan pergaulan masyarakat sehingga bisa memiliki corak khas di tiap daerah.',
        },
        {
          id: 'p2',
          leftText: 'Sanksi Norma Kesopanan',
          rightText: 'Teguran, cemoohan, celaan, atau pengucilan dari masyarakat',
          explanation:
            'Tepat! Sanksi kesopanan berasal dari reaksi sosial masyarakat di sekitar pelaku.',
        },
        {
          id: 'p3',
          leftText: 'Sumber Norma Hukum',
          rightText: 'Peraturan tertulis yang dibuat oleh badan resmi negara',
          explanation:
            'Benar! Lembaga resmi negara merumuskan aturan hukum dalam bentuk undang-undang maupun peraturan daerah.',
        },
        {
          id: 'p4',
          leftText: 'Sanksi Norma Hukum',
          rightText: 'Tegas, nyata, dan memaksa (seperti denda, tilang, atau penjara)',
          explanation:
            'Tepat! Sifat memaksa dan sanksi nyata oleh aparat negara menjadi pembeda paling kuat dari norma hukum.',
        },
        {
          id: 'p5',
          leftText: 'Contoh Penerapan Norma Hukum',
          rightText: 'Memakai helm SNI dan berhenti di belakang garis saat lampu merah',
          explanation:
            'Benar! Peraturan lalu lintas adalah bagian dari norma hukum yang wajib ditaati seluruh pengguna jalan.',
        },
      ],
    },
    quiz: [
      {
        id: 'm4-q1',
        prompt: 'Ciri pembeda paling utama antara norma hukum dengan norma kesopanan terletak pada...',
        options: [
          {
            id: 'a',
            text: 'Norma hukum bersifat memaksa dengan sanksi tegas dan nyata dari aparat negara.',
            isCorrect: true,
            feedback:
              'Benar sekali! Sanksi norma hukum bersifat tegas, nyata, dan mengikat (denda/penjara), sedangkan sanksi kesopanan berupa teguran atau celaan sosial.',
          },
          {
            id: 'b',
            text: 'Norma hukum hanya berlaku bagi orang dewasa yang bekerja di kantor pemerintah.',
            isCorrect: false,
            feedback:
              'Keliru! Norma hukum berlaku mengikat bagi seluruh warga negara tanpa terkecuali.',
          },
          {
            id: 'c',
            text: 'Norma kesopanan memiliki pasal-pasal pidana yang diputuskan di pengadilan.',
            isCorrect: false,
            feedback:
              'Belum tepat. Pasal pidana dan putusan pengadilan merupakan bagian dari norma hukum, bukan kesopanan.',
          },
        ],
        hint: 'Bandingkan sanksi pada Prasasti Sanksi Sosial dengan Rambu Lalu Lintas 3D.',
      },
      {
        id: 'm4-q2',
        contextCase:
          'Andi berbicara dengan nada membentak kepada tetangga yang lebih tua saat bermain di halaman. Warga yang melihat menegur Andi dan menasihatinya agar bersikap hormat.',
        prompt: 'Peristiwa yang dialami Andi merupakan penerapan sanksi dari norma...',
        options: [
          {
            id: 'a',
            text: 'Norma Hukum',
            isCorrect: false,
            feedback:
              'Belum tepat. Andi tidak dikenai denda negara atau proses hukum, melainkan teguran sosial dari warga.',
          },
          {
            id: 'b',
            text: 'Norma Kesopanan',
            isCorrect: true,
            feedback:
              'Tepat! Tata krama berbicara kepada orang yang lebih tua dan sanksi berupa teguran warga adalah ciri norma kesopanan.',
          },
          {
            id: 'c',
            text: 'Norma Agama',
            isCorrect: false,
            feedback:
              'Meskipun agama juga mengajarkan hormat pada orang tua, sanksi teguran warga atas tata cara bergaul di sini menunjukkan norma kesopanan.',
          },
        ],
        hint: 'Perhatikan perilaku pergaulan (cara berbicara) dan bentuk sanksinya (teguran warga).',
      },
      {
        id: 'm4-q3',
        contextCase:
          'Seorang siswa SMP berusia 14 tahun memaksa mengendarai sepeda motor di jalan raya tanpa memiliki SIM dan tidak memakai helm.',
        prompt: 'Mengapa tindakan tersebut melanggar norma hukum?',
        options: [
          {
            id: 'a',
            text: 'Karena undang-undang lalu lintas mewajibkan pengendara cukup umur, memiliki SIM, dan memakai helm demi keselamatan.',
            isCorrect: true,
            feedback:
              'Benar! Aturan berkendara tercantum resmi dalam undang-undang negara dan memiliki sanksi hukum yang tegas demi keselamatan bersama.',
          },
          {
            id: 'b',
            text: 'Karena warna sepeda motornya tidak sesuai dengan warna seragam sekolah.',
            isCorrect: false,
            feedback:
              'Bukan itu alasannya. Pelanggaran terjadi karena melanggar syarat keselamatan dan legalitas berkendara dalam undang-undang.',
          },
          {
            id: 'c',
            text: 'Karena ia belum meminta izin kepada teman sebangkunya.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Syarat mengemudi diatur oleh peraturan negara (norma hukum), bukan izin teman.',
          },
        ],
        hint: 'Ingat syarat resmi berkendara yang diatur oleh badan resmi negara.',
      },
    ],
    xpReward: 170,
    badgeId: 'badge-misi-4',
  },
  {
    id: 'misi-5',
    order: 5,
    title: 'Misi 5: Mewujudkan Norma dalam Kehidupan',
    islandName: 'Pulau Harmoni Nusantara',
    subtitle: 'Integrasi empat norma di keluarga, sekolah, masyarakat, dan berbangsa',
    themeColor: '#0D9488',
    themeBgClass: 'bg-teal-50 border-teal-200',
    themeTextClass: 'text-teal-700',
    mapPosition: [0, 0.3, 0],
    storyIntro:
      'Inilah puncak petualanganmu di Pulau Harmoni Nusantara! Keempat norma harus berjalan beriringan di rumah, sekolah, lingkungan warga, hingga kehidupan berbangsa. Selesaikan klasifikasi 4 norma dan tantangan akhir untuk meraih gelar Master Jelajah Norma!',
    summaryPoints: [
      {
        label: 'Lingkungan Keluarga',
        value: 'Menghormati orang tua, berkata jujur, beribadah bersama, dan mematuhi aturan rumah.',
      },
      {
        label: 'Lingkungan Sekolah & Masyarakat',
        value: 'Menaati tata tertib sekolah, santun pada guru/warga, serta menjaga fasilitas umum.',
      },
      {
        label: 'Kehidupan Berbangsa',
        value: 'Patuh hukum lalu lintas, menjaga toleransi, dan cinta tanah air.',
      },
    ],
    exploreObjects: [
      {
        id: 'm5-family',
        name: 'Rumah Hangat Keluarga',
        kind: 'family_house',
        position: [-3.1, 0, 1.4],
        accentHex: '#D97706',
        shortHint: 'Klik untuk melihat wujud norma di lingkungan keluarga',
        keyTerm: 'Lingkungan Keluarga',
        conceptTitle: 'Norma di Lingkungan Keluarga',
        conceptBody:
          'Keluarga adalah sekolah pertama bagi anak untuk mengenal norma. Di rumah kita belajar berdoa bersama (agama), jujur kepada orang tua (kesusilaan), bertutur santun (kesopanan), serta menaati jam belajar di rumah.',
        concreteExample:
          'Contoh: Berpamitan dan mencium tangan orang tua sebelum berangkat sekolah serta merapikan kamar sendiri.',
      },
      {
        id: 'm5-school',
        name: 'Lonceng Tata Tertib Sekolah',
        kind: 'school_bell',
        position: [-1.1, 0, -1.8],
        accentHex: '#0284C7',
        shortHint: 'Klik untuk melihat wujud norma di lingkungan sekolah',
        keyTerm: 'Lingkungan Sekolah',
        conceptTitle: 'Norma di Lingkungan Sekolah',
        conceptBody:
          'Di sekolah, seluruh norma diterapkan secara terpadu: mengikuti upacara bendera dengan khidmat, menghormati guru dan staf, jujur saat ulangan, dan menjaga kerukunan antarpeserta didik.',
        concreteExample:
          'Contoh: Datang tepat waktu, tidak melakukan perundungan (bullying), dan menjaga kebersihan ruang kelas.',
      },
      {
        id: 'm5-community',
        name: 'Balai Warga Masyarakat',
        kind: 'community_hall',
        position: [1.3, 0, -1.8],
        accentHex: '#059669',
        shortHint: 'Klik untuk melihat wujud norma di masyarakat',
        keyTerm: 'Lingkungan Masyarakat',
        conceptTitle: 'Norma di Lingkungan Masyarakat',
        conceptBody:
          'Hidup bertetangga menuntut kepedulian sosial: menyapa warga dengan ramah, tidak menyalakan musik terlalu keras pada malam hari, ikut kerja bakti, dan menjaga fasilitas umum taman/halte.',
        concreteExample:
          'Contoh: Membuang sampah pada tempatnya di taman kota dan menghormati tamu yang datang ke lingkungan RT.',
      },
      {
        id: 'm5-tower',
        name: 'Menara Harmoni Nusantara',
        kind: 'harmony_tower',
        position: [3.1, 0, 1.4],
        accentHex: '#0D9488',
        shortHint: 'Klik untuk melihat wujud norma dalam kehidupan berbangsa',
        keyTerm: 'Kehidupan Berbangsa',
        conceptTitle: 'Norma dalam Kehidupan Berbangsa',
        conceptBody:
          'Sebagai warga negara muda, siswa SMP turut mewujudkan norma berbangsa dan bernegara dengan menaati peraturan perundang-undangan, menjaga persatuan dalam keberagaman, dan menjaga nama baik bangsa.',
        concreteExample:
          'Contoh: Mematuhi rambu penyeberangan (zebra cross), tidak menyebar berita bohong di media sosial, dan menghargai perbedaan suku/agama.',
      },
    ],
    activity: {
      type: 'classify',
      title: 'Aktivitas 5A: Matriks Klasifikasi Empat Norma',
      instruction:
        'Kelompokkan 8 contoh perilaku nyata berikut ke dalam jenis norma yang paling tepat!',
      categories: [
        {
          id: 'agama',
          label: 'Norma Agama',
          description: 'Bersumber dari wahyu Tuhan (ibadah & iman)',
          accentColor: '#059669',
        },
        {
          id: 'kesusilaan',
          label: 'Norma Kesusilaan',
          description: 'Bersumber dari suara hati nurani (jujur & empati)',
          accentColor: '#D97706',
        },
        {
          id: 'kesopanan',
          label: 'Norma Kesopanan',
          description: 'Bersumber dari tata pergaulan & budaya',
          accentColor: '#4F46E5',
        },
        {
          id: 'hukum',
          label: 'Norma Hukum',
          description: 'Aturan tertulis resmi dari negara',
          accentColor: '#0284C7',
        },
      ],
      items: [
        {
          id: 'm5-c1',
          text: 'Melaksanakan ibadah sesuai waktu dan tuntunan kitab suci masing-masing.',
          correctCategoryId: 'agama',
          correctExplanation: 'Benar! Ibadah merupakan perintah langsung dalam norma agama.',
          wrongHint: 'Perhatikan sumber ajarannya: datang dari wahyu Tuhan Yang Maha Esa.',
        },
        {
          id: 'm5-c2',
          text: 'Merasa gelisah lalu mengakui kepada guru bahwa dirinya tidak sengaja menumpahkan cat.',
          correctCategoryId: 'kesusilaan',
          correctExplanation:
            'Tepat! Kejujuran dan dorongan rasa bersalah dari hati nurani adalah ciri norma kesusilaan.',
          wrongHint: 'Rasa bersalah dari dalam batin sendiri merupakan ciri khas norma apa?',
        },
        {
          id: 'm5-c3',
          text: 'Menundukkan badan sedikit sambil mengucap "permisi" saat berjalan di depan orang tua.',
          correctCategoryId: 'kesopanan',
          correctExplanation: 'Benar! Sikap tersebut merupakan tata krama pergaulan dalam norma kesopanan.',
          wrongHint: 'Ini berkaitan dengan tata krama pergaulan dan budaya hormat.',
        },
        {
          id: 'm5-c4',
          text: 'Menyeberang jalan menggunakan jembatan penyeberangan atau zebra cross saat lampu pejalan kaki hijau.',
          correctCategoryId: 'hukum',
          correctExplanation: 'Benar! Aturan lalu lintas jalan raya diatur secara resmi oleh norma hukum.',
          wrongHint: 'Aturan rambu jalan ditetapkan secara resmi oleh negara.',
        },
        {
          id: 'm5-c5',
          text: 'Mengembalikan kelebihan uang kembalian kepada ibu penjaga kantin.',
          correctCategoryId: 'kesusilaan',
          correctExplanation: 'Tepat! Kejujuran hati nurani menjaga kita agar tidak mengambil hak orang lain.',
          wrongHint: 'Sikap jujur dari suara hati tanpa paksaan aparat.',
        },
        {
          id: 'm5-c6',
          text: 'Tidak mencoret-coret dinding cagar budaya dan fasilitas publik karena dilarang undang-undang.',
          correctCategoryId: 'hukum',
          correctExplanation:
            'Benar! Merusak fasilitas umum memiliki larangan dan sanksi tegas dalam peraturan negara.',
          wrongHint: 'Perhatikan keterangan "dilarang undang-undang" dan perlindungan fasilitas negara.',
        },
        {
          id: 'm5-c7',
          text: 'Mengucap salam dan berterima kasih dengan tutur kata halus kepada pustakawan sekolah.',
          correctCategoryId: 'kesopanan',
          correctExplanation: 'Tepat! Ucapan salam dan tutur kata santun merupakan wujud norma kesopanan.',
          wrongHint: 'Ini adalah tata cara berkomunikasi yang santun dalam pergaulan.',
        },
        {
          id: 'm5-c8',
          text: 'Mendoakan kesembuhan teman dan menjaga toleransi antarumat beragama.',
          correctCategoryId: 'agama',
          correctExplanation: 'Benar! Doa dan toleransi berlandaskan nilai kasih sayang dalam norma agama.',
          wrongHint: 'Berkaitan dengan doa kepada Tuhan dan kerukunan umat beragama.',
        },
      ],
    },
    secondaryActivity: {
      type: 'simulation',
      title: 'Aktivitas 5B: Aksi Nyata di 4 Lingkungan Kehidupan',
      instruction:
        'Tunjukkan sikap terbaikmu pada empat tantangan lingkungan (Keluarga, Sekolah, Masyarakat, dan Berbangsa)!',
      scenarios: [
        {
          id: 'm5-s1',
          environment: '1. Lingkungan Keluarga',
          situation:
            'Orang tuamu sudah menetapkan kesepakatan jam istirahat dan belajar pukul 19.00–20.30. Malam ini ada siaran ulang pertandingan gim favoritmu tepat pada jam belajar.',
          question: 'Sikap patuh norma di keluarga yang sebaiknya kamu lakukan adalah...',
          options: [
            {
              id: 'a',
              label: 'Menyelesaikan tugas belajar sesuai kesepakatan rumah terlebih dahulu, lalu meminta izin istirahat setelahnya.',
              isRecommended: true,
              consequenceTitle: 'Tanggung Jawab & Harmoni Keluarga',
              feedback:
                'Hebat! Menaati kesepakatan di rumah menumbuhkan disiplin dan menjaga kepercayaan orang tua.',
              normInsight: 'Kepatuhan norma dimulai dari hal sederhana di dalam keluarga.',
            },
            {
              id: 'b',
              label: 'Diam-diam bermain gim di balik selimut sambil berpura-pura sudah belajar.',
              isRecommended: false,
              consequenceTitle: 'Melanggar Kesepakatan & Kejujuran',
              feedback:
                'Berpura-pura belajar melanggar aturan rumah sekaligus tidak jujur pada orang tua dan diri sendiri.',
              normInsight: 'Kejujuran dan kepatuhan di keluarga membentuk karakter kuat.',
            },
          ],
        },
        {
          id: 'm5-s2',
          environment: '2. Lingkungan Sekolah',
          situation:
            'Kamu melihat seorang murid baru diejek oleh beberapa siswa karena logat daerahnya berbeda saat berbicara di halaman sekolah.',
          question: 'Tindakan yang mencerminkan kepatuhan norma di sekolah adalah...',
          options: [
            {
              id: 'a',
              label: 'Menegur dengan baik agar menghentikan ejekan, mengajak murid baru bergabung, dan melapor ke guru BK jika perundungan berlanjut.',
              isRecommended: true,
              consequenceTitle: 'Sekolah Aman & Anti-Perundungan',
              feedback:
                'Luar biasa! Kamu menerapkan norma kesopanan, empati kesusilaan, dan tata tertib sekolah anti-perundungan.',
              normInsight: 'Setiap warga sekolah berhak merasa aman dan dihargai martabatnya.',
            },
            {
              id: 'b',
              label: 'Ikut tertawa sebentar lalu pergi supaya tidak dianggap aneh.',
              isRecommended: false,
              consequenceTitle: 'Membiarkan Ketidakadilan',
              feedback:
                'Ikut tertawa membuat korban semakin terluka dan melanggar tata krama serta empati.',
              normInsight: 'Hati nurani mendorong kita membela teman yang diperlakukan tidak adil.',
            },
          ],
        },
        {
          id: 'm5-s3',
          environment: '3. Lingkungan Masyarakat',
          situation:
            'Di akhir pekan, kamu berkumpul bersama teman-teman di pos ronda kompleks. Hari sudah pukul 22.30 malam dan beberapa tetangga lanjut usia sudah beristirahat.',
          question: 'Apa perilaku terbaikmu sebagai anggota masyarakat?',
          options: [
            {
              id: 'a',
              label: 'Mengajak teman-teman mengecilkan suara atau segera pulang agar tidak mengganggu ketenangan warga.',
              isRecommended: true,
              consequenceTitle: 'Menghormati Hak Ketentraman Warga',
              feedback:
                'Tepat! Menjaga ketenangan malam hari menunjukkan kepekaan terhadap norma kesopanan dan aturan warga.',
              normInsight: 'Kebebasan berkumpul selalu dibatasi oleh hak ketenangan orang lain.',
            },
            {
              id: 'b',
              label: 'Tetap memutar musik keras karena pos ronda adalah tempat umum.',
              isRecommended: false,
              consequenceTitle: 'Mengganggu Ketertiban Umum',
              feedback:
                'Meski di ruang umum, mengganggu waktu istirahat warga dapat memicu teguran dan konflik sosial.',
              normInsight: 'Fasilitas umum wajib digunakan dengan tetap menjaga norma setempat.',
            },
          ],
        },
        {
          id: 'm5-s4',
          environment: '4. Kehidupan Berbangsa & Bernegara',
          situation:
            'Di grup obrolan media sosial, beredar sebuah pesan berantai yang menjelekkan kelompok tertentu tanpa sumber berita yang jelas dan mengajak membenci mereka.',
          question: 'Sikap warga negara muda yang patuh terhadap norma hukum dan persatuan adalah...',
          options: [
            {
              id: 'a',
              label: 'Tidak ikut menyebarkan pesan tersebut, memeriksa kebenaran informasi, dan mengingatkan anggota grup agar bijak bermedia sosial.',
              isRecommended: true,
              consequenceTitle: 'Warga Digital Taat Hukum & Persatuan',
              feedback:
                'Tepat sekali! Menyebarkan hoaks atau ujaran kebencian melanggar norma kesusilaan, agama, kesopanan, sekaligus aturan hukum ITE.',
              normInsight: 'Kepatuhan hukum di era digital menjaga persatuan bangsa Indonesia.',
            },
            {
              id: 'b',
              label: 'Langsung meneruskannya ke grup lain supaya terlihat paling cepat tahu berita.',
              isRecommended: false,
              consequenceTitle: 'Berisiko Menyebar Hoaks',
              feedback:
                'Meneruskan berita palsu dan kebencian dapat memecah belah masyarakat dan berkonsekuensi hukum.',
              normInsight: 'Selalu saring sebelum berbagi agar tidak melanggar norma hukum.',
            },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'm5-q1',
        prompt: 'Bagaimana keterkaitan keempat norma (agama, kesusilaan, kesopanan, hukum) dalam kehidupan sehari-hari?',
        options: [
          {
            id: 'a',
            text: 'Keempat norma saling melengkapi untuk mewujudkan kehidupan yang tertib, aman, dan harmonis.',
            isCorrect: true,
            feedback:
              'Benar! Keempat norma bekerja bersama-sama membimbing manusia dari sisi iman, hati nurani, tata krama, hingga kepastian hukum.',
          },
          {
            id: 'b',
            text: 'Siswa cukup memilih salah satu norma saja dan mengabaikan tiga norma lainnya.',
            isCorrect: false,
            feedback:
              'Belum tepat. Semua norma saling menopang sehingga tidak bisa dipisahkan satu sama lain.',
          },
          {
            id: 'c',
            text: 'Norma agama dan kesusilaan hanya berlaku di rumah, sedangkan hukum hanya di pengadilan.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Keempat norma berlaku di mana saja kita berada: di keluarga, sekolah, masyarakat, dan negara.',
          },
        ],
        hint: 'Ingat pesan utama Menara Harmoni Nusantara.',
      },
      {
        id: 'm5-q2',
        contextCase:
          'Setiap pagi sebelum berangkat ke sekolah, Sinta mencium tangan kedua orang tuanya, berdoa agar selamat di perjalanan, mengenakan helm ketika dibonceng ayah, dan menyapa satpam sekolah dengan senyuman.',
        prompt: 'Urutan norma yang tampak dari kebiasaan Sinta tersebut meliputi...',
        options: [
          {
            id: 'a',
            text: 'Norma kesopanan, norma agama, dan norma hukum secara bersamaan.',
            isCorrect: true,
            feedback:
              'Tepat sekali! Mencium tangan dan menyapa satpam mencerminkan kesopanan, berdoa mencerminkan agama, dan memakai helm adalah kepatuhan norma hukum.',
          },
          {
            id: 'b',
            text: 'Hanya norma kesopanan saja karena dilakukan terhadap orang tua dan satpam.',
            isCorrect: false,
            feedback:
              'Perhatikan juga kegiatan berdoa dan mengenakan helm di jalan raya!',
          },
          {
            id: 'c',
            text: 'Hanya norma hukum saja karena terjadi di luar rumah.',
            isCorrect: false,
            feedback:
              'Belum lengkap; ada unsur ibadah doa dan tata krama menghormati orang tua serta satpam.',
          },
        ],
        hint: 'Pecah satu per satu tindakan Sinta: cium tangan/sapa, berdoa, dan pakai helm.',
      },
      {
        id: 'm5-q3',
        prompt: 'Manakah contoh penerapan norma dalam kehidupan berbangsa dan bernegara bagi pelajar SMP?',
        options: [
          {
            id: 'a',
            text: 'Mengikuti upacara bendera dengan tertib, menjaga fasilitas umum, dan patuh aturan lalu lintas.',
            isCorrect: true,
            feedback:
              'Benar! Kedisiplinan upacara, menjaga fasilitas publik, dan taat lalu lintas adalah kontribusi nyata pelajar bagi negara.',
          },
          {
            id: 'b',
            text: 'Memilih berteman hanya dengan siswa yang memiliki hobi dan daerah asal yang sama.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Persatuan bangsa dibangun dengan berteman terbuka tanpa membeda-bedakan latar belakang.',
          },
          {
            id: 'c',
            text: 'Menghindari semua aturan sekolah yang terasa merepotkan.',
            isCorrect: false,
            feedback:
              'Keliru. Kepatuhan terhadap tata tertib sekolah melatih kesadaran hukum sebagai warga negara.',
          },
        ],
        hint: 'Cari tindakan yang mencerminkan cinta tanah air, toleransi, dan kepatuhan aturan publik.',
      },
      {
        id: 'm5-q4',
        contextCase:
          'Di suatu lingkungan perumahan, banyak warga memarkir kendaraan di badan jalan sempit sehingga ambulans kesulitan melintas saat ada keadaan darurat.',
        prompt: 'Solusi paling tepat sesuai prinsip kepatuhan terhadap norma di masyarakat adalah...',
        options: [
          {
            id: 'a',
            text: 'Bermusyawarah menyepakati aturan parkir tertib dan menyediakan akses darurat agar hak keselamatan semua warga terjaga.',
            isCorrect: true,
            feedback:
              'Hebat! Aturan bersama lahir untuk melindungi keselamatan dan keadilan seluruh warga di atas kepentingan pribadi.',
          },
          {
            id: 'b',
            text: 'Membiarkannya karena setiap warga bebas memarkir kendaraan di depan rumahnya.',
            isCorrect: false,
            feedback:
              'Badan jalan adalah fasilitas umum bersama; membiarkannya menghalangi akses darurat melanggar hak keselamatan bersama.',
          },
          {
            id: 'c',
            text: 'Merusak kendaraan warga yang parkir sembarangan secara diam-diam.',
            isCorrect: false,
            feedback:
              'Main hakim sendiri dan merusak barang orang lain justru melanggar norma hukum dan kesusilaan.',
          },
        ],
        hint: 'Ingat bahwa norma disusun melalui musyawarah untuk menjaga kepentingan dan keselamatan bersama.',
      },
      {
        id: 'm5-q5',
        prompt: 'Jika seluruh warga Indonesia membiasakan hidup patuh terhadap empat norma, hasil utama yang terwujud adalah...',
        options: [
          {
            id: 'a',
            text: 'Kehidupan masyarakat yang aman, tertib, rukun, adil, dan bermartabat.',
            isCorrect: true,
            feedback:
              'Sempurna! Itulah tujuan akhir pembelajaran norma dalam Pendidikan Pancasila dan Kewarganegaraan.',
          },
          {
            id: 'b',
            text: 'Hilangnya seluruh perbedaan pendapat karena tidak ada yang berani berbicara.',
            isCorrect: false,
            feedback:
              'Belum tepat. Norma mengatur cara menyampaikan pendapat secara santun dan bertanggung jawab, bukan membungkam pendapat.',
          },
          {
            id: 'c',
            text: 'Masyarakat hanya mengandalkan aparat keamanan tanpa perlu kesadaran pribadi.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Kepatuhan sejati lahir dari kesadaran iman, hati nurani, tata krama, dan ketaatan hukum.',
          },
        ],
        hint: 'Hubungkan dengan tujuan utama MPI Jelajah Norma!',
      },
    ],
    xpReward: 220,
    badgeId: 'badge-misi-5',
  },
];

export const STORYBOARD_SPEC = [
  {
    page: '1. Halaman Pembuka',
    visual: 'Latar dunia pulau 3D interaktif berputar lembut, tipografi judul Jelajah Norma, aksen sky-emerald.',
    activity: 'Siswa mengenal tema petualangan dan klik tombol Mulai Petualangan atau lihat Panduan/Tujuan.',
    feedback: 'Transisi mulus ke pengisian identitas penjelajah tanpa reload halaman.',
  },
  {
    page: '2. Halaman Identitas & Pengenalan',
    visual: 'Kartu profil penjelajah bersama perkenalan karakter pemandu 3D "Nara" dan ringkasan 5 pulau misi.',
    activity: 'Siswa mengisi nama panggilan dan kelas (VII-A s.d VII-H) yang tersimpan otomatis.',
    feedback: 'Sapaan personal aktif di seluruh petualangan dan tercantum di Rekap Hasil Belajar.',
  },
  {
    page: '3. Halaman Petunjuk Penggunaan',
    visual: 'Empat kartu langkah penggunaan mouse, sentuhan layar, mode aksesibilitas 2D, dan sistem poin.',
    activity: 'Siswa memahami cara memutar kamera 3D, mengeklik objek, dan meraih bintang.',
    feedback: 'Tersedia tombol langsung menuju Tujuan Pembelajaran atau Peta Petualangan 3D.',
  },
  {
    page: '4. Halaman Tujuan Pembelajaran',
    visual: 'Enam indikator tujuan pembelajaran terstruktur dari TP 1 hingga TP 6 terhubung ke nomor misi.',
    activity: 'Siswa membaca target kompetensi yang akan dicapai selama permainan.',
    feedback: 'Navigasi langsung ke Peta Petualangan 3D.',
  },
  {
    page: '5. Peta Petualangan 3D',
    visual: 'Dunia pulau 3D stylized cartoon dengan 5 landmark, jembatan, sungai, pepohonan, awan, dan karakter Nara 3D.',
    activity: 'Klik landmark 3D langsung atau pilih lewat dock navigasi bawah; tersedia mode alternatif 2D jika WebGL tidak didukung.',
    feedback: 'Karakter Nara berjalan/melompat ke pulau tujuan, penanda status diperbarui, dan semburan bintang 3D muncul saat selesai.',
  },
  {
    page: '6. Halaman Materi & Aktivitas Misi (1–5)',
    visual: 'Tata letak dua zona: Panggung Diorama 3D Interaktif di kiri + Panel Aktivitas Bertingkat di kanan.',
    activity: 'Tahap 1: Eksplorasi objek 3D -> Tahap 2: Aktivitas (Drag-Drop / Simulasi / Matching) -> Tahap 3: Kuis Kontekstual.',
    feedback: 'Setiap jawaban benar atau salah langsung menampilkan penjelasan konseptual, petunjuk, efek suara opsional, dan animasi Nara.',
  },
  {
    page: '7. Halaman Tantangan & Evaluasi Terpadu',
    visual: 'Tersedia di Misi 5 (Matriks 4 Norma, 4 Simulasi Lingkungan, dan 5 Soal Evaluasi Komprehensif).',
    activity: 'Mengukur pemahaman menyeluruh siswa terhadap 4 norma dan 4 lingkungan kehidupan.',
    feedback: 'Menghitung skor total, jumlah kesalahan, bintang (1–3), dan membuka Lencana Master.',
  },
  {
    page: '8. Halaman Penghargaan & Penutup',
    visual: 'Rekap hasil belajar lengkap: profil siswa, total XP, 15 bintang, 6 lencana pencapaian, refleksi sikap, dan tombol cetak.',
    activity: 'Siswa menuliskan komitmen sikap taat norma dan dapat mencetak/menyimpan rekap atau mengulang misi.',
    feedback: 'Penghargaan terbuka sesuai capaian nyata aktivitas siswa.',
  },
];
