
import { useState } from 'react'
import {
  Users, MessageCircle, Heart, Send, Search,
  Megaphone, BookOpen, Lightbulb, Plus, X,
} from 'lucide-react'
import { useLanguage } from '../LanguageContext'
import './Community.css'

const translations = {
  en: {
    title: 'Community',
    subtitle: 'Connect, discuss and learn with the NeuroScan AI community.',
    create: 'Create Post',
    community: 'Community',
    discussions: 'Research discussions',
    displayed: 'Posts displayed',
    learning: 'Learning',
    sharing: 'Knowledge sharing',
    feed: 'Community Feed',
    explore: 'Explore the latest discussions and updates.',
    search: 'Search discussions...',
    all: 'All',
    announcements: 'Announcements',
    research: 'Research',
    questions: 'Questions',
    feedback: 'Feedback',
    likes: 'Likes',
    comments: 'Comments',
    empty: 'No discussions found',
    emptyText: 'Try another search or create a new post.',
    guidelines: 'Community Guidelines',
    rules: [
      'Be respectful to everyone.',
      'Share relevant research information.',
      'Keep discussions educational.',
      'Do not share patient personal information.',
      'Do not treat community posts as medical advice.',
    ],
    ideas: 'Discussion Ideas',
    idea1: 'How does U-Net perform image segmentation?',
    idea2: 'Why are evaluation metrics important?',
    idea3: 'How can medical imaging research improve?',
    modal: 'Create a Post',
    modalText: 'Share a research idea or start a discussion.',
    postTitle: 'Post Title',
    titlePlaceholder: 'Enter a discussion title',
    category: 'Category',
    message: 'Your Message',
    messagePlaceholder: 'Write your message...',
    publish: 'Publish Post',
    justNow: 'Just now',
    you: 'You',
    member: 'Community Member',
    welcomeTitle: 'Welcome to the NeuroScan AI Community!',
    welcomeText: 'Welcome! This space is for discussing our MRI segmentation research prototype, sharing project updates, and learning about medical image segmentation.',
    unetTitle: 'Understanding U-Net V3',
    unetText: 'U-Net is a deep learning architecture used for image segmentation. What concepts do you find most interesting about encoder-decoder architectures?',
    diceTitle: 'Why are Dice Score and IoU important?',
    diceText: 'Both metrics measure the overlap between predicted segmentation masks and ground-truth masks. Share your understanding and questions here.',
    close: 'Close',
  },
  te: {
    title: 'కమ్యూనిటీ',
    subtitle: 'NeuroScan AI కమ్యూనిటీతో కనెక్ట్ అవ్వండి, చర్చించండి, నేర్చుకోండి.',
    create: 'పోస్ట్ సృష్టించండి',
    community: 'కమ్యూనిటీ',
    discussions: 'పరిశోధన చర్చలు',
    displayed: 'కనిపిస్తున్న పోస్టులు',
    learning: 'అభ్యాసం',
    sharing: 'జ్ఞాన భాగస్వామ్యం',
    feed: 'కమ్యూనిటీ ఫీడ్',
    explore: 'తాజా చర్చలు మరియు అప్‌డేట్‌లను చూడండి.',
    search: 'చర్చలను వెతకండి...',
    all: 'అన్నీ',
    announcements: 'ప్రకటనలు',
    research: 'పరిశోధన',
    questions: 'ప్రశ్నలు',
    feedback: 'అభిప్రాయాలు',
    likes: 'లైక్‌లు',
    comments: 'కామెంట్లు',
    empty: 'చర్చలు కనబడలేదు',
    emptyText: 'మరో పదంతో వెతకండి లేదా కొత్త పోస్ట్ సృష్టించండి.',
    guidelines: 'కమ్యూనిటీ మార్గదర్శకాలు',
    rules: [
      'అందరినీ గౌరవించండి.',
      'సంబంధిత పరిశోధన సమాచారాన్ని పంచుకోండి.',
      'చర్చలను విద్యాపరంగా ఉంచండి.',
      'రోగుల వ్యక్తిగత సమాచారాన్ని పంచుకోవద్దు.',
      'కమ్యూనిటీ పోస్టులను వైద్య సలహాగా పరిగణించవద్దు.',
    ],
    ideas: 'చర్చించాల్సిన అంశాలు',
    idea1: 'U-Net ఇమేజ్ సెగ్మెంటేషన్ ఎలా చేస్తుంది?',
    idea2: 'మూల్యాంకన ప్రమాణాలు ఎందుకు ముఖ్యమైనవి?',
    idea3: 'మెడికల్ ఇమేజింగ్ పరిశోధనను ఎలా మెరుగుపరచవచ్చు?',
    modal: 'కొత్త పోస్ట్',
    modalText: 'పరిశోధన ఆలోచనను పంచుకోండి లేదా చర్చ ప్రారంభించండి.',
    postTitle: 'పోస్ట్ శీర్షిక',
    titlePlaceholder: 'చర్చ శీర్షిక నమోదు చేయండి',
    category: 'వర్గం',
    message: 'మీ సందేశం',
    messagePlaceholder: 'మీ సందేశాన్ని రాయండి...',
    publish: 'పోస్ట్ చేయండి',
    justNow: 'ఇప్పుడే',
    you: 'మీరు',
    member: 'కమ్యూనిటీ సభ్యుడు',
    welcomeTitle: 'NeuroScan AI కమ్యూనిటీకి స్వాగతం!',
    welcomeText: 'మన MRI సెగ్మెంటేషన్ పరిశోధన ప్రోటోటైప్ గురించి చర్చించడానికి, ప్రాజెక్ట్ అప్‌డేట్‌లు పంచుకోవడానికి ఈ వేదిక ఉపయోగపడుతుంది.',
    unetTitle: 'U-Net V3 గురించి తెలుసుకుందాం',
    unetText: 'U-Net అనేది ఇమేజ్ సెగ్మెంటేషన్ కోసం ఉపయోగించే డీప్ లెర్నింగ్ ఆర్కిటెక్చర్. Encoder-Decoder విధానంలో మీకు ఆసక్తికరంగా అనిపించేది ఏమిటి?',
    diceTitle: 'Dice Score మరియు IoU ఎందుకు ముఖ్యం?',
    diceText: 'ఈ రెండు ప్రమాణాలు అంచనా వేసిన మాస్క్ మరియు అసలు మాస్క్ మధ్య పోలికను కొలుస్తాయి. మీ అభిప్రాయాలను పంచుకోండి.',
    close: 'మూసివేయండి',
  },
  hi: {
    title: 'कम्युनिटी',
    subtitle: 'NeuroScan AI समुदाय से जुड़ें, चर्चा करें और सीखें।',
    create: 'पोस्ट बनाएँ',
    community: 'कम्युनिटी',
    discussions: 'रिसर्च चर्चाएँ',
    displayed: 'दिखाई गई पोस्ट',
    learning: 'सीखना',
    sharing: 'ज्ञान साझा करना',
    feed: 'कम्युनिटी फ़ीड',
    explore: 'नई चर्चाएँ और अपडेट देखें।',
    search: 'चर्चाएँ खोजें...',
    all: 'सभी',
    announcements: 'घोषणाएँ',
    research: 'रिसर्च',
    questions: 'प्रश्न',
    feedback: 'प्रतिक्रिया',
    likes: 'लाइक्स',
    comments: 'कमेंट्स',
    empty: 'कोई चर्चा नहीं मिली',
    emptyText: 'दूसरा शब्द खोजें या नई पोस्ट बनाएँ।',
    guidelines: 'कम्युनिटी दिशानिर्देश',
    rules: [
      'सभी का सम्मान करें।',
      'संबंधित रिसर्च जानकारी साझा करें।',
      'चर्चाओं को शैक्षिक रखें।',
      'मरीजों की निजी जानकारी साझा न करें।',
      'पोस्ट को चिकित्सा सलाह न मानें।',
    ],
    ideas: 'चर्चा के विषय',
    idea1: 'U-Net इमेज सेगमेंटेशन कैसे करता है?',
    idea2: 'मूल्यांकन मेट्रिक्स क्यों महत्वपूर्ण हैं?',
    idea3: 'मेडिकल इमेजिंग रिसर्च कैसे बेहतर हो सकती है?',
    modal: 'नई पोस्ट बनाएँ',
    modalText: 'रिसर्च विचार साझा करें या चर्चा शुरू करें।',
    postTitle: 'पोस्ट शीर्षक',
    titlePlaceholder: 'चर्चा का शीर्षक लिखें',
    category: 'श्रेणी',
    message: 'आपका संदेश',
    messagePlaceholder: 'अपना संदेश लिखें...',
    publish: 'पोस्ट प्रकाशित करें',
    justNow: 'अभी',
    you: 'आप',
    member: 'कम्युनिटी सदस्य',
    welcomeTitle: 'NeuroScan AI कम्युनिटी में आपका स्वागत है!',
    welcomeText: 'यह MRI सेगमेंटेशन रिसर्च प्रोटोटाइप पर चर्चा और प्रोजेक्ट अपडेट साझा करने का स्थान है।',
    unetTitle: 'U-Net V3 को समझना',
    unetText: 'U-Net इमेज सेगमेंटेशन के लिए उपयोग किया जाने वाला डीप लर्निंग आर्किटेक्चर है। Encoder-Decoder के कौन से विचार आपको रोचक लगते हैं?',
    diceTitle: 'Dice Score और IoU क्यों महत्वपूर्ण हैं?',
    diceText: 'ये दोनों मेट्रिक्स अनुमानित और वास्तविक सेगमेंटेशन मास्क के ओवरलैप को मापते हैं। अपने विचार साझा करें।',
    close: 'बंद करें',
  },
  kn: {
    title: 'ಸಮುದಾಯ',
    subtitle: 'NeuroScan AI ಸಮುದಾಯದೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ, ಚರ್ಚಿಸಿ ಮತ್ತು ಕಲಿಯಿರಿ.',
    create: 'ಪೋಸ್ಟ್ ರಚಿಸಿ',
    community: 'ಸಮುದಾಯ',
    discussions: 'ಸಂಶೋಧನಾ ಚರ್ಚೆಗಳು',
    displayed: 'ತೋರಿಸಲಾದ ಪೋಸ್ಟ್‌ಗಳು',
    learning: 'ಕಲಿಕೆ',
    sharing: 'ಜ್ಞಾನ ಹಂಚಿಕೆ',
    feed: 'ಸಮುದಾಯ ಫೀಡ್',
    explore: 'ಹೊಸ ಚರ್ಚೆಗಳು ಮತ್ತು ನವೀಕರಣಗಳನ್ನು ನೋಡಿ.',
    search: 'ಚರ್ಚೆಗಳನ್ನು ಹುಡುಕಿ...',
    all: 'ಎಲ್ಲಾ',
    announcements: 'ಪ್ರಕಟಣೆಗಳು',
    research: 'ಸಂಶೋಧನೆ',
    questions: 'ಪ್ರಶ್ನೆಗಳು',
    feedback: 'ಪ್ರತಿಕ್ರಿಯೆ',
    likes: 'ಲೈಕ್‌ಗಳು',
    comments: 'ಕಾಮೆಂಟ್‌ಗಳು',
    empty: 'ಯಾವುದೇ ಚರ್ಚೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    emptyText: 'ಬೇರೆ ಪದ ಹುಡುಕಿ ಅಥವಾ ಹೊಸ ಪೋಸ್ಟ್ ರಚಿಸಿ.',
    guidelines: 'ಸಮುದಾಯ ಮಾರ್ಗಸೂಚಿಗಳು',
    rules: [
      'ಎಲ್ಲರನ್ನೂ ಗೌರವಿಸಿ.',
      'ಸಂಬಂಧಿತ ಸಂಶೋಧನಾ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.',
      'ಚರ್ಚೆಗಳನ್ನು ಶೈಕ್ಷಣಿಕವಾಗಿಡಿ.',
      'ರೋಗಿಗಳ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
      'ಪೋಸ್ಟ್‌ಗಳನ್ನು ವೈದ್ಯಕೀಯ ಸಲಹೆಯಾಗಿ ಪರಿಗಣಿಸಬೇಡಿ.',
    ],
    ideas: 'ಚರ್ಚೆಯ ವಿಷಯಗಳು',
    idea1: 'U-Net ಚಿತ್ರ ವಿಭಜನೆಯನ್ನು ಹೇಗೆ ಮಾಡುತ್ತದೆ?',
    idea2: 'ಮೌಲ್ಯಮಾಪನ ಮಾನದಂಡಗಳು ಏಕೆ ಮುಖ್ಯ?',
    idea3: 'ವೈದ್ಯಕೀಯ ಚಿತ್ರ ಸಂಶೋಧನೆಯನ್ನು ಹೇಗೆ ಸುಧಾರಿಸಬಹುದು?',
    modal: 'ಹೊಸ ಪೋಸ್ಟ್ ರಚಿಸಿ',
    modalText: 'ಸಂಶೋಧನಾ ಆಲೋಚನೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ ಚರ್ಚೆ ಪ್ರಾರಂಭಿಸಿ.',
    postTitle: 'ಪೋಸ್ಟ್ ಶೀರ್ಷಿಕೆ',
    titlePlaceholder: 'ಚರ್ಚೆಯ ಶೀರ್ಷಿಕೆ ನಮೂದಿಸಿ',
    category: 'ವರ್ಗ',
    message: 'ನಿಮ್ಮ ಸಂದೇಶ',
    messagePlaceholder: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ...',
    publish: 'ಪೋಸ್ಟ್ ಪ್ರಕಟಿಸಿ',
    justNow: 'ಈಗಷ್ಟೇ',
    you: 'ನೀವು',
    member: 'ಸಮುದಾಯ ಸದಸ್ಯ',
    welcomeTitle: 'NeuroScan AI ಸಮುದಾಯಕ್ಕೆ ಸ್ವಾಗತ!',
    welcomeText: 'ನಮ್ಮ MRI ಸೆಗ್ಮೆಂಟೇಶನ್ ಸಂಶೋಧನಾ ಮಾದರಿಯ ಕುರಿತು ಚರ್ಚಿಸಲು ಮತ್ತು ಯೋಜನೆಯ ನವೀಕರಣಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಈ ಸ್ಥಳವನ್ನು ಬಳಸಿ.',
    unetTitle: 'U-Net V3 ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    unetText: 'U-Net ಚಿತ್ರ ವಿಭಜನೆಗೆ ಬಳಸುವ ಡೀಪ್ ಲರ್ನಿಂಗ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಆಗಿದೆ. Encoder-Decoder ವಿನ್ಯಾಸದಲ್ಲಿ ನಿಮಗೆ ಆಸಕ್ತಿದಾಯಕವಾದದ್ದು ಯಾವುದು?',
    diceTitle: 'Dice Score ಮತ್ತು IoU ಏಕೆ ಮುಖ್ಯ?',
    diceText: 'ಈ ಎರಡೂ ಮೆಟ್ರಿಕ್‌ಗಳು ಊಹಿಸಿದ ಮತ್ತು ನಿಜವಾದ ಮಾಸ್ಕ್‌ಗಳ ನಡುವಿನ ಹೊಂದಾಣಿಕೆಯನ್ನು ಅಳೆಯುತ್ತವೆ. ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಹಂಚಿಕೊಳ್ಳಿ.',
    close: 'ಮುಚ್ಚಿ',
  },
}

const initialPosts = [
  {
    id: 1,
    author: 'NeuroScan AI Team',
    role: 'Project Announcement',
    date: 'Project Update',
    category: 'Announcements',
    titleKey: 'welcomeTitle',
    contentKey: 'welcomeText',
    likes: 12,
    comments: 3,
  },
  {
    id: 2,
    author: 'Research Discussion',
    role: 'Learning Topic',
    date: 'Research',
    category: 'Research',
    titleKey: 'unetTitle',
    contentKey: 'unetText',
    likes: 8,
    comments: 2,
  },
  {
    id: 3,
    author: 'Community Member',
    role: 'Question',
    date: 'Discussion',
    category: 'Questions',
    titleKey: 'diceTitle',
    contentKey: 'diceText',
    likes: 5,
    comments: 4,
  },
]

function Community() {
  const { language } = useLanguage()
  const t = translations[language] || translations.en

  const [posts, setPosts] = useState(initialPosts)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchText, setSearchText] = useState('')
  const [showComposer, setShowComposer] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newContent, setNewContent] = useState('')
  const [newCategory, setNewCategory] = useState('Research')
  const [likedPosts, setLikedPosts] = useState([])

  const categories = [
    { value: 'All', label: t.all },
    { value: 'Announcements', label: t.announcements },
    { value: 'Research', label: t.research },
    { value: 'Questions', label: t.questions },
    { value: 'Feedback', label: t.feedback },
  ]

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === 'All' || post.category === activeCategory

    const title = post.titleKey ? t[post.titleKey] : post.title
    const content = post.contentKey ? t[post.contentKey] : post.content
    const search = searchText.toLowerCase()

    return matchesCategory &&
      (title.toLowerCase().includes(search) ||
       content.toLowerCase().includes(search))
  })

  const toggleLike = (postId) => {
    const alreadyLiked = likedPosts.includes(postId)

    setLikedPosts((previous) =>
      alreadyLiked
        ? previous.filter((id) => id !== postId)
        : [...previous, postId]
    )

    setPosts((previous) =>
      previous.map((post) =>
        post.id === postId
          ? { ...post, likes: post.likes + (alreadyLiked ? -1 : 1) }
          : post
      )
    )
  }

  const publishPost = (event) => {
    event.preventDefault()
    if (!newTitle.trim() || !newContent.trim()) return

    const post = {
      id: Date.now(),
      author: t.you,
      role: t.member,
      date: t.justNow,
      category: newCategory,
      title: newTitle.trim(),
      content: newContent.trim(),
      likes: 0,
      comments: 0,
    }

    setPosts((previous) => [post, ...previous])
    setNewTitle('')
    setNewContent('')
    setNewCategory('Research')
    setShowComposer(false)
    setActiveCategory('All')
    setSearchText('')
  }

  return (
    <div className="community-page">
      <div className="community-header">
        <div>
          <div className="community-heading-icon"><Users size={25} /></div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        <button className="community-create-button" onClick={() => setShowComposer(true)}>
          <Plus size={18} /> {t.create}
        </button>
      </div>

      <div className="community-stats">
        <div className="community-stat-card">
          <Users size={21} />
          <div><strong>{t.community}</strong><span>{t.discussions}</span></div>
        </div>
        <div className="community-stat-card">
          <MessageCircle size={21} />
          <div><strong>{posts.length}</strong><span>{t.displayed}</span></div>
        </div>
        <div className="community-stat-card">
          <BookOpen size={21} />
          <div><strong>{t.learning}</strong><span>{t.sharing}</span></div>
        </div>
      </div>

      <div className="community-main-layout">
        <main className="community-feed">
          <div className="community-feed-header">
            <div><h2>{t.feed}</h2><p>{t.explore}</p></div>
            <div className="community-search">
              <Search size={17} />
              <input
                type="text"
                placeholder={t.search}
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
            </div>
          </div>

          <div className="community-categories">
            {categories.map((category) => (
              <button
                key={category.value}
                className={activeCategory === category.value ? 'active-category' : ''}
                onClick={() => setActiveCategory(category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="community-post-list">
            {filteredPosts.length > 0 ? filteredPosts.map((post) => {
              const liked = likedPosts.includes(post.id)
              const title = post.titleKey ? t[post.titleKey] : post.title
              const content = post.contentKey ? t[post.contentKey] : post.content

              return (
                <article className="community-post-card" key={post.id}>
                  <div className="community-post-top">
                    <div className="community-avatar">{post.author.charAt(0)}</div>
                    <div className="community-author">
                      <strong>{post.author}</strong>
                      <span>{post.role} · {post.date}</span>
                    </div>
                    <span className="community-category-label">
                      {categories.find((item) => item.value === post.category)?.label || post.category}
                    </span>
                  </div>
                  <div className="community-post-body">
                    <h3>{title}</h3>
                    <p>{content}</p>
                  </div>
                  <div className="community-post-actions">
                    <button
                      className={liked ? 'post-liked' : ''}
                      onClick={() => toggleLike(post.id)}
                    >
                      <Heart size={17} fill={liked ? 'currentColor' : 'none'} />
                      {post.likes} {t.likes}
                    </button>
                    <span><MessageCircle size={17} /> {post.comments} {t.comments}</span>
                  </div>
                </article>
              )
            }) : (
              <div className="community-empty">
                <MessageCircle size={32} />
                <h3>{t.empty}</h3>
                <p>{t.emptyText}</p>
              </div>
            )}
          </div>
        </main>

        <aside className="community-sidebar">
          <div className="community-side-card">
            <div className="community-side-title">
              <Megaphone size={19} /><h3>{t.guidelines}</h3>
            </div>
            <ul>{t.rules.map((rule, index) => <li key={index}>{rule}</li>)}</ul>
          </div>

          <div className="community-side-card">
            <div className="community-side-title">
              <Lightbulb size={19} /><h3>{t.ideas}</h3>
            </div>
            {[t.idea1, t.idea2, t.idea3].map((idea, index) => (
              <div className="community-idea" key={index}>
                <span>0{index + 1}</span><p>{idea}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {showComposer && (
        <div className="community-modal-backdrop" onClick={() => setShowComposer(false)}>
          <div className="community-modal" onClick={(event) => event.stopPropagation()}>
            <div className="community-modal-header">
              <div><h2>{t.modal}</h2><p>{t.modalText}</p></div>
              <button
                className="community-close-button"
                onClick={() => setShowComposer(false)}
                aria-label={t.close}
              ><X size={20} /></button>
            </div>

            <form onSubmit={publishPost}>
              <label>{t.postTitle}</label>
              <input
                value={newTitle}
                onChange={(event) => setNewTitle(event.target.value)}
                placeholder={t.titlePlaceholder}
                required
                maxLength={120}
              />

              <label>{t.category}</label>
              <select value={newCategory} onChange={(event) => setNewCategory(event.target.value)}>
                <option value="Research">{t.research}</option>
                <option value="Questions">{t.questions}</option>
                <option value="Feedback">{t.feedback}</option>
              </select>

              <label>{t.message}</label>
              <textarea
                value={newContent}
                onChange={(event) => setNewContent(event.target.value)}
                placeholder={t.messagePlaceholder}
                rows={5}
                required
                maxLength={1500}
              />

              <button type="submit" className="community-publish-button">
                <Send size={17} /> {t.publish}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Community
