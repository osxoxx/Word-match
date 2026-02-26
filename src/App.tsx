import React, {
  useState,
  useEffect,
  useCallback,
} from 'react';

type Phrase = {
  id: number;
  de: string;
  pl: string;
  category: string;
};

type ShuffledWord = {
  word: string;
  originalIndex: number;
};

type FeedbackState = 'correct' | 'incorrect' | null;
type SelectionQuality = 'correct' | 'wrong';

const PHRASES: { phrases: Phrase[] } = {
  phrases: [
    { id: 1, de: 'Bücher lesen', pl: 'czytać książki', category: 'literatura' },
    {
      id: 2,
      de: 'ein Buch in die Hand nehmen',
      pl: 'sięgnąć po książkę / wziąć książkę do ręki',
      category: 'literatura',
    },
    { id: 3, de: 'Krimis mögen', pl: 'lubić kryminały', category: 'literatura' },
    {
      id: 4,
      de: 'Fantasybücher mögen',
      pl: 'lubić książki fantasy',
      category: 'literatura',
    },
    { id: 5, de: 'Poesie mögen', pl: 'lubić poezję', category: 'literatura' },
    { id: 6, de: 'im Buchladen sein', pl: 'być w księgarni', category: 'literatura' },
    {
      id: 7,
      de: 'eine Neuerscheinung kaufen',
      pl: 'kupić nowość wydawniczą',
      category: 'literatura',
    },
    {
      id: 8,
      de: 'zum Geburtstag oder zu Weihnachten Bücher bekommen',
      pl: 'dostać książki na urodziny lub na Boże Narodzenie',
      category: 'literatura',
    },
    {
      id: 9,
      de: 'in der Bibliothek ein Buch leihen',
      pl: 'wypożyczyć książkę w bibliotece',
      category: 'literatura',
    },
    {
      id: 10,
      de: 'einem Literaturklub angehören',
      pl: 'należeć do klubu literackiego',
      category: 'literatura',
    },
    {
      id: 11,
      de: 'über einen neuen Roman diskutieren',
      pl: 'dyskutować o nowej powieści',
      category: 'literatura',
    },

    { id: 12, de: 'ins Theater gehen', pl: 'iść do teatru', category: 'teatr' },
    {
      id: 13,
      de: 'eine Aufführung sehen',
      pl: 'oglądać przedstawienie',
      category: 'teatr',
    },
    { id: 14, de: 'ein Musical sehen', pl: 'oglądać musical', category: 'teatr' },
    {
      id: 15,
      de: 'einer Theater-Jugendgruppe angehören',
      pl: 'należeć do młodzieżowej grupy teatralnej',
      category: 'teatr',
    },
    {
      id: 16,
      de: 'gemeinsam proben',
      pl: 'ćwiczyć razem / próbować wspólnie',
      category: 'teatr',
    },
    {
      id: 17,
      de: 'an einem Workshop teilnehmen',
      pl: 'brać udział w warsztatach',
      category: 'teatr',
    },
    {
      id: 18,
      de: 'neue Dinge lernen',
      pl: 'uczyć się nowych rzeczy',
      category: 'teatr',
    },
    { id: 19, de: 'sich verbessern', pl: 'doskonalić się', category: 'teatr' },
    {
      id: 20,
      de: 'auf der Bühne auftreten',
      pl: 'występować na scenie',
      category: 'teatr',
    },
    {
      id: 21,
      de: 'das Publikum begeistern',
      pl: 'zachwycać publiczność',
      category: 'teatr',
    },
    { id: 22, de: 'das Straßentheater', pl: 'teatr uliczny', category: 'teatr' },

    { id: 23, de: 'ins Kino gehen', pl: 'iść do kina', category: 'film' },
    {
      id: 24,
      de: 'mit Freunden ausgehen',
      pl: 'wychodzić z przyjaciółmi',
      category: 'film',
    },
    {
      id: 25,
      de: 'ein Kinoticket kaufen',
      pl: 'kupić bilet do kina',
      category: 'film',
    },
    {
      id: 26,
      de: 'einen neuen Film sehen',
      pl: 'oglądać nowy film',
      category: 'film',
    },
    {
      id: 27,
      de: 'einen Thriller sehen',
      pl: 'oglądać thriller',
      category: 'film',
    },
    {
      id: 28,
      de: 'einen Horrorfilm sehen',
      pl: 'oglądać horror',
      category: 'film',
    },
    {
      id: 29,
      de: 'einen Actionfilm sehen',
      pl: 'oglądać film akcji',
      category: 'film',
    },
    {
      id: 30,
      de: 'einen Abenteuerfilm sehen',
      pl: 'oglądać film przygodowy',
      category: 'film',
    },
    {
      id: 31,
      de: 'einen Fantasyfilm sehen',
      pl: 'oglądać film fantasy',
      category: 'film',
    },
    {
      id: 32,
      de: 'einen Gesellschaftsfilm sehen',
      pl: 'oglądać film społeczny',
      category: 'film',
    },
    {
      id: 33,
      de: 'einen Liebesfilm sehen',
      pl: 'oglądać film miłosny',
      category: 'film',
    },
    { id: 34, de: 'ein Drama sehen', pl: 'oglądać dramat', category: 'film' },
    {
      id: 35,
      de: 'die visuellen und akustischen Effekte bewundern',
      pl: 'podziwiać efekty wizualne i dźwiękowe',
      category: 'film',
    },
    {
      id: 36,
      de: 'zu einem Filmabend einladen',
      pl: 'zaprosić na wieczór filmowy',
      category: 'film',
    },
    {
      id: 37,
      de: 'eine fesselnde Serie aussuchen',
      pl: 'wybrać wciągający serial',
      category: 'film',
    },
    {
      id: 38,
      de: 'alle Folgen der ersten Staffel sehen',
      pl: 'obejrzeć wszystkie odcinki pierwszego sezonu',
      category: 'film',
    },
    {
      id: 39,
      de: 'einen Film zu jeder Zeit schauen',
      pl: 'oglądać film o każdej porze',
      category: 'film',
    },
    {
      id: 40,
      de: 'das Spiel der Schauspieler bewundern',
      pl: 'podziwiać grę aktorów',
      category: 'film',
    },

    { id: 41, de: 'ins Konzert gehen', pl: 'iść na koncert', category: 'muzyka' },
    {
      id: 42,
      de: 'Musik live hören',
      pl: 'słuchać muzyki na żywo',
      category: 'muzyka',
    },
    {
      id: 43,
      de: 'ein Musical besuchen',
      pl: 'pójść na musical',
      category: 'muzyka',
    },
    {
      id: 44,
      de: 'die Herzen der Menschen verbinden',
      pl: 'łączyć serca ludzi',
      category: 'muzyka',
    },
    {
      id: 45,
      de: 'die tolle Stimme des Sängers bewundern',
      pl: 'podziwiać wspaniały głos śpiewaka',
      category: 'muzyka',
    },
    {
      id: 46,
      de: 'eine unvergessliche Atmosphäre schaffen',
      pl: 'tworzyć niezapomnianą atmosferę',
      category: 'muzyka',
    },
    {
      id: 47,
      de: 'klassische Musik mögen',
      pl: 'lubić muzykę klasyczną',
      category: 'muzyka',
    },
    {
      id: 48,
      de: 'seine Lieblingsband hören',
      pl: 'słuchać swojej ulubionej kapeli',
      category: 'muzyka',
    },
    {
      id: 49,
      de: 'der Komponist komponieren',
      pl: 'komponować / kompozytor komponuje',
      category: 'muzyka',
    },
  ],
};

const shuffleArray = <T,>(array: T[]): T[] => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
};

const styles: Record<string, React.CSSProperties> = {
  safeArea: {
    minHeight: '100vh',
    boxSizing: 'border-box',
  },
  container: {
    maxWidth: 560,
    margin: '0 auto',
    padding: 16,
    paddingTop: 8,
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
    color: '#e5e7eb',
  },
  headerRight: {
    display: 'flex',
    flexDirection: 'row',
  },
  badge: {
    backgroundColor: '#111827',
    padding: '6px 10px',
    borderRadius: 12,
    marginLeft: 8,
    border: '1px solid #4b5563',
  },
  badgeSecondary: {
    backgroundColor: '#0f172a',
  },
  badgeLabel: {
    fontSize: 11,
    color: '#9ca3af',
    display: 'block',
  },
  badgeValue: {
    fontSize: 16,
    fontWeight: 700,
    color: '#f9fafb',
  },
  centerContent: {
    display: 'flex',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    flexDirection: 'column',
  },
  subtitle: {
    fontSize: 18,
    color: '#e5e7eb',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitleSmall: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#6366f1',
    padding: '12px 32px',
    borderRadius: 9999,
    border: 'none',
    color: '#f9fafb',
    fontSize: 17,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 3px 4px rgba(0,0,0,0.3)',
  },
  loadingText: {
    color: '#9ca3af',
    fontSize: 15,
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    border: '1px solid #1e293b',
  },
  cardHeaderRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: '#e5e7eb',
  },
  categoryPill: {
    padding: '4px 10px',
    borderRadius: 9999,
    backgroundColor: '#0f766e',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: 600,
    color: '#ecfdf5',
    textTransform: 'uppercase' as const,
  },
  hintText: {
    fontSize: 15,
    lineHeight: 1.4,
    color: '#e5e7eb',
  },
  buildCard: {
    borderStyle: 'dashed',
    borderColor: '#312e81',
  },
  buildHeaderRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  buildHintText: {
    fontSize: 11,
    color: '#9ca3af',
  },
  buildingWordsRow: {
    minHeight: 52,
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '6px 6px',
  },
  placeholderText: {
    fontSize: 14,
    color: '#6b7280',
  },
  buildWordChip: {
    padding: '6px 10px',
    borderRadius: 9999,
    backgroundColor: '#1f2937',
    border: '1px solid #374151',
    color: '#e5e7eb',
    fontSize: 15,
    cursor: 'pointer',
  },
  buildWordChipLast: {
    borderColor: '#a5b4fc',
  },
  buildWordChipCorrect: {
    backgroundColor: '#16a34a',
    borderColor: '#4ade80',
    color: '#f9fafb',
  },
  buildWordChipWrong: {
    backgroundColor: '#b91c1c',
    borderColor: '#f97373',
    color: '#f9fafb',
  },
  buildWordChipMuted: {
    color: '#9ca3af',
  },
  buildFooterRow: {
    marginTop: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  secondaryButton: {
    padding: '7px 14px',
    borderRadius: 9999,
    border: '1px solid #4b5563',
    backgroundColor: 'transparent',
    color: '#e5e7eb',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
  },
  secondaryButtonDisabled: {
    opacity: 0.4,
    cursor: 'not-allowed',
  },
  feedbackCard: {
    alignSelf: 'center',
    padding: '8px 18px',
    borderRadius: 9999,
    marginBottom: 10,
    border: '1px solid',
    transition: 'opacity 0.2s ease, transform 0.2s ease',
  },
  feedbackCardCorrect: {
    backgroundColor: '#166534',
    borderColor: '#22c55e',
    color: '#f9fafb',
    fontSize: 14,
    fontWeight: 600,
  },
  feedbackCardIncorrect: {
    backgroundColor: '#7f1d1d',
    borderColor: '#f97373',
    color: '#f9fafb',
    fontSize: 14,
    fontWeight: 600,
  },
  tilesCard: {
    flex: 1,
  },
  tilesRow: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    justifyContent: 'center',
    gap: '6px 6px',
  },
  wordTile: {
    padding: '10px 14px',
    borderRadius: 9999,
    backgroundColor: '#020617',
    border: '1px solid #1f2937',
    minWidth: 60,
    alignItems: 'center',
    color: '#e5e7eb',
    fontSize: 16,
    fontWeight: 500,
    cursor: 'pointer',
  },
  wordTileSelected: {
    borderColor: '#4b5563',
  },
  wordTileCorrect: {
    backgroundColor: '#16a34a',
    borderColor: '#4ade80',
    color: '#f9fafb',
  },
  wordTileWrong: {
    backgroundColor: '#b91c1c',
    borderColor: '#f97373',
    color: '#f9fafb',
  },
};

export default function App() {
  const [started, setStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const [currentPhrase, setCurrentPhrase] = useState<Phrase | null>(null);
  const [shuffledWords, setShuffledWords] = useState<ShuffledWord[]>([]);
  const [selectedWordIndices, setSelectedWordIndices] = useState<number[]>([]);
  const [selectionQualityByIndex, setSelectionQualityByIndex] = useState<
    Record<number, SelectionQuality>
  >({});
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [locked, setLocked] = useState(false);
  const [lastPhraseId, setLastPhraseId] = useState<number | null>(null);

  const pickRandomPhrase = useCallback(() => {
    const list = PHRASES.phrases;
    if (!list.length) return;

    let phrase: Phrase;
    if (list.length === 1) {
      phrase = list[0];
    } else {
      do {
        phrase = list[Math.floor(Math.random() * list.length)];
      } while (phrase.id === lastPhraseId);
    }

    const words = phrase.de.split(' ');
    const shuffled = shuffleArray(words).map<ShuffledWord>((w, index) => ({
      word: w,
      originalIndex: index,
    }));

    setCurrentPhrase(phrase);
    setShuffledWords(shuffled);
    setSelectedWordIndices([]);
    setSelectionQualityByIndex({});
    setFeedback(null);
    setStatusMessage('');
    setLocked(false);
    setLastPhraseId(phrase.id);
  }, [lastPhraseId]);

  const handleStart = () => {
    setScore(0);
    setStreak(0);
    setStarted(true);
    pickRandomPhrase();
  };

  const correctWords = currentPhrase ? currentPhrase.de.split(' ') : [];
  const currentSelectedWords = selectedWordIndices.map(
    (idx) => shuffledWords[idx]?.word ?? ''
  );

  const handleSelectWord = (index: number) => {
    if (!currentPhrase || locked) return;
    if (selectedWordIndices.includes(index)) return;

    const position = selectedWordIndices.length;
    const expectedWord = correctWords[position];
    const selectedWord = shuffledWords[index].word;
    const isCorrect = selectedWord === expectedWord;

    const newSelected = [...selectedWordIndices, index];
    setSelectedWordIndices(newSelected);
    setSelectionQualityByIndex((prev) => ({
      ...prev,
      [index]: isCorrect ? 'correct' : 'wrong',
    }));

    const totalWords = correctWords.length;

    if (newSelected.length === totalWords) {
      const candidate = newSelected.map((i) => shuffledWords[i].word).join(' ');

      if (candidate === currentPhrase.de) {
        setFeedback('correct');
        setStatusMessage('Great job! All green ✅');
        setScore((prev) => prev + 1);
        setStreak((prev) => prev + 1);
        setLocked(true);

        setTimeout(() => {
          pickRandomPhrase();
        }, 1500);
      } else {
        setFeedback('incorrect');
        setStatusMessage('Some words are red. Try again!');
        setStreak(0);

        setTimeout(() => {
          setSelectedWordIndices([]);
          setSelectionQualityByIndex({});
          setFeedback(null);
          setStatusMessage('');
        }, 900);
      }
    }
  };

  const handleUndoTap = (indexInSelection: number) => {
    if (locked) return;
    if (indexInSelection !== selectedWordIndices.length - 1) return;

    const lastIndex = selectedWordIndices[selectedWordIndices.length - 1];
    const newSelected = selectedWordIndices.slice(0, -1);
    setSelectedWordIndices(newSelected);
    setSelectionQualityByIndex((prev) => {
      const next = { ...prev };
      delete next[lastIndex];
      return next;
    });
    setFeedback(null);
    setStatusMessage('');
  };

  const handleResetSentence = () => {
    if (locked) return;
    setSelectedWordIndices([]);
    setSelectionQualityByIndex({});
    setFeedback(null);
    setStatusMessage('');
  };

  const containerBackground =
    feedback === 'correct'
      ? '#0f172a'
      : feedback === 'incorrect'
      ? '#1c1917'
      : '#0f172a';

  return (
    <div style={{ ...styles.safeArea, backgroundColor: containerBackground }}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Sentence Builder</h1>
          <div style={styles.headerRight}>
            <div style={styles.badge}>
              <span style={styles.badgeLabel}>Score</span>
              <span style={styles.badgeValue}>{score}</span>
            </div>
            <div style={{ ...styles.badge, ...styles.badgeSecondary }}>
              <span style={styles.badgeLabel}>Streak</span>
              <span style={styles.badgeValue}>{streak}</span>
            </div>
          </div>
        </header>

        {!started ? (
          <div style={styles.centerContent}>
            <p style={styles.subtitle}>Build correct German sentences</p>
            <p style={styles.subtitleSmall}>
              Correct words turn green. Wrong choices turn red.
            </p>
            <button
              type="button"
              style={styles.primaryButton}
              onClick={handleStart}
            >
              Start learning
            </button>
          </div>
        ) : !currentPhrase ? (
          <div style={styles.centerContent}>
            <p style={styles.loadingText}>Loading phrase...</p>
          </div>
        ) : (
          <>
            <section style={styles.card}>
              <div style={styles.cardHeaderRow}>
                <span style={styles.cardTitle}>Polish hint</span>
                <span style={styles.categoryPill}>
                  <span style={styles.categoryText}>{currentPhrase.category}</span>
                </span>
              </div>
              <p style={styles.hintText}>{currentPhrase.pl}</p>
            </section>

            <section style={{ ...styles.card, ...styles.buildCard }}>
              <div style={styles.buildHeaderRow}>
                <span style={styles.cardTitle}>Your sentence</span>
                <span style={styles.buildHintText}>
                  Click last word to undo.
                </span>
              </div>
              <div style={styles.buildingWordsRow}>
                {currentSelectedWords.length === 0 ? (
                  <span style={styles.placeholderText}>
                    Click the tiles below in the correct order.
                  </span>
                ) : (
                  currentSelectedWords.map((word, idx) => {
                    const shuffledIndex = selectedWordIndices[idx];
                    const quality = selectionQualityByIndex[shuffledIndex];
                    const isCorrect = quality === 'correct';
                    const isWrong = quality === 'wrong';
                    const isLast = idx === currentSelectedWords.length - 1;

                    return (
                      <button
                        type="button"
                        key={`${word}-${idx}`}
                        onClick={() => handleUndoTap(idx)}
                        style={{
                          ...styles.buildWordChip,
                          ...(isCorrect ? styles.buildWordChipCorrect : {}),
                          ...(isWrong ? styles.buildWordChipWrong : {}),
                          ...(isLast ? styles.buildWordChipLast : {}),
                          ...(!isCorrect && !isWrong ? styles.buildWordChipMuted : {}),
                        }}
                      >
                        {word}
                      </button>
                    );
                  })
                )}
              </div>
              <div style={styles.buildFooterRow}>
                <button
                  type="button"
                  onClick={handleResetSentence}
                  disabled={locked || currentSelectedWords.length === 0}
                  style={{
                    ...styles.secondaryButton,
                    ...(locked || currentSelectedWords.length === 0
                      ? styles.secondaryButtonDisabled
                      : {}),
                  }}
                >
                  Reset sentence
                </button>
              </div>
            </section>

            {statusMessage ? (
              <div
                style={{
                  ...styles.feedbackCard,
                  ...(feedback === 'correct'
                    ? styles.feedbackCardCorrect
                    : styles.feedbackCardIncorrect),
                }}
              >
                {statusMessage}
              </div>
            ) : null}

            <section style={{ ...styles.card, ...styles.tilesCard }}>
              <span style={styles.cardTitle}>Tap to build</span>
              <div style={styles.tilesRow}>
                {shuffledWords.map((item, index) => {
                  const quality = selectionQualityByIndex[index];
                  const isSelected = selectedWordIndices.includes(index);
                  const isCorrect = quality === 'correct';
                  const isWrong = quality === 'wrong';

                  return (
                    <button
                      type="button"
                      key={`${item.word}-${index}`}
                      onClick={() => handleSelectWord(index)}
                      disabled={isSelected || locked}
                      style={{
                        ...styles.wordTile,
                        ...(isSelected ? styles.wordTileSelected : {}),
                        ...(isCorrect ? styles.wordTileCorrect : {}),
                        ...(isWrong ? styles.wordTileWrong : {}),
                      }}
                    >
                      {item.word}
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
