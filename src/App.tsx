import { useEffect, useRef, useState } from 'react';

type NewsCategory = 'ALL' | 'NEWS' | 'MUSIC' | 'EVENT';
type ModalContent = { eyebrow: string; title: string; body: string; member?: number };

const members = [
  { name: '紫月 ルイ', reading: 'RUI SHIZUKI', color: '#b5a2d9', role: '大人の余裕をまとう、優雅な王子', quote: 'きみの毎日に、とっておきの魔法を。', birthday: '4月2日', image: '/images/member-rui-solo.png', fullImage: '/images/member-rui-full.png' },
  { name: '桃瀬 ハル', reading: 'HARU MOMOSE', color: '#ed9fb6', role: 'かわいい笑顔を届ける愛され担当', quote: 'ねえ、今日もいちばん近くにいて？', birthday: '7月7日', image: '/images/member-haru-solo.png', fullImage: '/images/member-haru-full.png' },
  { name: '陽向 ソラ', reading: 'SORA HINATA', color: '#e4bf54', role: 'みんなの太陽、元気印', quote: 'きみが笑えば、世界は晴れっ！', birthday: '8月8日', image: '/images/member-sora-solo.png', fullImage: '/images/member-sora-full.png' },
  { name: '翠 かなと', reading: 'KANATO MIDORI', color: '#74b99c', role: '正統派のきらめき、まっすぐなリーダー', quote: '一緒なら、どこまでも輝けるよ。', birthday: '5月16日', image: '/images/member-kanato-solo.png', fullImage: '/images/member-kanato-full.png' },
  { name: '蒼井 ナギ', reading: 'NAGI AOI', color: '#8db6d5', role: 'かっこいい眼差しと、クールでやさしい歌声', quote: '言葉にできない想いも、歌にのせて。', birthday: '6月6日', image: '/images/member-nagi-solo.png', fullImage: '/images/member-nagi-full.png' },
  { name: '橙真 レオ', reading: 'REO TOMA', color: '#e9a27a', role: 'ワイルドな魅力のムードメーカー', quote: '最高の思い出、オレとつくろう！', birthday: '9月9日', image: '/images/member-reo-solo.png', fullImage: '/images/member-reo-full.png' },
];
const news = [
  { date: '2026.12.02', category: 'NEWS' as const, title: 'きらりんく！公式サイトがオープンしました！', body: 'はじめまして、きらりんく！です。\n6つの個性がつながって、ひとつのきらめきに。これからこの場所で、僕たちのニュースや音楽、日々のときめきをお届けしていきます。\nきみと出会えた今日が、物語のはじまり。どうぞよろしくお願いします！' },
  { date: '2026.11.22', category: 'MUSIC' as const, title: '1st Digital Single「きらめきリンク」リリース決定！', body: 'きらりんく！のはじまりを飾る1st Digital Single「きらめきリンク」が、2027年1月1日にリリース決定。\nきみへ届けたい想いを、6人の歌声と弾けるポップサウンドにのせました。\n収録曲：01. きらめきリンク / 02. きらめきリンク（Instrumental）\n配信先と試聴音源は、公開後にこちらでお知らせします。' },
  { date: '2026.11.11', category: 'EVENT' as const, title: 'デビュー記念！スペシャル配信が決定！', body: '6人が揃う初めてのスペシャル配信を、2027年1月1日 20:00より開催予定！\n自己紹介や新曲にまつわるトークなど、僕たちの魅力をたっぷりお届けします。\n視聴方法と配信URLは後日、公式サイトでご案内します。お楽しみに！' },
  { date: '2025.06.15', category: 'NEWS' as const, title: '6人のメンバープロフィールを公開！', body: 'きらりんく！メンバーのプロフィールを公開しました。\nそれぞれの個性や誕生日、きみへのメッセージをチェックして、お気に入りのメンバーを見つけてね。' },
  { date: '2025.06.10', category: 'NEWS' as const, title: '新しいアイドルプロジェクト、始動。', body: '6色のきらめきが、いまひとつに。\n新たな2次元アイドルグループ「きらりんく！」が始動します。これから始まる物語を、一緒に見届けてください。' },
];
const cover = '/images/kirameki-link-jacket-wide.png';
const features = [
  { theme: 'music', label: 'NEW RELEASE', title: 'きらめきリンク', detail: '2027.01.01 RELEASE', caption: 'はじまりの一曲を、きみへ。', action: 'リリース情報', newsIndex: 1 },
  { theme: 'live', label: 'SPECIAL EVENT', title: 'はじめまして、きらりんく！です。', detail: '2027.01.01 / 20:00 START', caption: 'デビュー記念スペシャル配信', action: '配信のお知らせ', newsIndex: 2 },
  { theme: 'fan', label: 'FOR YOU', title: 'もっと近くで、キミとつながる。', detail: 'COMING SOON', caption: 'ここだけのときめきを、きみに。', action: 'ファンクラブ情報' },
] as const;

function FeatureArt({ theme }: { theme: typeof features[number]['theme'] }) {
  return <span className={`feature-art art-${theme}`} aria-hidden="true">
    <svg viewBox="0 0 280 130" fill="none">
      <ellipse cx="140" cy="65" rx="110" ry="37" transform="rotate(-12 140 65)" stroke="currentColor" />
      <ellipse cx="140" cy="65" rx="92" ry="47" transform="rotate(14 140 65)" stroke="currentColor" strokeDasharray="2 5" />
      <path d="M47 53q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14Zm181-33q2 10 12 12-10 2-12 12-2-10-12-12 10-2 12-12Zm-13 68 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="currentColor" />
    </svg>
    {theme === 'music' && <span className="record-sleeve"><img src={cover} alt="" loading="lazy" onError={event => { event.currentTarget.hidden = true; }} /></span>}
    {theme === 'live' && <span className="broadcast-seal"><Icon name="play" size={30} /><b>ON AIR</b></span>}
    {theme === 'fan' && <span className="letter-seal"><Icon name="star" size={26} /></span>}
  </span>;
}

function Icon({ name, size = 20 }: { name: 'arrow' | 'star' | 'play' | 'close' | 'menu' | 'chevron' | 'music'; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {name === 'arrow' && <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
    {name === 'star' && <path d="m12 2 2.8 6.3 6.8.8-5 4.6 1.4 6.8-6-3.4-6 3.4 1.4-6.8-5-4.6 6.8-.8L12 2Z" fill="currentColor" />}
    {name === 'play' && <path d="m9 5 11 7-11 7V5Z" fill="currentColor" />}
    {name === 'close' && <path d="m6 6 12 12M6 18 18 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />}
    {name === 'menu' && <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
    {name === 'chevron' && <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.5" />}
    {name === 'music' && <><path d="M9 17V5l11-2v12M9 9l11-2" stroke="currentColor" strokeWidth="1.5" /><ellipse cx="6" cy="18" rx="3" ry="2.5" fill="currentColor" /><ellipse cx="17" cy="16" rx="3" ry="2.5" fill="currentColor" /></>}
  </svg>;
}

function Logo({ light = false }: { light?: boolean }) {
  return <a href="#home" className={`logo ${light ? 'logo-light' : ''}`} aria-label="きらりんく！ホーム"><span className="logo-spark">✦</span><strong>きらりんく<span>!</span></strong><small>KIRA LINK! <span>OFFICIAL</span></small></a>;
}

function Sparkles({ count = 20 }: { count?: number }) {
  return <div className="sparkle-field" aria-hidden="true">{Array.from({ length: count }, (_, index) => <svg key={index} viewBox="0 0 24 24" style={{ '--x': `${(index * 37 + 7) % 98}%`, '--y': `${(index * 29 + 9) % 94}%`, '--size': `${index % 4 === 0 ? 28 : index % 3 === 0 ? 17 : 9}px`, '--delay': `${index * -.63}s`, '--duration': `${3 + index % 4}s` } as React.CSSProperties}><path d="M12 0C13.8 8.2 15.8 10.2 24 12C15.8 13.8 13.8 15.8 12 24C10.2 15.8 8.2 13.8 0 12C8.2 10.2 10.2 8.2 12 0Z" fill="currentColor" /></svg>)}</div>;
}

function Ribbons() {
  return <div className="ribbon-flow" aria-hidden="true"><svg viewBox="0 0 1200 240" fill="none" preserveAspectRatio="none"><path d="M-60 185C180-100 270 310 530 110S930-50 1260 150" stroke="#bfded1" strokeWidth="20" /><path d="M-60 185C180-100 270 310 530 110S930-50 1260 150" stroke="#f9fff9" strokeWidth="1" /><path d="M-40 80C220 300 300-90 630 130S1030 280 1240 50" stroke="#e7c4d5" strokeWidth="13" /><path d="M-40 80C220 300 300-90 630 130S1030 280 1240 50" stroke="#fff8ed" strokeWidth="1" /><path d="M-40 210C290 50 350 240 700 75S1030 90 1250 185" stroke="#c9c1e1" strokeWidth="7" /><path d="M-40 198C290 38 350 228 700 63S1030 78 1250 173" stroke="#d6bc79" strokeWidth="1" /></svg></div>;
}

export default function App() {
  const [category, setCategory] = useState<NewsCategory>('ALL');
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<ModalContent | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    const elements = document.querySelectorAll('.news-section, .feature-card, .about-section, .section-title-row, .member-card, .music-section, .closing-section');
    elements.forEach(element => {
      element.classList.add('reveal');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach(element => element.classList.remove('reveal', 'is-visible'));
    };
  }, []);
  useEffect(() => {
    if (!modal) return;
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    dialog?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previous;
      if (trigger instanceof HTMLElement && trigger.getClientRects().length) trigger.focus({ preventScroll: true });
      else if (trigger instanceof HTMLElement && trigger.closest('.main-nav')) document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
    };
  }, [modal]);
  const openNews = (item: typeof news[number]) => setModal({ eyebrow: `${item.date} / ${item.category}`, title: item.title, body: item.body });
  const fanclub = () => setModal({ eyebrow: 'OFFICIAL FANCLUB', title: 'もっと近くで、きみと。', body: 'きらりんく！公式ファンクラブは、ただいまオープンに向けて準備中です。\nメンバーの日常がのぞける限定コンテンツや、きみだけへの特別なメッセージを企画しています。\n入会方法・オープン日は、公式サイトのNEWSでお知らせします。もう少しだけ、待っていてね！' });
  const filtered = news.filter((item) => category === 'ALL' || item.category === category);

  return (
    <div id="home">
      <div className="top-line" />
      <header className="site-header">
        <Logo />
        <nav id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="メインナビゲーション">
          <div className="nav-intro"><Icon name="star" size={17} /><span>きみとつながる、物語の入り口。</span></div>
          {[['NEWS', 'news'], ['ABOUT', 'about'], ['MEMBER', 'members'], ['MUSIC', 'music']].map(([name, id], index) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><span className="nav-number">0{index + 1}</span>{name}<span className="nav-dot" /></a>)}
          <button className="fanclub-button" onClick={() => { setMenuOpen(false); fanclub(); }}><Icon name="star" size={14} /> FANCLUB <Icon name="arrow" size={16} /></button>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}><span className="menu-jewel"><Icon name="star" size={11} /></span><Icon name={menuOpen ? 'close' : 'menu'} /><small>{menuOpen ? 'CLOSE' : 'MENU'}</small></button>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-heading">
          <Sparkles count={26} />
          <div className="hero-art"><picture><source media="(max-width: 760px)" srcSet="/images/kiralink-mobile.webp" width={1024} height={1536} /><img src="/images/kiralink-wide.webp" alt="6つの個性がつながる「きらりんく！」の集合ビジュアル" fetchPriority="high" width={1536} height={1024} /></picture></div>
          <span className="hero-star star-one">✦</span><span className="hero-star star-two">✧</span>
          <div className="hero-copy">
            <p className="eyebrow"><span /> SIX COLORS, ONE HEART.</p>
            <p className="debut-label">2027.01.01 DEBUT</p>
            <h1 id="hero-heading">新しい時代に…<br />きみと僕たちをつなぐ、<br /><span className="highlight">はじまりのメロディ。</span></h1>
            <p className="hero-description">6つの個性がつながって、ひとつのきらめきに。<br />僕たちと一緒に、新しい物語をはじめよう！</p>
            <a className="pill-button primary-button" href="#members">MEET THE MEMBERS <span><Icon name="arrow" size={18} /></span></a>
            <div className="six-dots">{members.map(m => <i key={m.name} style={{ background: m.color }} />)}<span>きっと見つかる、キミの一番星</span></div>
          </div>
          <div className="hero-bottom"><span>YOUR EVERYDAY, A LITTLE MORE SPARKLE.</span><div className="hero-index"><b>01</b><span /><span className="index-total">01</span></div></div>
          <a className="scroll-indicator" href="#news">SCROLL DOWN <span>↓</span></a>
        </section>

        <div className="ticker" aria-hidden="true"><div>{Array.from({ length: 4 }, (_, i) => <span key={i}>きみとつながる、きらめく世界。<Icon name="star" size={15} /><b>WE ARE KIRALINK!</b><Icon name="star" size={15} /></span>)}</div></div>

        <section id="news" className="news-section section-wrap">
          <div className="news-heading"><p className="eyebrow">WHAT’S NEW?</p><h2>NEWS<span>!</span></h2><p className="section-jp">僕たちの最新情報をお届け</p><button className="text-link desktop-more" onClick={() => setExpanded(!expanded)}>{expanded ? 'CLOSE' : 'VIEW ALL'}<span><Icon name="arrow" size={16} /></span></button></div>
          <div className="news-content">
            <div className="news-tabs" role="tablist" aria-label="ニュースのカテゴリー">{(['ALL', 'NEWS', 'MUSIC', 'EVENT'] as const).map(tab => <button key={tab} role="tab" aria-selected={category === tab} className={category === tab ? 'active' : ''} onClick={() => setCategory(tab)}>{tab}</button>)}</div>
            <div className="news-list">{filtered.slice(0, expanded ? undefined : 3).map(item => <button key={item.title} className="news-item" onClick={() => openNews(item)}><time>{item.date}</time><span className={`category-tag tag-${item.category.toLowerCase()}`}>{item.category}</span><span className="news-title">{item.title}</span><Icon name="arrow" size={18} /></button>)}</div>
          </div>
        </section>

        <section className="feature-section section-wrap" aria-label="ピックアップ">
          {features.map((feature, index) => (
            <button key={feature.theme} className={`feature-card ticket-card ticket-${feature.theme}`} aria-haspopup="dialog" onClick={() => 'newsIndex' in feature ? openNews(news[feature.newsIndex]) : fanclub()}>
              <span className="ticket-label"><span>{feature.label}</span><span aria-hidden="true">0{index + 1}</span></span>
              <FeatureArt theme={feature.theme} />
              <span className="ticket-copy"><strong>{feature.title}</strong><span>{feature.caption}</span><b>{feature.detail}</b></span>
              <span className="ticket-action">{feature.action}<span><Icon name="arrow" size={19} /></span></span>
            </button>
          ))}
        </section>

        <section id="about" className="about-section">
          <Ribbons />
          <Sparkles count={18} />
          <div className="about-orbit orbit-one" /><div className="about-orbit orbit-two" />
          <p className="eyebrow">HELLO, WE ARE</p><h2>6人だから、<span>叶えられるきらめき。</span></h2>
          <p>笑ったり、夢中になったり、ときにはドキドキしたり。<br />きみの毎日を、ちょっと特別にする6人組アイドル。<br />色とりどりの想いをつないで、まだ見たことのない未来へ。</p>
          <div className="about-signature">きみと、きらり。<span>✦</span></div>
          <div className="constellation" aria-hidden="true">{members.map(member => <span key={member.name} style={{ color: member.color }}><Icon name="star" size={16} /></span>)}</div>
        </section>

        <section style={{ boxShadow: "none" }} id="members" className="members-section section-wrap">
          <div className="chapter-label"><span>CHAPTER 01</span><span>OUR SIX STARS</span></div>
          <div className="section-title-row"><div><p className="eyebrow">FIND YOUR SPARKLE</p><h2>MEMBER<span>!</span></h2></div><p className="section-jp">6つのカラー。6つのときめき。</p></div>
          <div className="member-grid">{members.map((member, index) => <button className="member-card" key={member.name} style={{ '--member-color': member.color } as React.CSSProperties} onClick={() => setModal({ eyebrow: member.reading, title: member.name, body: `${member.role}\n\n「${member.quote}」\n\nBIRTHDAY　${member.birthday}`, member: index })}><div className="member-portrait" style={{ backgroundImage: `url(${member.image})` }}><span className="member-number">0{index + 1}</span><span className="member-plus">+</span></div><div className="member-info"><h3>{member.name}</h3><p>{member.reading}</p></div></button>)}</div>
        </section>

        <section id="music" className="music-section section-wrap">
          <Sparkles count={16} />
          <div className="album-art"><img src="/images/kirameki-link-jacket-wide.webp" alt="きらりんく！ 1st Digital Single「きらめきリンク」ジャケット。余白を広く取った6人の集合イラスト。" loading="lazy" /><span className="album-caption">THE FIRST CHAPTER — 2027.01.01</span></div>
          <div className="music-info"><p className="eyebrow">OUR FIRST MELODY</p><h2>MUSIC<span>!</span></h2><span className="release-label">1st DIGITAL SINGLE</span><h3>きらめきリンク</h3><p>新しい時代に…きみと僕たちをつなぐ、はじまりのメロディ。</p><p className="release-date">2027.01.01 RELEASE</p><button className="pill-button primary-button" onClick={() => openNews(news[1])}>RELEASE INFO <span><Icon name="arrow" size={18} /></span></button></div>
        </section>

        <section className="closing-section"><Ribbons /><Sparkles count={18} /><span>✧</span><p>きみがいるから、もっと輝ける。</p><a href="#home">OUR STORY STARTS HERE! <Icon name="arrow" size={22} /></a><span>✦</span></section>
      </main>
      <footer className="site-footer"><Logo /><p>6つの個性、ひとつのきらめき。</p><a href="#home" className="back-top" aria-label="ページの先頭へ"><Icon name="star" size={12} /><span>↑</span><small>TOP</small></a><small>© 2026 KIRALINK! PROJECT</small><span className="fiction-note">このサイトは架空のアイドルプロジェクトです。</span></footer>
      {modal && <dialog ref={dialogRef} className="detail-modal ornate-dialog" aria-labelledby="modal-title" onCancel={event => { event.preventDefault(); setModal(null); }} onClick={event => { if (event.target === event.currentTarget) setModal(null); }}
        style={{ '--seal': modal.member !== undefined ? members[modal.member].color : modal.eyebrow.includes('EVENT') ? '#efcb9c' : modal.eyebrow.includes('FANCLUB') ? '#efbfd3' : '#afd0bd' } as React.CSSProperties}>
        <div className="dispatch">
          <header className="dispatch-header">
            <button className="modal-close" aria-label="閉じる" onClick={() => setModal(null)} autoFocus><Icon name="close" /></button>
            <div className="dispatch-crest" aria-hidden="true"><span>✧</span><i><Icon name={modal.eyebrow.includes('MUSIC') ? 'music' : 'star'} size={24} /></i><span>✧</span></div>
            <p className="dispatch-label">{modal.eyebrow}</p>
            <h2 id="modal-title">{modal.title}</h2>
          </header>
          <div className="dispatch-content">
            {modal.member !== undefined && <img className="modal-fullbody" src={members[modal.member].fullImage} alt={`${members[modal.member].name}の全身イラスト`} onError={event => { event.currentTarget.hidden = true; event.currentTarget.nextElementSibling?.removeAttribute('hidden'); }} />}
            {modal.member !== undefined && <p hidden>全身イラストを表示できませんでした。</p>}
            <p className="modal-body">{modal.body}</p>
            <div className="dispatch-colors" aria-hidden="true">{members.map(member => <i key={member.name} style={{ background: member.color }} />)}</div>
            <button className="pill-button modal-dismiss" onClick={() => setModal(null)}>閉じる <Icon name="close" size={17} /></button>
          </div>
        </div>
      </dialog>}
    </div>
  );
}
