// Edit this file to update the site.
//
// The site has one tab per entry in TABS, shown in this order.
//   kind: "locus" tabs are the loci of theology (numbered on the site);
//         "list" tabs are general reading lists.
// Each tab holds sections (cards); each section holds groups; each group holds items.
// Each item: [author, title, note, rating]
// rating: "g" recommended · "y" optional · "o" hesitant · "r" not recommended · "" unrated
// A work may be listed under more than one tab; the site counts it once.
// A locus with no sections shows as "nothing filed yet".
window.LIBRARY = [
  {
    id: "core",
    title: "Core Reading List",
    kind: "list",
    intro: "Where to begin: the essential theology, history, philosophy and Fathers.",
    sections: [
      {
        title: "Theology & Devotion",
        note: "Works of apologetics are assumed to be read already.",
        groups: [
          { items: [
            ["William Ames", "The Marrow of Theology", "", ""],
            ["William Ames", "Conscience", "", ""],
            ["William Ames", "A Sketch of the Christian's Catechism", "A suggested daily routine: in the morning, read one Bible chapter and one week of the Sketch. At night, read one chapter and a prayer (or more) from Vermigli's Sacred Prayers.", "y"],
            ["Various", "An Ante-Nicene Fathers collection", "Everyone should read the Ante-Nicene Fathers. This goes beyond Irenaeus and Justin.", ""]
          ]}
        ]
      },
      {
        title: "Church History",
        groups: [
          { items: [
            ["Leo D. Davis", "The First Seven Ecumenical Councils", "Get to know the councils first, for many reasons.", ""],
            ["Philip Schaff", "History of the Christian Church", "", ""]
          ]}
        ]
      },
      {
        title: "Philosophy",
        groups: [
          { label: "Logic", items: [
            ["Franco Burgersdijck", "Monitio Logica", "Supplement with Michael Lynch's translation of the larger portion.", ""]
          ]},
          { label: "Physics", items: [
            ["Franco Burgersdijck or Gilbertus Jacchaeus", "Physics", "", ""]
          ]},
          { label: "Metaphysics", items: [
            ["Johann Heinrich Alsted", "Brief Outline of Metaphysics", "", ""]
          ]}
        ]
      },
      {
        title: "Reformed Theologians",
        groups: [
          { items: [
            ["Zacharias Ursinus", "Commentary on the Heidelberg Catechism", "", "g"],
            ["Peter Martyr Vermigli", "Oxford Treatise and Disputation on the Eucharist", "", "g"],
            ["Peter Martyr Vermigli", "Sacred Prayers", "Absolutely yes. Each night, read a Psalm (or a few), read Vermigli's prayer, and pray through it.", "g"],
            ["William Perkins", "A Reformed Catholic", "", "g"],
            ["John Davenant", "On the Death of Christ", "", "g"],
            ["John Owen", "The Death of Death in the Death of Christ", "Worth reading for its popularity and to learn the particularist arguments.", "y"],
            ["George Gillespie", "A Dispute Against the English Popish Ceremonies", "Fine for what it is.", "g"],
            ["John Cosin", "A Scholastical History of the Canon of Scripture", "", "g"],
            ["Richard Muller", "Divine Will and Human Choice", "Read the dogmatics first. Holtzfus is an alternative, though more advanced.", "g"]
          ]}
        ]
      },
      {
        title: "The Fathers",
        groups: [
          { items: [
            ["Justin Martyr", "First and Second Apologies", "", ""],
            ["Irenaeus", "Against Heresies", "", "g"],
            ["Irenaeus", "On the Apostolic Preaching", "", "g"],
            ["Augustine", "City of God", "", "g"],
            ["Augustine", "Enchiridion", "", "g"],
            ["Augustine", "On the Predestination of the Saints", "", "g"],
            ["Augustine", "Against the Fundamental Epistle of Manichaeus", "", "g"],
            ["Augustine", "On Baptism", "", "g"],
            ["Augustine", "Contra Julian", "A great work, but large. Save it for later.", "g"],
            ["Fulgentius", "On the Faith", "", "g"],
            ["Prosper of Aquitaine", "Defences of St. Augustine", "", "g"],
            ["Prosper of Aquitaine", "The Call of All Nations", "", "g"],
            ["John Chrysostom", "Commentary on Galatians", "", "g"],
            ["Gregory of Nyssa", "On Not Three Gods", "", "g"],
            ["Cyril of Jerusalem", "Catechetical Lectures", "", "g"],
            ["Bernard of Clairvaux", "On Grace and Free Will", "A 'Father,' perhaps.", "g"]
          ]}
        ]
      }
    ]
  },
  {
    id: "prolegomena",
    title: "Prolegomena",
    kind: "locus",
    sections: [
      {
        title: "Faith & Reason",
        ref: "Baxter, End of Doctrinal Controversies, ch. 5",
        groups: [
          { label: "Primary", items: [
            ["Johannes Hoornbeeck", "Institutes of Theology", "Ch. 1, §1", ""],
            ["Leonard Rijssen", "Complete Summary", "Ch. 1–2", ""],
            ["Johannes Maccovius", "The False Principles of the Socinians", "", ""],
            ["Francis Turretin", "Institutes of Elenctic Theology", "Vol. I, Topic 1, Q. 8–11", ""],
            ["Herman Venema", "Institutes", "\"Of Reason\" and \"Of Scripture\"", ""],
            ["Gisbertus Voetius", "Select Disputations", "\"On the Use of Reason\"", ""],
            ["Herman Witsius", "An Essay on the Use and Abuse of Reason", "", ""],
            ["Richard Baxter", "Methodus Theologiae", "Elucidations on ch. 1, Q. 3", ""],
            ["Thomas Aquinas", "SCG I.5–6; ST I q.1 a.1; De Veritate q.14 a.2", "", ""]
          ]},
          { label: "Secondary", items: [
            ["—", "The Understanding of Gisbertus Voetius and René Descartes", "", ""],
            ["—", "Richard Baxter and the Mechanical Philosophers", "§3", ""]
          ]}
        ]
      },
      {
        title: "Fundamental Articles",
        ref: "Baxter, End of Doctrinal Controversies, ch. 2",
        groups: [
          { items: [
            ["Richard Baxter", "A Christian Directory", "Q. 138", ""],
            ["Herman Witsius", "Sacred Dissertations", "Dissertation 2", ""],
            ["J. H. Heidegger", "Dissertation on the Foundation of Salvation", "", ""],
            ["Gisbertus Voetius", "Jesuit Skepticism; On Fundamental Articles and Errors", "", ""],
            ["Samuel Rutherford", "Examination of Arminianism", "On Fundamentals", ""],
            ["Samuel Rutherford", "A Free Disputation Against Pretended Liberty of Conscience", "Ch. 5–10", ""],
            ["Daniel Waterland", "A Discourse of Fundamentals", "", ""],
            ["Bernhardinus De Moor", "On Religion", "§§6–20", ""]
          ]}
        ]
      }
    ]
  },
  {
    id: "scripture",
    title: "Scripture",
    kind: "locus",
    sections: [
      {
        title: "Scripture: Judge & Interpreter",
        ref: "Baxter, End of Doctrinal Controversies, ch. 1",
        groups: [
          { label: "Interpretation", items: [
            ["Amandus Polanus", "The Canon and Principle of Scripture", "", ""],
            ["Louis Le Blanc", "On the Plenitude of Scripture", "", ""],
            ["Andrew Willet", "Synopsis Papismi", "\"The Interpretation of Scripture\"", ""],
            ["Edward Leigh", "A Systeme or Body of Divinity", "Ch. 9", ""],
            ["Marcus Friedrich Wendelin", "The Adjuncts of Sacred Scripture", "Part 2", ""],
            ["J. H. Hottinger", "On the Infallible Interpreter of Sacred Scripture", "", ""]
          ]},
          { label: "Judge of controversies", items: [
            ["Johannes Maccovius", "Who Is the Judge of Controversies?", "", ""],
            ["Johannes Hoornbeeck", "Institutes of Theology", "Ch. 2, §22", ""],
            ["Samuel Rutherford", "Examination of Arminianism", "Ch. 1", ""],
            ["Samuel Maresius", "Sylloge", "Judge of Controversies", ""],
            ["Pierre Du Moulin", "Sedan Theses", "Judge of Controversies, pts. 1–3", ""],
            ["Bernhardinus De Moor", "Commentary on Marck", "Ch. 2, §§39–43", ""],
            ["Gisbertus Voetius", "The Rule of Faith", "", ""],
            ["Edward Stillingfleet", "A Rational Account", "Pt. III, ch. 1–3", ""],
            ["Edward Stillingfleet", "The Council of Trent Examin'd and Disprov'd", "§I", ""],
            ["Richard Baxter", "A Key for Catholicks", "Ch. 10–15", ""],
            ["—", "The Princeton Theological Review", "", ""]
          ]},
          { label: "Against Roman skepticism", items: [
            ["Jean La Placette", "Of the Incurable Scepticism of the Church of Rome", "", ""],
            ["William Jenkyn", "The Blind Guide, or the Doting Doctor", "", ""],
            ["John Owen", "The Reason of Faith", "", ""]
          ]}
        ]
      },
      {
        title: "The Canon of Scripture",
        groups: [
          { label: "Start here", items: [
            ["Stephen Dempster", "Canons on the Right and Canons on the Left", "The best introduction overall.", "g"],
            ["Klein, Blomberg & Hubbard", "Introduction to Biblical Interpretation", "Pp. 165–172. An excellent introduction to the modern OT canon debates.", "g"],
            ["Lee Martin McDonald", "The Biblical Canon · The Canon Debate · The Formation of the Biblical Canon · and others", "The strongest author, though not always helpful for the Protestant arguments on the Apocrypha.", ""]
          ]},
          { label: "Older histories", items: [
            ["John Cosin", "A Scholastical History of the Canon", "", ""],
            ["Louis Ellies Du Pin", "A Compleat History of the Canon", "", ""],
            ["Eduard Reuss", "History of the Canon of the Holy Scriptures", "", ""],
            ["Gerrit Wildeboer", "The Origin of the Canon of the Old Testament", "", ""],
            ["W. H. Daubney", "The Use of the Apocrypha in the Christian Church", "", ""],
            ["Archibald Alexander", "The Canon of the Old and New Testaments Ascertained", "", ""],
            ["—", "History of the New Testament Canon (Brewer)", "", ""]
          ]},
          { label: "Modern scholarship", items: [
            ["Roger Beckwith", "The Old Testament Canon of the New Testament Church", "", ""],
            ["E. Earle Ellis", "The Old Testament in Early Christianity", "", ""],
            ["F. F. Bruce", "The Canon of Scripture", "", ""],
            ["Timothy Lim", "The Formation of the Jewish Canon", "", ""],
            ["John Barton", "The Old Testament", "", ""],
            ["Stephen Chapman", "The Law and the Prophets", "", ""],
            ["William Dever", "What Did the Biblical Writers Know?", "", ""],
            ["Sid Leiman", "The Canon and Masorah of the Hebrew Bible", "", ""],
            ["—", "The Origins of the Canon of the Hebrew Bible (Widow)", "", ""],
            ["Alma Brodersen", "The Beginnings of the Biblical Canon", "", ""],
            ["Martin Hengel", "The Septuagint as Christian Scripture", "", ""],
            ["Eugene Ulrich", "The Dead Sea Scrolls and the Origins of the Bible", "", ""],
            ["Glenny & Lockett", "Canon Formation", "", ""],
            ["Peter Zaman", "Bible and Canon", "", ""],
            ["Leiden Institute", "Canonization and Decanonization", "", ""]
          ]},
          { label: "Jamnia & the rabbinic canon", items: [
            ["Jack P. Lewis", "What Do We Mean by Jabneh?", "", ""],
            ["Jack P. Lewis", "Jamnia After Forty Years", "", ""],
            ["David Kraemer", "The Formation of Rabbinic Canon", "", ""],
            ["Michael Broyde", "The Defilement of the Hands", "", ""],
            ["Bernard Levinson", "You Must Not Add Anything to What I Command You", "", ""],
            ["Greg Goswell", "Making Theological Sense", "", ""]
          ]},
          { label: "Cessation of prophecy", items: [
            ["—", "On the Question of the \"Cessation of Prophecy\" (Siebeck)", "", ""],
            ["Rebecca Gray", "Prophetic Figures in Late Second Temple Jewish Palestine", "", ""],
            ["D. N. DeJong", "A Prophet Like Moses", "", ""],
            ["Abraham Heschel", "Prophetic Inspiration After the Prophets", "", ""],
            ["Benjamin Sommer", "Did Prophecy Cease? Evaluating a Reevaluation", "", ""],
            ["Frederick Greenspahn", "Why Prophecy Ceased", "", ""],
            ["Steve Mason", "Prophecy in Roman Judaea", "", ""],
            ["—", "Did Sirach See Himself as a Prophet? (Piwowar)", "", ""]
          ]},
          { label: "The canon in the Fathers", items: [
            ["Edmon Gallagher", "Hebrew Scripture in Patristic Biblical Theory", "", ""],
            ["Robert Hill", "Reading the Old Testament in Antioch", "", ""],
            ["James Ernest", "The Bible in Athanasius of Alexandria", "", ""],
            ["R. P. C. Hanson", "Origen's Doctrine of Tradition", "", ""]
          ]},
          { label: "Roman Catholic", items: [
            ["Gary Michuta", "The Case for the Deuterocanon", "", ""]
          ]}
        ]
      }
    ]
  },
  {
    id: "god",
    title: "God: Essence, Names, Attributes",
    kind: "locus",
    sections: [
      {
        title: "The Doctrine of God",
        ref: "Baxter, End of Doctrinal Controversies, ch. 3–4",
        groups: [
          { label: "Simplicity & divine operations", items: [
            ["Martin Becanus", "On Simplicity", "Pts. 1–2", ""],
            ["John Davenant", "Determinations", "Q. 24", ""],
            ["Johannes Hoornbeeck", "Institutes of Theology", "Ch. 3, §25", ""],
            ["Gisbertus Voetius", "On Simplicity", "", ""]
          ]},
          { label: "God's intellect & will", items: [
            ["Johann Heinrich Alsted", "On the Intellect and Will of God", "Nosferatu translation", ""],
            ["Edward Leigh", "A Systeme or Body of Divinity", "Bk. 2, ch. 7", ""],
            ["Herman Venema", "Institutes", "Ch. 6, pp. 155–160", ""],
            ["Heinrich Heppe", "Reformed Dogmatics", "Ch. 5, §§18–36", ""]
          ]}
        ]
      }
    ]
  },
  {
    id: "trinity",
    title: "Trinity",
    kind: "locus",
    sections: [
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["Gregory of Nyssa", "On Not Three Gods", "", "g"]
          ]}
        ]
      }
    ]
  },
  {
    id: "decrees",
    title: "Decrees & Predestination",
    kind: "locus",
    sections: [
      {
        title: "Decrees",
        ref: "Baxter, End of Doctrinal Controversies, ch. 3–4",
        groups: [
          { items: [
            ["Marcus Friedrich Wendelin", "Compendium", "Ch. 3", ""],
            ["Edward Leigh", "A Systeme or Body of Divinity", "Bk. 3, ch. 1–2", ""],
            ["Johann Heinrich Alsted", "Scholastic-Didactic Theology", "Ch. 4–5", ""],
            ["Leonard Rijssen", "Complete Summary", "Ch. 5", ""],
            ["Petrus van Mastricht", "Theoretical-Practical Theology", "Vol. 3, ch. 1", ""],
            ["Heinrich Heppe", "Reformed Dogmatics", "Ch. 7", ""],
            ["Gisbertus Voetius", "Syllabus", "\"Of the Decrees\"", ""],
            ["Herman Venema", "Institutes", "Ch. 15–16", ""],
            ["Bernhardinus De Moor", "Commentary on Marck", "Decrees", ""]
          ]}
        ]
      },
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["Augustine", "On the Predestination of the Saints", "", "g"],
            ["Prosper of Aquitaine", "Defences of St. Augustine", "", "g"]
          ]}
        ]
      }
    ]
  },
  {
    id: "creation",
    title: "Creation",
    kind: "locus",
    sections: []
  },
  {
    id: "providence",
    title: "Providence",
    kind: "locus",
    sections: [
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["Richard Muller", "Divine Will and Human Choice", "Read the dogmatics first. Holtzfus is an alternative, though more advanced.", "g"]
          ]}
        ]
      }
    ]
  },
  {
    id: "angels",
    title: "Angels",
    kind: "locus",
    sections: []
  },
  {
    id: "man",
    title: "Man & the Image of God",
    kind: "locus",
    sections: []
  },
  {
    id: "covenant-of-works",
    title: "Covenant of Works",
    kind: "locus",
    sections: []
  },
  {
    id: "sin",
    title: "Sin",
    kind: "locus",
    sections: [
      {
        title: "Concupiscence",
        groups: [
          { label: "Philosophical background", items: [
            ["Franco Burgersdijck", "Philosophical works", "Start here as a complete beginner.", ""],
            ["Gilbertus Jacchaeus", "Philosophical works", "", ""],
            ["Johann Adam Scherzer", "Philosophical works", "", ""]
          ]},
          { label: "Theological", items: [
            ["Samuel Ward", "Determinations", "", ""],
            ["John Davenant", "Determinations", "", ""]
          ]}
        ]
      },
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["Augustine", "Contra Julian", "A great work, but large. Save it for later.", "g"]
          ]}
        ]
      }
    ]
  },
  {
    id: "covenant-of-grace",
    title: "Covenant of Grace & Its Administrations",
    kind: "locus",
    sections: []
  },
  {
    id: "law",
    title: "Law: Decalogue, Ritual, Judicial",
    kind: "locus",
    sections: [
      {
        title: "Images & the Second Commandment",
        note: "See also the Reformed at large on the second commandment, and practical works on prayer.",
        groups: [
          { label: "Essential", items: [
            ["Francis Turretin", "Institutes of Elenctic Theology", "", "g"],
            ["Wilhelmus à Brakel", "The Christian's Reasonable Service", "", "g"],
            ["Petrus van Mastricht", "Gangrene", "", "g"]
          ]},
          { label: "Further", items: [
            ["André Rivet", "On Genesis and Exodus", "", ""],
            ["John Calvin", "Institutes", "", ""],
            ["Daniel Chamier", "Panstratia", "", ""],
            ["William Ames", "Bellarmine Enervated", "Vol. 2", ""],
            ["Pierre Du Moulin", "Sedan Theses", "", ""],
            ["Moïse Amyraut", "Saumur Theses", "", ""],
            ["Antonius Walaeus", "Enchiridion; Loci Communes", "", ""],
            ["Heinrich Alting", "Loci Communes", "", ""],
            ["Marcus Friedrich Wendelin", "Exercises for Theology", "Vol. 2, against Gerhard", ""],
            ["Johannes Maccovius", "Loci Communes", "1658, Arnoldi ed.", ""],
            ["Samuel Maresius", "System", "1673", ""],
            ["John Forbes", "Instructiones Historico-Theologicae", "Vol. 1, Bk. 2", ""],
            ["Jean Daillé", "On Images", "", ""],
            ["Jacques Basnage", "History of the Church", "", ""],
            ["—", "Anatomy (Masson)", "", ""],
            ["Friedrich Spanheim", "History of Images", "", ""]
          ]},
          { label: "On mental images", items: [
            ["J. C. Dannhauer", "On the Decalogue", "Especially helpful.", "g"],
            ["Johann Adam Osiander", "Moral Theology", "Especially helpful.", "g"]
          ]}
        ]
      },
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["William Ames", "Conscience", "", ""]
          ]}
        ]
      }
    ]
  },
  {
    id: "person-of-christ",
    title: "Person of Christ",
    kind: "locus",
    sections: [
      {
        title: "The Communication of Attributes",
        groups: [
          { label: "Secondary", items: [
            ["Richard Cross", "Communicatio Idiomatum", "", ""],
            ["Richard Cross", "Christology and Metaphysics in the Seventeenth Century", "", ""]
          ]},
          { label: "Primary", items: [
            ["Gisbertus Voetius", "De Potentia Dei", "Select Disputations 1", ""],
            ["Johannes Combach", "On the Communication of Attributes; against Hesselbein", "", ""],
            ["Heinrich Gutberleth", "Against Fink", "", ""],
            ["Rudolph Goclenius", "Against Buscher", "", ""],
            ["Lambert Daneau", "Against Chemnitz", "", ""],
            ["J. L. Fabricius", "On the Person of Christ", "", ""],
            ["Theodor Zwinger", "Disputation on the Communication of Attributes", "", ""],
            ["Samuel Strimesius", "On the Person of Christ", "", ""],
            ["C. M. Pfaff", "Institutiones Theologiae Dogmaticae et Moralis", "", ""]
          ]}
        ]
      }
    ]
  },
  {
    id: "states-of-christ",
    title: "States of Christ",
    kind: "locus",
    sections: []
  },
  {
    id: "offices",
    title: "Offices & Satisfaction",
    kind: "locus",
    sections: [
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["John Davenant", "On the Death of Christ", "", "g"],
            ["John Owen", "The Death of Death in the Death of Christ", "Worth reading for its popularity and to learn the particularist arguments.", "y"]
          ]}
        ]
      }
    ]
  },
  {
    id: "calling",
    title: "Calling",
    kind: "locus",
    sections: [
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["Prosper of Aquitaine", "The Call of All Nations", "", "g"],
            ["Bernard of Clairvaux", "On Grace and Free Will", "A 'Father,' perhaps.", "g"]
          ]}
        ]
      }
    ]
  },
  {
    id: "faith",
    title: "Faith",
    kind: "locus",
    sections: []
  },
  {
    id: "justification",
    title: "Justification",
    kind: "locus",
    sections: []
  },
  {
    id: "adoption",
    title: "Adoption",
    kind: "locus",
    sections: []
  },
  {
    id: "sanctification",
    title: "Sanctification & Good Works",
    kind: "locus",
    sections: []
  },
  {
    id: "perseverance",
    title: "Perseverance",
    kind: "locus",
    sections: []
  },
  {
    id: "worship",
    title: "Worship",
    kind: "locus",
    sections: [
      {
        title: "Liturgy",
        groups: [
          { items: [
            ["Gisbertus Voetius", "Politica Ecclesiastica", "Vol. 1, Pt. 1, Bk. 2, Tract 1; on litanies, Select Disputations 3", ""],
            ["J. H. Heidegger", "Corpus Theologiae", "Vol. 2, Locus 25", ""],
            ["Benedictus Aretius", "Theological Problems", "On the liturgy", ""],
            ["Johannes Hoornbeeck", "Summa Controversiarum", "On the Greeks", ""]
          ]}
        ]
      },
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["George Gillespie", "A Dispute Against the English Popish Ceremonies", "Fine for what it is.", "g"],
            ["Peter Martyr Vermigli", "Sacred Prayers", "Absolutely yes. Each night, read a Psalm (or a few), read Vermigli's prayer, and pray through it.", "g"]
          ]}
        ]
      }
    ]
  },
  {
    id: "church",
    title: "Church, Government & Discipline",
    kind: "locus",
    sections: [
      {
        title: "Celibacy & the Inquisition",
        groups: [
          { label: "Clerical celibacy", items: [
            ["Henry Wharton", "A Treatise of the Celibacy of the Clergy", "1688", ""],
            ["Earl Evelyn Sperry", "An Outline of the History of Clerical Celibacy", "1905", ""],
            ["Henry Charles Lea", "History of Sacerdotal Celibacy", "1907; 1932 4th ed.", ""],
            ["Helen Parish", "Clerical Celibacy in the West, c.1100–1700", "2016", ""]
          ]},
          { label: "Inquisition", items: [
            ["Henry Charles Lea", "A History of the Inquisition of the Middle Ages", "1888", ""]
          ]}
        ]
      }
    ]
  },
  {
    id: "sacraments",
    title: "Sacraments",
    kind: "locus",
    sections: [
      {
        title: "The Sacraments",
        groups: [
          { label: "General", items: [
            ["Maxwell E. Johnson", "The Rites of Christian Initiation", "2007", ""],
            ["Paul Maria Baumgarten", "Henry Charles Lea's Historical Writings", "1909", ""]
          ]},
          { label: "Confirmation", items: [
            ["William Jackson", "The History of Confirmation", "1877", ""],
            ["James Field Spalding", "The Ordinance of Confirmation", "1880", ""]
          ]},
          { label: "Penance & confession", items: [
            ["Charles de Lasteyrie", "The History of Auricular Confession", "1848, 2 vols.", ""],
            ["Henry Charles Lea", "A History of Auricular Confession and Indulgences in the Latin Church", "1896, 3 vols.", ""],
            ["Gerhard Rauschen", "Eucharist and Penance in the First Six Centuries", "1913", ""],
            ["Oscar D. Watkins", "A History of Penance", "1920, 2 vols.", ""],
            ["Joseph Pohle", "The Sacraments: Penance", "1920", ""],
            ["Sarah Hamilton", "The Practice of Penance, 900–1050", "2001", ""],
            ["—", "A New History of Penance", "2008", ""],
            ["C. M. Roberts", "A Treatise on the History of Confession", "2013", ""]
          ]},
          { label: "Extreme unction & matrimony", items: [
            ["Adrian Jerome Kilker", "Extreme Unction", "1926", ""],
            ["Oscar D. Watkins", "Holy Matrimony", "1895", ""]
          ]},
          { label: "Communion in one kind: Protestant", items: [
            ["John Scudamore", "Notitia Eucharistica", "Pt. I, ch. 9. Consult this first. The whole book is good.", "g"],
            ["Daniel Featley", "The Grand Sacrilege of the Church of Rome", "", ""],
            ["Edward Leigh", "A Systeme or Body of Divinity", "Bk. 8, ch. 9", ""],
            ["William Payne", "A Discourse of the Communion in One Kind", "Answers Bossuet", ""]
          ]},
          { label: "Communion in one kind: Roman Catholic", items: [
            ["John Brerely / Lawrence Anderton", "The Lyturgie of the Masse; The Triple Cord", "Triple Cord, ch. 22", ""],
            ["J.-B. Bossuet", "A Treatise of Communion Under Both Kinds", "", ""],
            ["John O'Brien", "A History of the Mass", "Ch. 29", ""],
            ["Emmanuel Doronzo", "Communion in One Kind", "Kevin's translation", ""]
          ]},
          { label: "Communion in one kind: modern", items: [
            ["—", "A Companion to the Hussites", "Pt. 2, the Utraquist sections", ""],
            ["—", "The Debate on Communion under Both Species at Trent (Ratajczak)", "", ""]
          ]}
        ]
      },
      {
        title: "From the Core Reading List",
        groups: [
          { items: [
            ["Peter Martyr Vermigli", "Oxford Treatise and Disputation on the Eucharist", "", "g"],
            ["Augustine", "On Baptism", "", "g"]
          ]}
        ]
      }
    ]
  },
  {
    id: "last-things",
    title: "Last Things",
    kind: "locus",
    sections: [
      {
        title: "Purgatory, Indulgences & Satisfaction",
        groups: [
          { label: "Reformed & Lutheran", items: [
            ["William Perkins", "On Satisfaction and Purgatory", "", ""],
            ["Francis Turretin", "On Purgatory and Penance", "", ""],
            ["James Ussher", "Answer to a Jesuit; on Purgatory and Prayer for the Dead", "", ""],
            ["Peter Martyr Vermigli", "Common Places", "Purgatory", ""],
            ["Martin Chemnitz", "On Purgatory and Penance", "", ""],
            ["David Blondel", "On the Sibyls", "", ""],
            ["Andrew Willet", "Synopsis Papismi", "Vols. 2, 4, 6, 8, 9", ""],
            ["Pierre Du Moulin", "Buckler; Novelty of Popery; Catholicke Faith; Waters of Siloe", "", ""],
            ["William Guild", "Ignis Fatuus", "", ""],
            ["—", "Limbo-mastix", "", ""]
          ]},
          { label: "Anglican & Puritan", items: [
            ["Jeremy Taylor", "The Second Part of the Dissuasive from Popery", "", ""],
            ["George Forbes", "On Purgatory", "", ""],
            ["Thomas Morton", "The Encounter Against M. Parsons", "Ch. 11", ""],
            ["Edward Stillingfleet", "A Rational Account", "The Fathers on purgatory", ""],
            ["Daniel Brevint", "Saul and Samuel at Endor", "Ch. 10", ""],
            ["Andrew Sall", "True Catholic and Apostolic Faith", "", ""],
            ["—", "Morning Exercises at Cripplegate", "", ""],
            ["—", "Popery Not Founded on Scripture", "", ""],
            ["—", "Variations of Popery", "1655", ""],
            ["—", "Purgatory Proved Contrary to Catholick Tradition", "", ""],
            ["—", "The Popish Doctrine of Purgatory Repugnant", "", ""]
          ]},
          { label: "Nineteenth century", items: [
            ["Philip Shuttleworth", "Lectures on the Creed of Pope Pius IV", "", ""],
            ["Orger", "Parochial Lectures", "Lecture XX", ""],
            ["Charles Collette", "Novelties of Romanism; Dr. Wiseman's Popish Literary Blunders; Saint Augustine", "", ""],
            ["—", "Letters to N. Wiseman on the Errors of Romanism", "", ""],
            ["—", "The Difficulties of Romanism", "", ""],
            ["—", "Remarks on Mr. Newman's Doctrine of Purgatory", "", ""],
            ["—", "Is Healthy Reunion Possible?", "", ""],
            ["William John Hall", "Purgatory", "", ""],
            ["Robert Girdlestone", "Purgatory", "", ""],
            ["—", "Beards, Azymes, Purgatory", "", ""],
            ["—", "A Critical History of the Doctrine of a Future Life", "", ""],
            ["—", "The Present Testimony", "No. XII", ""]
          ]},
          { label: "Exegesis", items: [
            ["Samuel Ward", "Theologicall Questions", "On Matt 3:11–12, 5:25–26, 12:31–32", ""]
          ]},
          { label: "Modern scholarship", items: [
            ["Jacques Le Goff", "The Birth of Purgatory", "", ""],
            ["—", "Heaven's Purge", "", ""],
            ["—", "Cambridge Companion to Augustine's City of God", "\"End of the Body\"", ""],
            ["—", "From Augustine to Gregory the Great", "", ""],
            ["—", "The Citation of Latin Authorities at the Council of Florence", "", ""],
            ["—", "The Debate over the Patristic Texts on Purgatory at Ferrara-Florence", "", ""]
          ]},
          { label: "Indulgences & Jubilee", items: [
            ["Brown", "The History of the Indulgence", "", ""],
            ["—", "The Venal Indulgences and Pardons", "", ""],
            ["Herbert Thurston", "The Holy Year of Jubilee", "1900", ""]
          ]},
          { label: "Roman Catholic", items: [
            ["Robert Bellarmine", "On Purgatory; On Indulgences", "", ""],
            ["Francisco Suárez", "On Purgatory", "", ""],
            ["Francis de Sales", "On Purgatory", "", ""],
            ["Ludwig Ott", "Fundamentals of Catholic Dogma", "Purgatory, Indulgences", ""],
            ["Daniel Rock", "Hierurgia", "", ""],
            ["F. C. Husenbeth", "Faberism Exposed and Refuted", "", ""],
            ["Lawrence Anderton", "On Purgatory and Indulgences", "", ""]
          ]}
        ]
      }
    ]
  },
  {
    id: "cautions",
    title: "Cautions & Open Questions",
    kind: "list",
    intro: "Works to approach with care, entries still to be identified, and suggestions not yet filed.",
    sections: [
      {
        title: "Cautions",
        groups: [
          { label: "Hesitant", items: [
            ["J. Gresham Machen", "Christianity and Liberalism", "Unread by the reviewer, who assumes it is weak.", "o"],
            ["Cyril of Alexandria", "Commentary on John", "It's alright, but Gomarus on John is more profitable.", "o"],
            ["John Cosin", "The History of Popish Transubstantiation", "Better books exist.", "o"]
          ]},
          { label: "Not recommended", items: [
            ["Martin Luther", "The Bondage of the Will", "", "r"],
            ["Martin Luther", "On Christian Freedom", "", "r"],
            ["Martin Luther", "Commentary on Galatians", "Say no to antinomianism.", "r"],
            ["Eusebius", "Church History", "", "r"],
            ["Alphonsus Liguori", "The Glories of Mary", "", "r"],
            ["C. S. Lewis", "Mere Christianity", "Just read Baxter.", "r"],
            ["Tertullian", "Against Marcion", "", "r"],
            ["Origen", "Against Celsus", "", "r"],
            ["Jonathan Edwards", "Sinners in the Hands of an Angry God", "", "r"],
            ["Jonathan Edwards", "Freedom of the Will", "", "r"],
            ["Martin Chemnitz", "Examination of the Council of Trent", "Read Perkins' Reformed Catholic first.", "r"],
            ["—", "Homilies of Roman Chrysostom", "", "r"],
            ["Pseudo-Dionysius", "Works", "", "r"],
            ["Thomas Watson", "A Body of Divinity", "Read Ames instead.", "r"],
            ["Theodore Beza", "Christian Questions and Answers", "Too long if both parts are read. Your time is better spent elsewhere.", "r"]
          ]}
        ]
      },
      {
        title: "To Clarify",
        groups: [
          { items: [
            ["John Calvin", "Institutes", "Only some parts are worth reading.", ""],
            ["Samuel Rutherford", "Lex, Rex", "", ""],
            ["—", "On the Christ Is One", "Unclear. Possibly Cyril of Alexandria, On the Unity of Christ.", ""],
            ["—", "Ecclesiastical Institutes", "Possibly Mosheim.", ""]
          ]}
        ]
      },
      {
        title: "Unplaced",
        note: "Suggested additions to an unnamed \"third\" topic. They still need filing under the right locus.",
        groups: [
          { items: [
            ["Paul Voet", "", "", ""],
            ["Rudolph Goclenius", "", "", ""],
            ["Richard Baxter", "Methodus Theologiae", "", ""]
          ]}
        ]
      }
    ]
  }
];
