import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  User,
  Grid,
  LogOut,
  Play,
  AlertCircle,
  BookOpen,
  Shield,
  GraduationCap,
  XCircle,
  HelpCircle,
} from 'lucide-react';

// ==========================================
// ⚙️ CONFIGURATION SECTION
// ==========================================
// CHANGE THIS ID TO SWITCH COURSES for different deployments
// Options: 'psy205', 'psy209', 'psy263'
const ACTIVE_COURSE_ID = 'psy263';

// ==========================================
// 🎨 THEME CONFIGURATION
// ==========================================
const COURSE_THEMES = {
  psy205: {
    gradient: 'from-violet-700 via-purple-600 to-indigo-700',
    bgLight: 'bg-violet-50',
    textDark: 'text-violet-900',
    textLight: 'text-violet-600',
    border: 'border-violet-200',
    optionActive: 'border-violet-600 bg-violet-50 ring-1 ring-violet-600',
    iconActive: 'border-violet-600 bg-violet-600 text-white',
    navAnswered: 'bg-violet-100 border-violet-300 text-violet-800 font-bold',
    bullet: 'bg-violet-500',
    submitBtn: 'bg-violet-700 hover:bg-violet-800',
    resultText: 'text-violet-700',
    idCardBg: 'bg-violet-100',
    idCardIcon: 'text-violet-600',
    borderActive: 'border-violet-500',
  },
  psy209: {
    gradient: 'from-teal-700 via-emerald-600 to-cyan-700',
    bgLight: 'bg-emerald-50',
    textDark: 'text-emerald-900',
    textLight: 'text-emerald-600',
    border: 'border-emerald-200',
    optionActive: 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600',
    iconActive: 'border-emerald-600 bg-emerald-600 text-white',
    navAnswered: 'bg-emerald-100 border-emerald-300 text-emerald-800 font-bold',
    bullet: 'bg-emerald-500',
    submitBtn: 'bg-emerald-700 hover:bg-emerald-800',
    resultText: 'text-emerald-700',
    idCardBg: 'bg-emerald-100',
    idCardIcon: 'text-emerald-600',
    borderActive: 'border-emerald-500',
  },
  psy263: {
    gradient: 'from-slate-800 via-gray-900 to-red-900',
    bgLight: 'bg-gray-50',
    textDark: 'text-gray-900',
    textLight: 'text-gray-600',
    border: 'border-gray-300',
    optionActive: 'border-red-700 bg-red-50 ring-1 ring-red-700',
    iconActive: 'border-red-700 bg-red-700 text-white',
    navAnswered: 'bg-gray-800 border-gray-900 text-white font-bold',
    bullet: 'bg-red-600',
    submitBtn: 'bg-gray-900 hover:bg-black',
    resultText: 'text-gray-800',
    idCardBg: 'bg-gray-200',
    idCardIcon: 'text-gray-700',
    borderActive: 'border-gray-800',
  },
};

// ==========================================
// DATA COMPRESSION HELPER
// ==========================================
const expandQuestions = (compressedData) => {
  return compressedData.map((q) => ({
    id: q[0],
    question: q[1],
    options: q[2],
    correctAnswer: q[3],
    explanation: q[4],
  }));
};

// ==========================================
// QUESTION BANKS
// ==========================================

const PSY205_RAW = [
  [
    1,
    "The term 'Psychology' is derived from two Greek words: 'Psyche' and 'Logos'. What do they mean?",
    [
      'Mind and Study',
      'Soul and Science',
      'Brain and Logic',
      'Behavior and Art',
    ],
    1,
    "Psyche means 'Soul' and Logos means 'Science'.",
  ],
  [
    2,
    'Which developmental principle states that growth proceeds from the head to the foot?',
    [
      'Proximodistal Law',
      'Cephalocaudal Law',
      'Maturation Law',
      'Integration Law',
    ],
    1,
    "Cephalocaudal means 'head to tail'.",
  ],
  [
    3,
    'Wilhelm Wundt established the first psychological laboratory in Leipzig, Germany in which year?',
    ['1859', '1900', '1879', '1897'],
    2,
    'Psychology got scientific status in 1879.',
  ],
  [
    4,
    "What is 'Biological Age' determined by?",
    [
      'Years since birth',
      'Social norms',
      'How quickly the body is aging',
      'Cognitive capacity',
    ],
    2,
    'Biological age refers to how quickly the body is aging based on health and genetics.',
  ],
  [
    5,
    "The 'Nature' side of the Nature/Nurture debate emphasizes:",
    ['Environment', 'Heredity/Genetics', 'Education', 'Parenting'],
    1,
    'Nature refers to heredity and genetic factors.',
  ],
  [
    6,
    'According to Hurlock, Developmental Psychology is the _____ study of the development of organism.',
    ['Phylogenetic', 'Ontogenetic', 'Sociogenetic', 'Epigenetic'],
    1,
    'Hurlock defined it as the ontogenetic study of development.',
  ],
  [
    7,
    "The 'Proximodistal Law' implies development proceeds from:",
    [
      'Head to Toe',
      'Toe to Head',
      'Center/Trunk to Extremities',
      'Extremities to Center',
    ],
    2,
    'Proximodistal means from the center of the body outward.',
  ],
  [
    8,
    'Social age is based on:',
    [
      'Physical health',
      'Adaptive capacity',
      'Social norms and expectations',
      'Years since birth',
    ],
    2,
    'Social age refers to social norms/expectations for a specific age group.',
  ],
  [
    9,
    'Which research method involves studying the same group of people over a long period?',
    ['Cross-sectional', 'Longitudinal', 'Experimental', 'Case Study'],
    1,
    'Longitudinal research studies the same individuals over time.',
  ],
  [
    10,
    'Discontinuous development theories are often called:',
    ['Flow theories', 'Stage theories', 'Cycle theories', 'Linear theories'],
    1,
    'Stage theories assume development happens in distinct steps.',
  ],
  [
    11,
    "In Freud's Psychosexual theory, the 'Oedipus Complex' occurs during which stage?",
    ['Anal Stage', 'Phallic Stage', 'Latency Stage', 'Genital Stage'],
    1,
    'The Phallic Stage (3-6 years) is when the Oedipus complex occurs.',
  ],
  [
    12,
    'According to Erik Erikson, the psychosocial crisis faced during adolescence (12-18 years) is:',
    [
      'Industry vs. Inferiority',
      'Trust vs. Mistrust',
      'Identity vs. Role Confusion',
      'Intimacy vs. Isolation',
    ],
    2,
    'Adolescents search for a sense of self and personal identity.',
  ],
  [
    13,
    "Which theorist proposed the 'Ecological Systems Theory'?",
    ['Lev Vygotsky', 'Jean Piaget', 'Urie Bronfenbrenner', 'B.F. Skinner'],
    2,
    'Bronfenbrenner developed the Ecological Systems Theory.',
  ],
  [
    14,
    "In Piaget's theory, the stage where children begin to think logically about concrete events (7-11 years) is:",
    [
      'Sensorimotor',
      'Preoperational',
      'Concrete Operational',
      'Formal Operational',
    ],
    2,
    'Concrete Operational is marked by logical thinking about real objects.',
  ],
  [
    15,
    "Vygotsky's concept of the difference between what a child can do alone and with help is:",
    [
      'Scaffolding',
      'Zone of Proximal Development',
      'Private Speech',
      'Social Learning',
    ],
    1,
    'ZPD is the gap between independent ability and potential ability.',
  ],
  [
    16,
    "In Freud's structural model, the 'Id' operates on the:",
    [
      'Reality Principle',
      'Morality Principle',
      'Pleasure Principle',
      'Social Principle',
    ],
    2,
    'The Id is driven by the pleasure principle.',
  ],
  [
    17,
    "The 'Superego' represents:",
    [
      'Basic instincts',
      'Rational thought',
      'Conscience and Morality',
      'Sexual drives',
    ],
    2,
    'The Superego is the moral conscience.',
  ],
  [
    18,
    "Which Erikson stage corresponds to Freud's Oral stage?",
    [
      'Trust vs Mistrust',
      'Autonomy vs Shame',
      'Initiative vs Guilt',
      'Identity vs Confusion',
    ],
    0,
    'Trust vs Mistrust occurs in infancy (0-1 year).',
  ],
  [
    19,
    "Piaget's 'Object Permanence' is developed in which stage?",
    [
      'Sensorimotor',
      'Preoperational',
      'Concrete Operational',
      'Formal Operational',
    ],
    0,
    'Object permanence is a key achievement of the Sensorimotor stage.',
  ],
  [
    20,
    "Thinking that is focused on oneself and excludes others' viewpoints is called:",
    ['Animism', 'Egocentrism', 'Conservation', 'Abstract thinking'],
    1,
    "Egocentrism is seeing the world only from one's own perspective.",
  ],
  [
    21,
    "The 'Microsystem' in Bronfenbrenner's theory includes:",
    [
      'Cultural values',
      'School and Family',
      'Government policies',
      'Historical events',
    ],
    1,
    'Microsystem is the immediate environment (family, school, peers).',
  ],
  [
    22,
    "Freud's 'Anal Stage' focuses on:",
    ['Eating', 'Toilet Training', 'Genital stimulation', 'Social skills'],
    1,
    'The Anal stage (1.5-3 years) focuses on bowel and bladder control.',
  ],
  [
    23,
    "Erikson's stage for young adulthood is:",
    [
      'Intimacy vs Isolation',
      'Generativity vs Stagnation',
      'Integrity vs Despair',
      'Identity vs Role Confusion',
    ],
    0,
    'Young adults need to form intimate, loving relationships.',
  ],
  [
    24,
    "Assimilation in Piaget's theory means:",
    [
      'Changing schemas',
      'Fitting new info into existing schemas',
      'Ignoring new info',
      'Forgetting old info',
    ],
    1,
    'Assimilation is using an existing schema to deal with a new object.',
  ],
  [
    25,
    "Accommodation in Piaget's theory means:",
    [
      'Fitting new info into existing schemas',
      'Adjusting schemas to fit new information',
      'Memorizing facts',
      'Rejecting new ideas',
    ],
    1,
    'Accommodation happens when the existing schema (knowledge) does not work, and needs to be changed.',
  ],
  [
    26,
    'Trisomy 21 is also known as:',
    ['Turner Syndrome', 'Klinefelter Syndrome', 'Down Syndrome', 'Sickle Cell'],
    2,
    'Trisomy 21 causes Down Syndrome.',
  ],
  [
    27,
    'The period of prenatal development from the 9th week until birth is:',
    ['Germinal Period', 'Embryonic Period', 'Fetal Period', 'Zygotic Period'],
    2,
    'The Fetal period lasts from the 9th week until birth.',
  ],
  [
    28,
    'Which teratogen is the leading preventable cause of intellectual disabilities?',
    ['Tobacco', 'Alcohol', 'Caffeine', 'Stress'],
    1,
    'Alcohol consumption can lead to Fetal Alcohol Spectrum Disorders (FASD).',
  ],
  [
    29,
    "Hurlock refers to 'Late Childhood' (6-11 years) as:",
    [
      'The Gang Age',
      'The Toy Age',
      'The Exploratory Age',
      'The Questioning Age',
    ],
    0,
    'It is called the Gang Age due to the importance of peer groups.',
  ],
  [
    30,
    "Who described adolescence as a period of 'Storm and Stress'?",
    ['Sigmund Freud', 'G. Stanley Hall', 'Jean Piaget', 'Erik Erikson'],
    1,
    "G. Stanley Hall coined the term 'Storm and Stress'.",
  ],
  [
    31,
    'Turner Syndrome (XO) affects which gender?',
    ['Males', 'Females', 'Both', 'Neither'],
    1,
    'Turner syndrome affects females (XO chromosome pattern).',
  ],
  [
    32,
    'Which cell division process results in two genetically identical daughter cells?',
    ['Meiosis', 'Mitosis', 'Osmosis', 'Fertilization'],
    1,
    'Mitosis results in identical cells.',
  ],
  [
    33,
    'Gametes (sperm or ova) are formed through:',
    ['Mitosis', 'Meiosis', 'Replication', 'Cloning'],
    1,
    'Meiosis produces gametes with half the chromosomes.',
  ],
  [
    34,
    'A fertilized egg is called a:',
    ['Embryo', 'Fetus', 'Zygote', 'Blastocyst'],
    2,
    'Conception results in a Zygote.',
  ],
  [
    35,
    'Which pair represents a male chromosomal pattern?',
    ['XX', 'XY', 'YY', 'XO'],
    1,
    'XY results in a male child.',
  ],
  [
    36,
    'Klinefelter syndrome is represented by:',
    ['XO', 'XXX', 'XXY', 'XYY'],
    2,
    'Klinefelter syndrome affects males with an extra X (XXY).',
  ],
  [
    37,
    'The age of viability (survival outside womb) is reached around:',
    ['12 weeks', '24 weeks', '30 weeks', '36 weeks'],
    1,
    '24 weeks is generally considered the age of viability.',
  ],
  [
    38,
    'Neonatal period refers to the first _____ of life.',
    ['2 years', '2 weeks/months', '6 months', '1 year'],
    1,
    'Neonatal usually refers to the first 2-4 weeks.',
  ],
  [
    39,
    'Puberty is triggered by:',
    ['Diet', 'Hormones', 'Exercise', 'Sleep'],
    1,
    'Hormones trigger the physical changes of puberty.',
  ],
  [
    40,
    'Menarche refers to:',
    [
      'First ejaculation',
      'First menstruation',
      'Growth of pubic hair',
      'Voice deepening',
    ],
    1,
    "Menarche is a girl's first menstruation.",
  ],
  [
    41,
    "The 'Toy Age' refers to:",
    ['Early Childhood', 'Late Childhood', 'Infancy', 'Adolescence'],
    0,
    'Early childhood (2-6 years) is often called the Toy Age.',
  ],
  [
    42,
    'Which is a secondary sexual characteristic in males?',
    [
      'Production of sperm',
      'Growth of facial hair',
      'Testes growth',
      'Penis growth',
    ],
    1,
    'Facial hair is a visible secondary characteristic.',
  ],
  [
    43,
    "The 'Germinal Period' lasts for:",
    ['First 2 weeks', '2-8 weeks', '9 weeks to birth', 'First 6 months'],
    0,
    'It is the first 2 weeks after conception.',
  ],
  [
    44,
    "The 'Embryonic Period' is critical because:",
    [
      'The baby grows hair',
      'Major organs are forming (Organogenesis)',
      'The baby can hear',
      'The baby opens eyes',
    ],
    1,
    'It is the time of organogenesis, making it highly sensitive to teratogens.',
  ],
  [
    45,
    'Lanugo refers to:',
    [
      'A cheesy substance on skin',
      'Fine hair covering the fetus',
      'The umbilical cord',
      'The placenta',
    ],
    1,
    'Lanugo is the fine, downy hair on a fetus.',
  ],
  [
    46,
    'Vernix caseosa is:',
    [
      'A greasy deposit covering the skin of a baby at birth',
      'A genetic defect',
      'A reflex',
      'A hormone',
    ],
    0,
    "It protects the baby's skin in the womb.",
  ],
  [
    47,
    "Reflexes like 'Rooting' and 'Sucking' are prominent in:",
    ['Adolescence', 'Late Childhood', 'Neonates/Infants', 'Adults'],
    2,
    'These are survival reflexes in newborns.',
  ],
  [
    48,
    "The 'Moro reflex' is also known as:",
    ['Startle reflex', 'Grasp reflex', 'Step reflex', 'Swim reflex'],
    0,
    'It is a response to a sudden loss of support or loud noise.',
  ],
  [
    49,
    'Empty Nest Syndrome occurs in:',
    ['Adolescence', 'Early Adulthood', 'Middle/Late Adulthood', 'Childhood'],
    2,
    'It occurs when children leave home.',
  ],
  [
    50,
    'Gerontology is the study of:',
    ['Genes', 'Aging and older adults', 'Infants', 'Adolescents'],
    1,
    'Gerontology focuses on the aging process.',
  ],
  [
    51,
    'According to Kubler-Ross, the first stage of dying is:',
    ['Anger', 'Bargaining', 'Denial', 'Acceptance'],
    2,
    'The stages are Denial, Anger, Bargaining, Depression, Acceptance.',
  ],
  [
    52,
    'Fluid intelligence (processing speed) tends to _____ with age.',
    ['Increase', 'Decrease', 'Stay the same', 'Double'],
    1,
    'Fluid intelligence typically declines in late adulthood.',
  ],
  [
    53,
    'Crystallized intelligence (knowledge/experience) tends to _____ with age.',
    ['Decrease', 'Increase/Stay stable', 'Disappear', 'Fluctuate'],
    1,
    'Crystallized intelligence often improves or stays stable.',
  ],
  [
    54,
    'Menopause typically occurs in:',
    ['Early Adulthood', 'Middle Adulthood', 'Late Adulthood', 'Adolescence'],
    1,
    'It usually occurs in women in their late 40s or early 50s.',
  ],
  [
    55,
    'Andropause is the male equivalent of:',
    ['Menarche', 'Menopause', 'Puberty', 'Ovulation'],
    1,
    'It involves a gradual decline in testosterone.',
  ],
  [
    56,
    'Sandwich Generation refers to:',
    [
      'People who love sandwiches',
      'Middle-aged adults caring for children and aging parents',
      'Children with many siblings',
      'Grandparents',
    ],
    1,
    'Adults squeezed between the needs of kids and parents.',
  ],
  [
    57,
    'Which is NOT a domain of development?',
    ['Physical', 'Cognitive', 'Psychosocial', 'Financial'],
    3,
    'Financial is not a core developmental domain.',
  ],
  [
    58,
    'Plasticity in development means:',
    [
      'Change is impossible',
      'Capacity for change/malleability',
      'Hardening of arteries',
      'Genetic fixation',
    ],
    1,
    'Plasticity refers to the potential for change.',
  ],
  [
    59,
    'A cohort effect relates to:',
    [
      'Genetic defects',
      'Impact of being born in a specific time period',
      'Random chance',
      'Individual choices',
    ],
    1,
    'A cohort is a group born around the same time.',
  ],
  [
    60,
    "The 'Id' works on the pleasure principle, the 'Ego' works on the:",
    [
      'Moral principle',
      'Reality principle',
      'Idealistic principle',
      'Sexual principle',
    ],
    1,
    'The Ego balances the Id and reality.',
  ],
  [
    61,
    "A 'schema' is:",
    [
      'A mental framework/structure',
      'A type of neuron',
      'A reflex',
      'A chromosome',
    ],
    0,
    'Schemas are mental models used to organize information.',
  ],
  [
    62,
    'Animism (believing inanimate objects have life) is characteristic of:',
    [
      'Sensorimotor',
      'Preoperational',
      'Concrete Operational',
      'Formal Operational',
    ],
    1,
    'Preoperational children often demonstrate animism.',
  ],
  [
    63,
    'Conservation (understanding quantity stays same despite shape change) is achieved in:',
    [
      'Sensorimotor',
      'Preoperational',
      'Concrete Operational',
      'Formal Operational',
    ],
    2,
    'Concrete operational children master conservation.',
  ],
  [
    64,
    'Abstract and hypothetical thinking is the hallmark of:',
    [
      'Sensorimotor',
      'Preoperational',
      'Concrete Operational',
      'Formal Operational',
    ],
    3,
    'Formal operational stage involves abstract logic.',
  ],
  [
    65,
    "The 'Zone of Proximal Development' was proposed by:",
    ['Piaget', 'Freud', 'Vygotsky', 'Skinner'],
    2,
    'Vygotsky emphasized social interaction and ZPD.',
  ],
];

const PSY209_RAW = [
  [
    1,
    'The Biopsychosocial model was developed by:',
    ['Sigmund Freud', 'George L. Engel', 'B.F. Skinner', 'Ivan Pavlov'],
    1,
    'George L. Engel proposed the Biopsychosocial model.',
  ],
  [
    2,
    'Health Psychology is also referred to as:',
    [
      'Behavioral Medicine',
      'Clinical Psychiatry',
      'Forensic Psychology',
      'Neuropsychology',
    ],
    0,
    'It is often referred to as Behavioral Medicine or Medical Psychology.',
  ],
  [
    3,
    'Primary prevention focuses on:',
    [
      'Treating illness',
      'Preventing illness before it occurs',
      'Rehabilitation',
      'Surgery',
    ],
    1,
    'Primary prevention aims to prevent disease onset.',
  ],
  [
    4,
    'Behavioral Health focuses on:',
    ['Treatment', 'Prevention', 'Surgery', 'Pharmacology'],
    1,
    'Behavioral Health focuses on prevention; Behavioral Medicine on treatment.',
  ],
  [
    5,
    "Who is a 'Principal Health Psychologist'?",
    [
      'A student',
      'A leader of health psychology services',
      'A surgeon',
      'A nurse',
    ],
    1,
    'A principal health psychologist leads the service.',
  ],
  [
    6,
    'The World Health Organization (WHO) defines health as:',
    [
      'Absence of disease',
      'A state of complete physical, mental and social well-being',
      'Ability to work',
      'Living a long life',
    ],
    1,
    'Health is not merely the absence of disease.',
  ],
  [
    7,
    'Etiology refers to:',
    [
      'The cure of a disease',
      'The study of causes/origins of disease',
      'The cost of treatment',
      'The symptoms',
    ],
    1,
    'Etiology is the cause or set of causes of a disease.',
  ],
  [
    8,
    'Epidemiology is the study of:',
    [
      'Skin diseases',
      'Frequency, distribution, and causes of disease in populations',
      'Individual patients',
      'Hospital management',
    ],
    1,
    'It studies patterns of disease in populations.',
  ],
  [
    9,
    "In the Health Belief Model, 'Perceived Severity' means:",
    [
      'Risk of getting sick',
      'How serious the condition/consequences are',
      'Benefits of treatment',
      'Barriers to action',
    ],
    1,
    'Perceived severity is the belief about the seriousness of the condition.',
  ],
  [
    10,
    'Which is NOT a stage in the Transtheoretical Model?',
    ['Contemplation', 'Preparation', 'Analysis', 'Maintenance'],
    2,
    'Analysis is not a stage.',
  ],
  [
    11,
    "Perceived Behavioral Control in TPB is similar to Bandura's concept of:",
    ['Self-Esteem', 'Self-Efficacy', 'Self-Actualization', 'Self-Regulation'],
    1,
    'It is conceptually related to Self-Efficacy.',
  ],
  [
    12,
    "The 'Cues to Action' construct belongs to which theory?",
    ['TPB', 'HBM', 'SCT', 'TTM'],
    1,
    'Cues to Action is a construct of the Health Belief Model.',
  ],
  [
    13,
    "In TTM, 'Precontemplation' means:",
    [
      'Ready to change',
      'Thinking about change',
      'Not intending to take action',
      'Relapsed',
    ],
    2,
    "Precontemplation is 'not ready' or unaware of the need to change.",
  ],
  [
    14,
    'Who proposed Social Cognitive Theory?',
    ['Skinner', 'Bandura', 'Pavlov', 'Freud'],
    1,
    'Albert Bandura proposed SCT.',
  ],
  [
    15,
    'Reciprocal Determinism involves the interaction of Behavior, Environment, and:',
    ['Genetics', 'Person/Cognition', 'Fate', 'Society'],
    1,
    'It involves the Person (cognition), Behavior, and Environment.',
  ],
  [
    16,
    'Observational Learning is also known as:',
    ['Modeling', 'Conditioning', 'Shaping', 'Priming'],
    0,
    'Learning by watching others (Modeling).',
  ],
  [
    17,
    'Which level of SEM includes national laws?',
    ['Community', 'Organizational', 'Public Policy', 'Interpersonal'],
    2,
    'Public Policy includes national laws and regulations.',
  ],
  [
    18,
    'The Interpersonal level of the Social Ecological Model includes:',
    ['Laws', 'Family and Friends', 'Self-efficacy', 'Hospitals'],
    1,
    'Interpersonal refers to social networks (family, friends).',
  ],
  [
    19,
    'Subjective Norms are a key component of:',
    [
      'Health Belief Model',
      'Theory of Planned Behavior',
      'Transtheoretical Model',
      'Biomedical Model',
    ],
    1,
    'TPB emphasizes attitudes, subjective norms, and perceived control.',
  ],
  [
    20,
    'Self-Efficacy refers to:',
    [
      'Self-esteem',
      "Belief in one's ability to succeed in a situation",
      'Selfishness',
      'Intelligence',
    ],
    1,
    "Bandura defined it as belief in one's capabilities.",
  ],
  [
    21,
    'Ambient stressors include:',
    [
      'Divorce',
      'Traffic and Pollution',
      'Death of a spouse',
      'Daily arguments',
    ],
    1,
    'Ambient stressors are background environmental factors.',
  ],
  [
    22,
    "The 'Fight or Flight' response involves the release of:",
    ['Insulin', 'Adrenaline and Cortisol', 'Melatonin', 'Dopamine'],
    1,
    'Stress triggers adrenaline and cortisol release.',
  ],
  [
    23,
    'Stress is defined as a:',
    [
      'Physical injury',
      'Feeling of emotional strain/pressure',
      'Mental illness',
      'Virus',
    ],
    1,
    'Stress is a feeling of emotional strain and pressure.',
  ],
  [
    24,
    'Hans Selye is associated with:',
    [
      'GAS (General Adaptation Syndrome)',
      'HBM',
      'Psychoanalysis',
      'Operant Conditioning',
    ],
    0,
    'Selye described the stress response (GAS).',
  ],
  [
    25,
    "Which is a 'Major Life Event' stressor?",
    ['Traffic jam', 'Death of a spouse', 'Lost keys', 'Noisy neighbors'],
    1,
    'Death of a spouse is a major life event.',
  ],
  [
    26,
    'Daily Hassles are:',
    [
      'Rare events',
      'Minor daily annoyances',
      'Catastrophes',
      'Positive events',
    ],
    1,
    'Daily hassles are minor, frequent irritations.',
  ],
  [
    27,
    "The '4 As' of stress management are: Avoid, Alter, Adapt, and:",
    ['Accept', 'Attack', 'Analyze', 'Absorb'],
    0,
    'The 4th A is Accept.',
  ],
  [
    28,
    "Which term describes 'Good Stress'?",
    ['Distress', 'Eustress', 'Mistress', 'Antistress'],
    1,
    'Eustress is positive/beneficial stress.',
  ],
  [
    29,
    'The three stages of GAS are Alarm, Resistance, and:',
    ['Recovery', 'Exhaustion', 'Relapse', 'Growth'],
    1,
    'The final stage is Exhaustion.',
  ],
  [
    30,
    'Cortisol is known as the:',
    ['Sleep hormone', 'Stress hormone', 'Love hormone', 'Hunger hormone'],
    1,
    'Cortisol is the primary stress hormone.',
  ],
  [
    31,
    'Burnout is typically caused by:',
    [
      'Acute stress',
      'Chronic workplace stress',
      'Physical injury',
      'Viral infection',
    ],
    1,
    'Burnout results from prolonged stress.',
  ],
  [
    32,
    'Coping strategies are generally divided into Problem-focused and:',
    ['Money-focused', 'Emotion-focused', 'Future-focused', 'Past-focused'],
    1,
    'Emotion-focused coping manages the emotional distress.',
  ],
  [
    33,
    'Pain dimensions by Melzack and Casey include Sensory, Affective, and:',
    ['Evaluative', 'Cognitive', 'Retentive', 'Physical'],
    1,
    'The third dimension is Cognitive-evaluative.',
  ],
  [
    34,
    'Pain associated with tissue damage is called:',
    ['Neuropathic', 'Nociceptive/Inflammatory', 'Psychogenic', 'Phantom'],
    1,
    'Inflammatory/Nociceptive pain is linked to tissue damage.',
  ],
  [
    35,
    'Chronic pain is pain that lasts:',
    [
      'Less than 24 hours',
      'Long-term (months/years)',
      'Only during injury',
      'Only at night',
    ],
    1,
    'Chronic pain persists long-term.',
  ],
  [
    36,
    'Biofeedback is a technique used for:',
    [
      'Surgery',
      'Gaining control over physiological functions',
      'Prescribing drugs',
      'Diagnosing cancer',
    ],
    1,
    'Biofeedback helps control bodily functions like heart rate.',
  ],
  [
    37,
    'Which drug is an analgesic?',
    ['Antibiotic', 'Paracetamol', 'Insulin', 'Vitamin C'],
    1,
    'Paracetamol is a pain reliever (analgesic).',
  ],
  [
    38,
    'CBT for pain management helps by:',
    [
      'Removing the injury',
      'Changing thoughts/behaviors regarding pain',
      'Numbing the nerves',
      'Sedating the patient',
    ],
    1,
    'CBT addresses the psychological aspects/thoughts about pain.',
  ],
  [
    39,
    'Gate Control Theory of pain suggests:',
    [
      'Pain is always real',
      'A mechanism in the spinal cord gates pain signals',
      'Pain is all in the head',
      'Gates must be closed manually',
    ],
    1,
    "The spinal cord contains a neurological 'gate'.",
  ],
  [
    40,
    'Phantom limb pain is felt in:',
    ['The stomach', 'A missing/amputated limb', 'The head', 'The heart'],
    1,
    'It is pain perceived in a missing limb.',
  ],
  [
    41,
    'Acute pain is:',
    [
      'Long lasting',
      'Short-term and usually resolves with healing',
      'Psychological only',
      'Always mild',
    ],
    1,
    'Acute pain is temporary.',
  ],
  [
    42,
    "Which represents a 'Health Compromising Behavior'?",
    ['Exercise', 'Safe Sex', 'Substance Abuse', 'Healthy Diet'],
    2,
    'Substance abuse undermines health.',
  ],
  [
    43,
    'Synergistic effects of smoking mean:',
    [
      'Smoking cancels out other risks',
      'Smoking multiplies the risk of other factors',
      'Smoking has no effect on other risks',
      'Smoking only affects lungs',
    ],
    1,
    'It enhances (multiplies) the impact of other risk factors.',
  ],
  [
    44,
    'Type A personality is a risk factor for:',
    ['Diabetes', 'Coronary Heart Disease', 'Asthma', 'Cancer'],
    1,
    'Type A (hostility/urgency) is linked to Heart Disease.',
  ],
  [
    45,
    'Tokophobia is the fear of:',
    ['Spiders', 'Childbirth', 'Injections', 'Death'],
    1,
    'Tokophobia is the fear of childbirth.',
  ],
  [
    46,
    'Motivational Interviewing is best described as:',
    [
      'Confrontational',
      'Non-confrontational/Collaborative',
      'Passive',
      'Strict',
    ],
    1,
    'It is a non-confrontational, client-centered method.',
  ],
  [
    47,
    'Adherence refers to:',
    [
      'Agreeing with the doctor',
      'Following medical advice correctly',
      'Paying medical bills',
      'Attending appointments only',
    ],
    1,
    'Adherence is the degree to which a patient follows medical advice.',
  ],
  [
    48,
    'Fetal Alcohol Syndrome (FAS) is caused by:',
    ['Smoking', 'Alcohol consumption during pregnancy', 'Caffeine', 'Stress'],
    1,
    'FAS is caused by maternal alcohol consumption.',
  ],
  [
    49,
    "A 'Day Patient' is one who:",
    [
      'Stays overnight',
      "Uses services but doesn't stay overnight",
      'Is treated at home',
      'Is an emergency case',
    ],
    1,
    'Day patients use hospital services but do not stay overnight.',
  ],
  [
    50,
    'Compliance is best predicted by:',
    [
      'Cost of drugs',
      'Doctor-Patient relationship',
      "Patient's age",
      'Hospital size',
    ],
    1,
    'A positive doctor-patient relationship is a key factor.',
  ],
  [
    51,
    'Alcohol is a risk factor for:',
    ['Cirrhosis', 'Improved memory', 'Weight loss', 'Better sleep'],
    0,
    'Alcohol abuse is linked to liver cirrhosis.',
  ],
  [
    52,
    'Second-hand smoke puts family members at risk for:',
    ['Health disorders', 'Addiction', 'Obesity', 'Diabetes'],
    0,
    'Passive smoking causes health issues in others.',
  ],
  [
    53,
    'Obesity is defined by:',
    ['Weight only', 'Body Mass Index (BMI)', 'Height', 'Appetite'],
    1,
    'BMI is the standard measure.',
  ],
  [
    54,
    "Which is a 'Health Protective Behavior'?",
    ['Speeding', 'Seat belt use', 'Smoking', 'Binge drinking'],
    1,
    'Seat belts protect health/safety.',
  ],
  [
    55,
    'Placebo effect refers to:',
    [
      'Drug side effects',
      'Benefit from an inert substance due to belief',
      'Surgical error',
      'Genetic mutation',
    ],
    1,
    'Improvement due to expectation/belief, not the treatment itself.',
  ],
  [
    56,
    'Psychoneuroimmunology studies the link between:',
    [
      'Mind, Brain, and Immune System',
      'Heart and Lungs',
      'Kidneys and Liver',
      'Muscles and Bones',
    ],
    0,
    'It connects psychology, neurology, and immunology.',
  ],
  [
    57,
    'Which is a barrier to adherence?',
    [
      'Clear instructions',
      'Complex medication regimens',
      'Good doctor rapport',
      'Low cost',
    ],
    1,
    'Complexity makes it harder to follow instructions.',
  ],
  [
    58,
    'Screening (e.g., mammogram) is an example of:',
    [
      'Primary prevention',
      'Secondary prevention',
      'Tertiary prevention',
      'Rehabilitation',
    ],
    1,
    'Secondary prevention detects disease early.',
  ],
  [
    59,
    'Rehabilitation after a stroke is:',
    [
      'Primary prevention',
      'Secondary prevention',
      'Tertiary prevention',
      'None of above',
    ],
    2,
    'Tertiary prevention limits disability/impact.',
  ],
  [
    60,
    "The 'Sick Role' concept was proposed by:",
    ['Parsons', 'Freud', 'Skinner', 'Bandura'],
    0,
    'Talcott Parsons defined the sick role.',
  ],
  [
    61,
    'Munchausen syndrome is:',
    [
      'Fear of hospitals',
      'Faking illness for attention',
      'Fear of doctors',
      'A genetic disease',
    ],
    1,
    'A factitious disorder imposed on self.',
  ],
  [
    62,
    'Hypochondriasis is now often called:',
    ['Illness Anxiety Disorder', 'Panic Disorder', 'Depression', 'OCD'],
    0,
    'Excessive worry about having a serious illness.',
  ],
  [
    63,
    'Palliative care focuses on:',
    ['Cure', 'Relief of symptoms/quality of life', 'Surgery', 'Prevention'],
    1,
    'It focuses on comfort, not cure, often at end of life.',
  ],
  [
    64,
    'Quality of Life (QoL) measures:',
    [
      'Wealth',
      'Overall well-being and life satisfaction',
      'Physical strength',
      'IQ',
    ],
    1,
    'It assesses general well-being.',
  ],
  [
    65,
    "The 'Buffering Hypothesis' relates to:",
    ['Diet', 'Social Support protecting against stress', 'Exercise', 'Sleep'],
    1,
    'Social support buffers the negative effects of stress.',
  ],
];

const PSY263_RAW = [
  [
    1,
    'Criminology is best defined as:',
    [
      'Study of forensics',
      'Scientific study of crime and criminal behavior',
      'Police training',
      'Study of law only',
    ],
    1,
    "It is the scientific study of crime, criminals, and society's reaction.",
  ],
  [
    2,
    'Crime vs Deviance: Which violates formal legal codes?',
    ['Deviance', 'Crime', 'Both', 'Neither'],
    1,
    'Crime violates laws; Deviance violates norms.',
  ],
  [
    3,
    "Durkheim argued crime is 'normal' because:",
    [
      'It defines collective morality',
      'Everyone does it',
      'It is biological',
      'It cannot be stopped',
    ],
    0,
    'Crime is necessary to define the boundaries of morality.',
  ],
  [
    4,
    'Forensic Science differs from Criminology because it:',
    [
      'Studies why crime happens',
      'Uses science to detect/solve crime',
      'Is a social science',
      'Studies victimology',
    ],
    1,
    'Forensics focuses on detection/evidence; Criminology on causation.',
  ],
  [
    5,
    'Penology is the study of:',
    ['The brain', 'Punishment and correction', 'Police tactics', 'Victims'],
    1,
    'Penology studies penal sanctions and punishment.',
  ],
  [
    6,
    'Victimology is the study of:',
    ['Criminals', 'Victims of crime', 'Laws', 'Prisons'],
    1,
    'It is the scientific study of victims.',
  ],
  [
    7,
    'Sin vs Crime: Sin is a violation of:',
    ['Divine/Religious law', 'State law', 'School rules', 'Traffic rules'],
    0,
    'Sin violates religious/moral laws; Crime violates state laws.',
  ],
  [
    8,
    'Mala in se means:',
    [
      'Wrong because prohibited',
      'Wrong in itself',
      'Right actions',
      'Legal actions',
    ],
    1,
    'Acts that are universally considered evil (murder).',
  ],
  [
    9,
    'Mala prohibita means:',
    [
      'Wrong in itself',
      'Wrong because prohibited by law',
      'Natural law',
      'Divine law',
    ],
    1,
    'Acts that are crimes only because the law says so (gambling).',
  ],
  [
    10,
    "The 'Dark Figure' of crime refers to:",
    [
      'Night crimes',
      'Unreported/Undetected crimes',
      'Serious crimes',
      'Violent crimes',
    ],
    1,
    'Crimes not reported to the police.',
  ],
  [
    11,
    'The Classical School (Beccaria) focuses on:',
    ['Free will and Hedonism', 'Genetics', 'Poverty', 'Psychology'],
    0,
    'Classical school assumes rational free will and pleasure/pain calculation.',
  ],
  [
    12,
    'Lombroso is the father of:',
    [
      'Classical School',
      'Positivist/Biological School',
      'Chicago School',
      'Marxist School',
    ],
    1,
    "Lombroso proposed the 'born criminal' (biological) theory.",
  ],
  [
    13,
    'The Utilitarian Principle states:',
    [
      'An eye for an eye',
      'Greatest happiness for the greatest number',
      'Zero tolerance',
      'Rehabilitation for all',
    ],
    1,
    "Bentham's principle focuses on maximizing societal happiness.",
  ],
  [
    14,
    'Marxist Criminology links crime to:',
    ['Genetics', 'Capitalism/Economic structure', 'Bad parenting', 'Free will'],
    1,
    'It links crime to the political economy and class struggle.',
  ],
  [
    15,
    "Who proposed the 'Differential Association' theory?",
    ['Lombroso', 'Sutherland', 'Hirschi', 'Merton'],
    1,
    'Sutherland proposed Differential Association (learned behavior).',
  ],
  [
    16,
    'Anomie (Normlessness) was introduced by:',
    ['Marx', 'Durkheim', 'Freud', 'Skinner'],
    1,
    'Durkheim introduced the concept of Anomie.',
  ],
  [
    17,
    "The 'Id', 'Ego', and 'Superego' are concepts from:",
    ['Biological theory', 'Psychoanalysis', 'Sociology', 'Economics'],
    1,
    "They are central to Freud's Psychoanalysis.",
  ],
  [
    18,
    'Somatotyping (Body types) was proposed by:',
    ['Kretschmer/Sheldon', 'Sutherland', 'Beccaria', 'Bentham'],
    0,
    'Kretschmer linked body types (asthenic, etc.) to crime.',
  ],
  [
    19,
    'The XYY theory suggests crime is linked to:',
    ['Poverty', 'Chromosomal abnormality', 'Bad friends', 'Video games'],
    1,
    "The 'Supermale' theory links XYY chromosomes to aggression.",
  ],
  [
    20,
    'Neo-Classical school introduced:',
    ['Free will', 'Mitigating/Extenuating circumstances', 'Atavism', 'Anomie'],
    1,
    'It modified Classical theory to account for age, mental state, etc.',
  ],
  [
    21,
    'Labeling Theory focuses on:',
    [
      'Biological traits',
      'How society labels acts/people as deviant',
      'Economic class',
      'Free will',
    ],
    1,
    'It argues that labeling creates criminals (Self-fulfilling prophecy).',
  ],
  [
    22,
    'Routine Activities Theory requires: Motivated offender, Suitable target, and:',
    ['A weapon', 'Absence of capable guardian', 'A getaway car', 'Night time'],
    1,
    'The triangle of crime requires lack of guardianship.',
  ],
  [
    23,
    "Social Bond Theory (Hirschi) suggests people don't commit crime because of:",
    [
      'Fear',
      'Attachment, Commitment, Involvement, Belief',
      'Money',
      'Religion',
    ],
    1,
    'Strong social bonds prevent deviance.',
  ],
  [
    24,
    'Broken Windows Theory suggests:',
    [
      'Windows are expensive',
      'Minor disorder leads to serious crime',
      'Burglars break windows',
      'Police should ignore petty crime',
    ],
    1,
    'Visible signs of disorder encourage further crime.',
  ],
  [
    25,
    'Strain Theory (Merton) argues crime results from:',
    ['Gap between goals and means', 'Bad genes', 'Learning', 'Labels'],
    0,
    "Strain occurs when society's goals cannot be met by legitimate means.",
  ],
  [
    26,
    'A Felony is punishable by:',
    ['< 6 months', 'Death or 3+ years', 'Fine only', 'Community service'],
    1,
    'Felony is a serious crime (death or 3+ years).',
  ],
  [
    27,
    'White-collar crime was defined by:',
    ['Lombroso', 'Sutherland', 'Durkheim', 'Freud'],
    1,
    'Edwin Sutherland defined white-collar crime.',
  ],
  [
    28,
    'Victimless crimes include:',
    ['Robbery', 'Prostitution/Gambling', 'Assault', 'Fraud'],
    1,
    'Victimless crimes have no complaining victim (e.g., vice crimes).',
  ],
  [
    29,
    'Racketeering is associated with:',
    [
      'Juvenile Delinquency',
      'Organized Crime',
      'Petty Theft',
      'Passion Crimes',
    ],
    1,
    'Racketeering is a hallmark of Organized Crime.',
  ],
  [
    30,
    'Status offenses are illegal only for:',
    ['Adults', 'Children', 'Men', 'Women'],
    1,
    'Status offenses (truancy) apply only to minors.',
  ],
  [
    31,
    'Blue-collar crime is typically committed by:',
    ['Upper class', 'Working/Lower class', 'Corporations', 'Politicians'],
    1,
    'Blue-collar crime refers to crimes by the working class.',
  ],
  [
    32,
    'Vandalism is an example of:',
    [
      'Violent crime',
      'Juvenile Delinquency',
      'White-collar crime',
      'Victimless crime',
    ],
    1,
    'Vandalism is a common form of juvenile delinquency.',
  ],
  [
    33,
    'A Misdemeanor is punishable by:',
    ['Death', 'Life imprisonment', 'Less than 3 years', 'No punishment'],
    2,
    'Misdemeanors are less severe than felonies.',
  ],
  [
    34,
    "Which is a 'Property Crime'?",
    ['Rape', 'Burglary', 'Assault', 'Drug use'],
    1,
    'Burglary is a crime against property.',
  ],
  [
    35,
    'Cybercrime involves:',
    [
      'Street theft',
      'Computer/Internet related offenses',
      'Drug trafficking',
      'Assault',
    ],
    1,
    'Crimes committed using digital networks.',
  ],
  [
    36,
    'Hate crimes are motivated by:',
    [
      'Greed',
      'Bias against a group (race, religion, etc.)',
      'Jealousy',
      'Hunger',
    ],
    1,
    'Targeting victims based on identity.',
  ],
  [
    37,
    'Treason is a crime against:',
    ['An individual', 'The State/Government', 'A corporation', 'Nature'],
    1,
    "Betrayal of one's country.",
  ],
  [
    38,
    'Embezzlement is:',
    [
      'Robbery',
      "Theft of funds placed in one's trust",
      'Shop-lifting',
      'Burglary',
    ],
    1,
    'Misappropriation of trusted funds (White collar).',
  ],
  [
    39,
    'Arson is:',
    [
      'Flooding',
      'Intentional burning of property',
      'Breaking windows',
      'Theft',
    ],
    1,
    'Malicious burning.',
  ],
  [
    40,
    'Parens Patriae means:',
    ['Parental rights', 'State as parent', 'Child labor', 'Family court'],
    1,
    'The state acts as the guardian/parent of the child.',
  ],
  [
    41,
    "The 'Gate-keeper' of the CJS is:",
    ['Prison', 'Court', 'Police', 'Public'],
    2,
    'Police control entry into the justice system.',
  ],
  [
    42,
    'Precipitative Victims:',
    [
      'Are innocent',
      'Contribute/provoke their victimization',
      'Are children',
      'Are elderly',
    ],
    1,
    'They actively precipitate or provoke the crime.',
  ],
  [
    43,
    "A 'Criminal by Adjudication' is one who:",
    [
      'Has committed a crime',
      'Has been convicted by a court',
      'Is suspected',
      'Is innocent',
    ],
    1,
    'Adjudication means they have been formally convicted.',
  ],
  [
    44,
    "The 'Gang Age' generally refers to:",
    ['Early childhood', 'Late childhood/Adolescence', 'Adulthood', 'Infancy'],
    1,
    'Late childhood/early adolescence is the peak gang age.',
  ],
  [
    45,
    'Recidivism refers to:',
    ['First offense', 'Repeat offending', 'Rehabilitation', 'Probation'],
    1,
    'Recidivism is the tendency to re-offend.',
  ],
  [
    46,
    'Which is NOT a function of the Police?',
    [
      'Apprehending offenders',
      'Sentencing offenders',
      'Detecting crime',
      'Maintaining order',
    ],
    1,
    'Sentencing is the function of the Courts.',
  ],
  [
    47,
    'Probation is:',
    [
      'Jail time',
      'A suspended sentence with supervision',
      'Capital punishment',
      'A fine',
    ],
    1,
    'Probation allows offenders to stay in community under supervision.',
  ],
  [
    48,
    'Parole is:',
    ['Early release from prison', 'A fine', 'House arrest', 'A warning'],
    0,
    'Parole is conditional release before sentence expires.',
  ],
  [
    49,
    "Which victim type is 'Biologically Weak'?",
    ['The aged/children', 'Politicians', 'The wealthy', 'Gang members'],
    0,
    'Biologically weak victims include the elderly, children, or infirm.',
  ],
  [
    50,
    'Political victims suffer due to:',
    ['Poverty', 'Opposition to ruling power', 'Bad luck', 'Street crime'],
    1,
    'Political victims are targeted for their beliefs/opposition.',
  ],
  [
    51,
    'Retribution as a goal of punishment means:',
    ['Rehab', 'Revenge/Just deserts', 'Deterrence', 'Incapacitation'],
    1,
    'Punishment should match the crime (Eye for an eye).',
  ],
  [
    52,
    'Deterrence aims to:',
    [
      'Cure the offender',
      'Prevent future crime through fear of punishment',
      'Avenge the victim',
      'Lock them up',
    ],
    1,
    'Discouraging crime via threat.',
  ],
  [
    53,
    'Incapacitation involves:',
    [
      'Teaching skills',
      'Removing the offender from society (Prison)',
      'Fining',
      'Warning',
    ],
    1,
    'Preventing crime by physical restraint.',
  ],
  [
    54,
    'Rehabilitation focuses on:',
    ['Punishment', 'Treating/Reforming the offender', 'Execution', 'Shaming'],
    1,
    'Curing the underlying cause.',
  ],
  [
    55,
    'Restorative Justice focuses on:',
    [
      'The State',
      ' repairing harm to victim and community',
      'Prison profits',
      'Speedy trials',
    ],
    1,
    'Reconciling offender, victim, and community.',
  ],
  [
    56,
    "The 'Age of Criminal Responsibility' is:",
    [
      'The age a child can be legally charged',
      '18 everywhere',
      '21 everywhere',
      'Birth',
    ],
    0,
    'It varies by country, but is the minimum age for prosecution.',
  ],
  [
    57,
    "Which is a 'Status Offense'?",
    ['Truancy', 'Murder', 'Theft', 'Assault'],
    0,
    'Truancy is only a crime for minors.',
  ],
  [
    58,
    'Capital Punishment is:',
    ['Fines', 'Death Penalty', 'Prison', 'Probation'],
    1,
    'Execution.',
  ],
  [
    59,
    'Corporal Punishment involves:',
    ['Money', 'Physical pain/beating', 'Jail', 'Community service'],
    1,
    'Physical punishment.',
  ],
  [
    60,
    'The adversarial system involves:',
    [
      'One judge investigating',
      'Prosecution vs Defense',
      'Police judging',
      'Victim sentencing',
    ],
    1,
    'Two opposing sides arguing before a judge/jury.',
  ],
  [
    61,
    "A 'Plea Bargain' is:",
    [
      'A trial',
      'Agreement to plead guilty for lesser sentence',
      'A not guilty plea',
      'A bribe',
    ],
    1,
    'Trading a guilty plea for leniency.',
  ],
  [
    62,
    'Mens Rea refers to:',
    ['Guilty Act', 'Guilty Mind/Intent', 'The evidence', 'The victim'],
    1,
    'Criminal intent.',
  ],
  [
    63,
    'Actus Reus refers to:',
    ['Guilty Act', 'Guilty Mind', 'The Judge', 'The Jury'],
    0,
    'The criminal act itself.',
  ],
  [
    64,
    'Strict Liability crimes do not require:',
    ['Actus Reus', 'Mens Rea (Intent)', 'Evidence', 'A victim'],
    1,
    'You are guilty regardless of intent (e.g., speeding).',
  ],
  [
    65,
    "What is 'Atavism'?",
    [
      'Modern behavior',
      'Evolutionary throwback',
      'Learned behavior',
      'Future evolution',
    ],
    1,
    "Lombroso's term for primitive traits in criminals.",
  ],
];

const COURSE_DATA = {
  psy205: {
    code: 'PSY 205',
    title: 'Developmental Psychology I',
    questions: expandQuestions(PSY205_RAW),
  },
  psy209: {
    code: 'PSY 209',
    title: 'Health Psychology',
    questions: expandQuestions(PSY209_RAW),
  },
  psy263: {
    code: 'PSY 263',
    title: 'Criminology & Juvenile Delinquency',
    questions: expandQuestions(PSY263_RAW),
  },
};

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// ==========================================
// COMPONENT LOGIC
// ==========================================

export default function App() {
  const [activeScreen, setActiveScreen] = useState('login');
  const [userData, setUserData] = useState({ name: '', matric: '' });
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isExamOver, setIsExamOver] = useState(false);

  // Load Active Course
  const course = COURSE_DATA[ACTIVE_COURSE_ID];
  const theme = COURSE_THEMES[ACTIVE_COURSE_ID];

  // Constants
  const QUESTIONS_PER_SESSION = 35;
  const TIME_LIMIT_MINUTES = 25;
  const MARKS_PER_QUESTION = 2;

  useEffect(() => {
    let interval = null;
    if (activeScreen === 'quiz' && timeLeft > 0 && !isExamOver) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            finishExam();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeScreen, timeLeft, isExamOver]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (userData.name.trim() !== '') {
      setActiveScreen('instructions');
    }
  };

  const startQuiz = () => {
    const allQuestions = course.questions;
    const limit = Math.min(allQuestions.length, QUESTIONS_PER_SESSION);
    const shuffled = shuffleArray(allQuestions);
    const selected = shuffled.slice(0, limit);

    setSessionQuestions(selected);
    setActiveScreen('quiz');
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setTimeLeft(TIME_LIMIT_MINUTES * 60);
    setIsExamOver(false);
  };

  const handleOptionSelect = (optionIndex) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex,
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < sessionQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const finishExam = () => {
    setIsExamOver(true);
    setActiveScreen('results');
  };

  const calculateScore = () => {
    let correctCount = 0;
    sessionQuestions.forEach((q, index) => {
      if (userAnswers[index] === q.correctAnswer) {
        correctCount++;
      }
    });
    return correctCount * MARKS_PER_QUESTION;
  };

  const resetSession = () => {
    setActiveScreen('login');
    setUserData({ name: '', matric: '' });
    setUserAnswers({});
    setSessionQuestions([]);
    setIsExamOver(false);
  };

  const retakeExam = () => {
    startQuiz();
  };

  // --- LOGIN SCREEN ---
  if (activeScreen === 'login') {
    return (
      <div
        className={`min-h-screen bg-gradient-to-br ${theme.gradient} flex items-center justify-center p-4 font-sans relative`}
      >
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>

        <div className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden transform transition-all border border-white/20 z-10">
          <div
            className={`p-8 text-center relative overflow-hidden bg-gradient-to-r ${theme.gradient}`}
          >
            <div className="relative z-10">
              <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-md ring-1 ring-white/30 shadow-lg">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight drop-shadow-sm">
                {course.code}
              </h1>
              <p className="text-white/90 text-sm font-medium mt-2 tracking-widest uppercase">
                Official CBT Portal
              </p>
            </div>
          </div>

          <div className="p-8 bg-white">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label
                  className={`text-xs font-bold ${theme.textDark} uppercase tracking-wider ml-1`}
                >
                  Candidate Name
                </label>
                <div className="relative group">
                  <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
                  <input
                    type="text"
                    required
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${theme.border} rounded-xl focus:ring-2 ${theme.focusRing} outline-none transition-all placeholder:text-slate-400 font-medium text-slate-700`}
                    placeholder="Surname Firstname"
                    value={userData.name}
                    onChange={(e) =>
                      setUserData({ ...userData, name: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  className={`text-xs font-bold ${theme.textDark} uppercase tracking-wider ml-1`}
                >
                  Matric Number
                </label>
                <div className="relative group">
                  <Grid className="absolute left-3 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
                  <input
                    type="text"
                    required
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${theme.border} rounded-xl focus:ring-2 ${theme.focusRing} outline-none transition-all placeholder:text-slate-400 font-medium text-slate-700`}
                    placeholder="e.g. 19/0000"
                    value={userData.matric}
                    onChange={(e) =>
                      setUserData({ ...userData, matric: e.target.value })
                    }
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`w-full py-4 px-4 ${theme.submitBtn} text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group`}
              >
                Enter Examination Hall
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
          <div className="px-8 pb-6 text-center bg-slate-50 border-t border-slate-100 pt-4">
            <p className="text-xs text-slate-400 flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>{' '}
              System Secure • v3.0
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- INSTRUCTIONS SCREEN ---
  if (activeScreen === 'instructions') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative font-sans">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]"></div>

        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden relative z-10">
          <div className="bg-white border-b border-slate-100 p-8 flex justify-between items-center">
            <div>
              <h2 className={`text-2xl font-bold ${theme.textDark}`}>
                Examination Guidelines
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Please read carefully before proceeding
              </p>
            </div>
            <div
              className={`${theme.bgLight} ${theme.textDark} px-4 py-2 rounded-lg font-bold text-sm border ${theme.border}`}
            >
              {course.code}
            </div>
          </div>

          <div className="p-8 space-y-6">
            {/* ID Card Visual */}
            <div
              className={`flex items-start gap-4 p-5 ${theme.bgLight} rounded-xl border ${theme.border} relative overflow-hidden`}
            >
              <div
                className={`absolute top-0 right-0 w-20 h-20 ${theme.idCardBg} rounded-full blur-2xl`}
              ></div>
              <div className="w-16 h-16 bg-white rounded-lg border-2 border-white shadow-sm flex items-center justify-center shrink-0">
                <User className={`w-8 h-8 ${theme.idCardIcon}`} />
              </div>
              <div className="space-y-1 z-10">
                <p className={`font-bold ${theme.textDark} text-lg`}>
                  {userData.name}
                </p>
                <p
                  className={`${theme.textLight} text-sm font-mono bg-white/50 inline-block px-2 py-0.5 rounded`}
                >
                  {userData.matric || 'NO MATRIC'}
                </p>
                <p className="text-slate-500 text-xs mt-1">
                  Candidate Verified •{' '}
                  <span className="text-green-600 font-bold">Ready</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center hover:bg-white transition-colors">
                <div className="font-black text-3xl text-slate-800 mb-1">
                  {QUESTIONS_PER_SESSION}
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Questions
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center hover:bg-white transition-colors">
                <div className="font-black text-3xl text-slate-800 mb-1">
                  {TIME_LIMIT_MINUTES}
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Minutes
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center hover:bg-white transition-colors">
                <div className="font-black text-3xl text-slate-800 mb-1">
                  {MARKS_PER_QUESTION}
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Marks/Q
                </div>
              </div>
            </div>

            <ul className="space-y-3 text-slate-600 text-sm pl-2">
              <li className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${theme.bullet}`}></div>
                The timer starts automatically once you click start.
              </li>
              <li className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${theme.bullet}`}></div>
                Ensure you have a stable internet connection.
              </li>
              <li className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${theme.bullet}`}></div>
                <span className="font-bold text-red-500">
                  Do not refresh
                </span>{' '}
                the page during the exam.
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 p-8 border-t border-slate-100 flex justify-end">
            <button
              onClick={startQuiz}
              className={`py-3.5 px-8 ${theme.submitBtn} text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center gap-2 group hover:opacity-90`}
            >
              Start Examination
              <Play
                size={18}
                className="text-white/80 group-hover:text-white transition-colors"
              />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- QUIZ SCREEN ---
  if (activeScreen === 'quiz' && sessionQuestions.length > 0) {
    const question = sessionQuestions[currentQuestionIndex];
    const totalQuestions = sessionQuestions.length;
    const timerUrgent = timeLeft < 120;

    return (
      <div className="min-h-screen bg-slate-100 flex flex-col font-sans select-none">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 h-16 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <div
              className={`w-10 h-10 bg-gradient-to-br ${theme.gradient} rounded-lg flex items-center justify-center text-white shadow-lg`}
            >
              <BookOpen size={20} />
            </div>
            <div>
              <h1 className="font-bold text-slate-800 text-sm md:text-base hidden md:block">
                {course.title}
              </h1>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span
                  className={`${theme.bgLight} px-2 py-0.5 rounded ${theme.textDark} border ${theme.border}`}
                >
                  {course.code}
                </span>
                <span>•</span>
                <span>CBT Portal</span>
              </div>
            </div>
          </div>

          <div
            className={`flex items-center gap-3 px-4 py-2 rounded-lg font-mono text-xl font-bold border transition-colors ${
              timerUrgent
                ? 'bg-red-50 text-red-600 border-red-200 animate-pulse'
                : 'bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            <Clock
              size={20}
              className={timerUrgent ? 'text-red-500' : 'text-slate-400'}
            />
            {formatTime(timeLeft)}
          </div>
        </div>

        {/* Candidate Bar */}
        <div className="bg-slate-800 text-slate-300 px-4 md:px-8 py-3 flex justify-between items-center text-xs font-medium border-t border-slate-700 shadow-inner">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <User size={14} className="text-slate-400" />
              <span className="uppercase tracking-wider">{userData.name}</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Grid size={14} className="text-slate-400" />
              <span className="uppercase tracking-wider font-mono">
                {userData.matric}
              </span>
            </div>
          </div>
          <button
            onClick={finishExam}
            className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/50 px-4 py-1.5 rounded-lg text-xs font-bold transition-all"
          >
            Finish Attempt
          </button>
        </div>

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Question Area */}
          <div className="flex-1 flex flex-col overflow-hidden bg-slate-100 relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar relative z-10">
              <div className="max-w-4xl mx-auto space-y-6">
                {/* Question Card */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div
                    className={`${theme.bgLight} px-6 py-4 border-b ${theme.border} flex justify-between items-center`}
                  >
                    <span
                      className={`text-sm font-bold ${theme.textDark} uppercase tracking-wide`}
                    >
                      Question {currentQuestionIndex + 1}
                    </span>
                  </div>
                  <div className="p-6 md:p-10">
                    <p className="text-lg md:text-xl font-medium text-slate-800 leading-relaxed">
                      {question.question}
                    </p>
                  </div>
                </div>

                {/* Options */}
                <div className="grid gap-3">
                  {question.options.map((option, idx) => {
                    const isSelected =
                      userAnswers[currentQuestionIndex] === idx;
                    return (
                      <div
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        style={{ cursor: 'pointer' }}
                        className={`group flex items-center p-4 md:p-5 rounded-xl border-2 transition-all duration-200 shadow-sm
                            ${
                              isSelected
                                ? theme.optionActive
                                : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                      >
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-5 shrink-0 transition-colors
                             ${
                               isSelected
                                 ? theme.iconActive
                                 : 'border-slate-300 group-hover:border-slate-400'
                             }`}
                        >
                          {isSelected && (
                            <div className="w-2.5 h-2.5 bg-white rounded-full" />
                          )}
                        </div>
                        <span
                          className={`text-base ${
                            isSelected
                              ? `font-bold ${theme.textDark}`
                              : 'text-slate-600'
                          }`}
                        >
                          {option}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Navigation Bar */}
            <div className="bg-white border-t border-slate-200 p-4 md:px-8 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
              <button
                onClick={prevQuestion}
                disabled={currentQuestionIndex === 0}
                className={`px-6 py-2.5 rounded-lg text-sm font-bold border transition-all ${
                  currentQuestionIndex === 0
                    ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-800'
                }`}
              >
                Previous
              </button>

              {currentQuestionIndex < totalQuestions - 1 ? (
                <button
                  onClick={nextQuestion}
                  className="px-8 py-2.5 rounded-lg text-sm font-bold bg-slate-900 text-white hover:bg-black hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  Next Question
                </button>
              ) : (
                <button
                  onClick={finishExam}
                  className={`px-8 py-2.5 rounded-lg text-sm font-bold ${theme.submitBtn} text-white hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2`}
                >
                  Submit Exam <CheckCircle size={18} />
                </button>
              )}
            </div>
          </div>

          {/* Sidebar Grid */}
          <div className="w-80 bg-white border-l border-slate-200 hidden xl:flex flex-col z-20">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-800 text-sm">
                Question Navigator
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Jump to any question instantly
              </p>
            </div>
            <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
              <div className="grid grid-cols-5 gap-3 content-start">
                {sessionQuestions.map((_, idx) => {
                  const isActive = idx === currentQuestionIndex;
                  const isAnswered = userAnswers[idx] !== undefined;

                  let btnClass =
                    'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700';
                  if (isActive)
                    btnClass =
                      'bg-slate-800 border-slate-800 text-white shadow-md ring-2 ring-slate-200 ring-offset-2';
                  else if (isAnswered) btnClass = theme.navAnswered;

                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentQuestionIndex(idx)}
                      className={`aspect-square rounded-lg border text-xs flex items-center justify-center transition-all ${btnClass}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 bg-slate-50/50 space-y-3">
              <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                <div
                  className={`w-3 h-3 ${theme.bgLight} border ${theme.border} rounded`}
                ></div>
                Answered
              </div>
              <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                <div className="w-3 h-3 bg-slate-800 rounded"></div>
                Current
              </div>
              <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                <div className="w-3 h-3 bg-white border border-slate-200 rounded"></div>
                Unanswered
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- REVIEW SCREEN ---
  if (activeScreen === 'review') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 h-16 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <div
              className={`w-10 h-10 bg-gradient-to-br ${theme.gradient} rounded-lg flex items-center justify-center text-white shadow-lg`}
            >
              <Shield size={20} />
            </div>
            <div>
              <h1 className="font-bold text-slate-800 text-sm md:text-base">
                Exam Review
              </h1>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span
                  className={`${theme.bgLight} px-2 py-0.5 rounded ${theme.textDark} border ${theme.border}`}
                >
                  {course.code}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setActiveScreen('results')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <XCircle size={18} /> Close Review
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-4xl mx-auto w-full space-y-6 pb-20">
          {sessionQuestions.map((q, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === q.correctAnswer;
            const isMissed = userAnswer === undefined;

            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border ${
                  isCorrect
                    ? 'border-green-200'
                    : isMissed
                    ? 'border-orange-200'
                    : 'border-red-200'
                } shadow-sm overflow-hidden`}
              >
                <div
                  className={`px-6 py-4 border-b flex justify-between items-center ${
                    isCorrect
                      ? 'bg-green-50 border-green-100'
                      : isMissed
                      ? 'bg-orange-50 border-orange-100'
                      : 'bg-red-50 border-red-100'
                  }`}
                >
                  <span
                    className={`text-sm font-bold uppercase tracking-wide ${
                      isCorrect
                        ? 'text-green-700'
                        : isMissed
                        ? 'text-orange-700'
                        : 'text-red-700'
                    }`}
                  >
                    Question {index + 1}
                  </span>
                  {isCorrect ? (
                    <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded flex items-center gap-1">
                      <CheckCircle size={12} /> Correct
                    </span>
                  ) : isMissed ? (
                    <span className="text-xs font-bold bg-orange-100 text-orange-700 px-2 py-1 rounded flex items-center gap-1">
                      <HelpCircle size={12} /> Missed
                    </span>
                  ) : (
                    <span className="text-xs font-bold bg-red-100 text-red-700 px-2 py-1 rounded flex items-center gap-1">
                      <XCircle size={12} /> Incorrect
                    </span>
                  )}
                </div>

                <div className="p-6 md:p-8">
                  <p className="text-lg font-medium text-slate-800 mb-6">
                    {q.question}
                  </p>

                  <div className="space-y-3">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = userAnswer === optIdx;
                      const isTarget = q.correctAnswer === optIdx;

                      let optClass = 'border-slate-200 bg-white text-slate-600';
                      let icon = null;

                      if (isTarget) {
                        optClass =
                          'border-green-500 bg-green-50 text-green-800 ring-1 ring-green-500 font-bold';
                        icon = (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        );
                      } else if (isSelected && !isTarget) {
                        optClass =
                          'border-red-500 bg-red-50 text-red-800 ring-1 ring-red-500';
                        icon = <XCircle className="w-5 h-5 text-red-600" />;
                      } else if (isSelected) {
                        optClass = 'border-slate-400 bg-slate-50';
                      }

                      return (
                        <div
                          key={optIdx}
                          className={`flex items-center justify-between p-4 rounded-xl border-2 ${optClass}`}
                        >
                          <span>{opt}</span>
                          {icon}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-600 leading-relaxed">
                    <span className="font-bold text-slate-800 block mb-1 uppercase text-xs tracking-wider">
                      Explanation
                    </span>
                    {q.explanation}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --- RESULTS SCREEN ---
  if (activeScreen === 'results') {
    const finalScore = calculateScore();
    const maxScore = sessionQuestions.length * MARKS_PER_QUESTION;
    const percentage = Math.round((finalScore / maxScore) * 100);

    let gradeColor = 'text-red-500';
    let gradeText = 'Fail';
    let gradeBg = 'bg-red-50 border-red-100';

    if (percentage >= 70) {
      gradeColor = 'text-green-600';
      gradeText = 'Excellent';
      gradeBg = 'bg-green-50 border-green-100';
    } else if (percentage >= 50) {
      gradeColor = theme.resultText;
      gradeText = 'Pass';
      gradeBg = `${theme.bgLight} ${theme.border}`;
    }

    return (
      <div
        className={`min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans`}
      >
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px]"></div>

        <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden text-center transform transition-all relative z-10">
          <div
            className={`p-8 relative overflow-hidden bg-gradient-to-br ${theme.gradient}`}
          >
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg ring-1 ring-white/30">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">
                Result Statement
              </h2>
              <p className="text-white/80 text-sm font-medium">{course.code}</p>
            </div>
          </div>

          <div className="p-8">
            <div className="flex justify-between items-end border-b border-slate-100 pb-6 mb-8">
              <div className="text-left">
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">
                  Candidate
                </div>
                <div className="text-lg font-bold text-slate-800">
                  {userData.name}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">
                  Matric No
                </div>
                <div className="text-sm font-mono font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded">
                  {userData.matric}
                </div>
              </div>
            </div>

            <div className={`rounded-2xl p-8 mb-8 border-2 ${gradeBg}`}>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2">
                Total Score Obtained
              </div>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-6xl font-black text-slate-900 tracking-tight">
                  {finalScore}
                </span>
                <span className="text-xl text-slate-400 font-medium">
                  / {maxScore}
                </span>
              </div>
              <div
                className={`mt-4 inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${gradeColor} bg-white shadow-sm ring-1 ring-black/5`}
              >
                {gradeText}
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setActiveScreen('review')}
                className={`w-full py-3.5 bg-white text-slate-700 border-2 ${theme.border} rounded-xl font-bold hover:bg-slate-50 transition-all text-sm flex items-center justify-center gap-2`}
              >
                <BookOpen size={16} /> Review Corrections
              </button>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={retakeExam}
                  className="py-3.5 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all text-sm flex items-center justify-center gap-2"
                >
                  <ChevronLeft size={16} /> Retake
                </button>
                <button
                  onClick={resetSession}
                  className="py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-black hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm flex items-center justify-center gap-2"
                >
                  <LogOut size={16} /> Exit Portal
                </button>
              </div>
            </div>

            <div className="mt-8 text-[10px] text-slate-400 uppercase tracking-widest">
              System Generated Result • {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
