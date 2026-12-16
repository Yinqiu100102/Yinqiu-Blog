import { useT } from '../context/Prefs';
import { useSiteNav } from '../context/SiteNav';
import { En, TranslateNote, Zh } from '../components/LangVariant';
import { Panel } from '../components/Panel';
import { Giscus } from '../components/Giscus';
import { IconArrowLeft, IconClockSmall, IconPlay } from '../components/icons';

const REPO_LINK = 'https://github.com/Yinqiu100102/HyperStatus';
const DEMO_POSTER = 'images/hyperstatus-demo.jpg';
const DEMO_VIDEO = 'images/hyperstatus-follow.webm';

function VideoAttachment({ alt }: { alt: string }) {
  const t = useT();
  const src = `${import.meta.env.BASE_URL}${DEMO_VIDEO}`;
  const poster = `${import.meta.env.BASE_URL}${DEMO_POSTER}`;
  return (
    <div className="video-attach">
      <a
        className="video-attach-main"
        href={src}
        data-lb-video
        data-lb-poster={poster}
        aria-label={alt}
      >
        <span className="video-attach-icon" aria-hidden="true">
          <IconPlay />
        </span>
        <span className="video-attach-info">
          <strong>hyperstatus-follow.webm</strong>
          <span>{t('演示视频 · 24 秒 · 3.6 MB')}</span>
        </span>
      </a>
      <a className="video-attach-download" href={src} download>
        {t('下载')}
      </a>
    </div>
  );
}

/* 应用界面截图：文案在这里手写，路径统一走 BASE_URL */
const UI_SHOTS = [
  { img: 'home', zh: '首页：模块激活状态', en: 'Home: activation status' },
  { img: 'func', zh: '功能：小横条 / 状态栏', en: 'Features: pill and status bar' },
  { img: 'pill', zh: '小横条功能设置', en: 'Pill feature settings' },
  { img: 'sb', zh: '状态栏功能与图标开关', en: 'Status bar follow and per-icon switches' },
  { img: 'theme', zh: '主题设置', en: 'Theme settings' },
  { img: 'about', zh: '关于：版本、仓库与致谢', en: 'About: version, repo and credits' }
];

function UiGrid({ lang }: { lang: 'zh' | 'en' }) {
  return (
    <ul className="shot-grid">
      {UI_SHOTS.map((shot) => {
        const text = lang === 'zh' ? shot.zh : shot.en;
        return (
          <li key={shot.img}>
            <img
              src={`${import.meta.env.BASE_URL}images/ui-${shot.img}.jpg`}
              alt={text}
              loading="lazy"
              decoding="async"
            />
            <span>{text}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function HyperStatusPost() {
  const t = useT();
  const { go } = useSiteNav();

  return (
    <main className="post-main container">
      <a className="post-back" href="#/posts" onClick={(e) => { e.preventDefault(); go('/posts'); }}>
        <IconArrowLeft />
        {t('返回文章列表')}
      </a>

      <Panel className="panel-title" label={t('HyperStatus项目日志')}>
        <h1>{t('HyperStatus项目日志：把澎湃3.0的状态栏跟随搬回4.0')}</h1>
        <div className="post-meta post-meta-dates">
          <Zh>
            <span className="date">
              <IconClockSmall />
              发布 2026-12-14
            </span>
          </Zh>
          <En>
            <span className="date">
              <IconClockSmall />
              Published 2026-12-14
            </span>
          </En>
          <span className="tags">
            <span className="tag">{'#'}{t('项目记录')}</span>
            <span className="tag">{'#'}{t('动效')}</span>
            <span className="tag">{'#'}{t('系统')}</span>
          </span>
        </div>
      </Panel>

      <TranslateNote />

      <Panel title={t('这是什么')}>
        <Zh className="article-body">
          <p>
            <strong>HyperStatus</strong>
            是一个给小米澎湃 OS 用的 LSPosed 模块。它不改系统 APK，只在运行时 hook，卸载就还原；也不接管触摸和手势。
          </p>
          <p>它做三件事：</p>
          <ul>
            <li>
              <strong>状态栏跟随应用动画</strong>：打开、关闭应用时，状态栏跟着应用卡片一起缩放、位移、归位。
              澎湃 3.0 自带这个效果，4.0 上没了，我把它在 4.0 上重新做了出来（还标着「实验」）。
            </li>
            <li>
              <strong>状态栏图标隐藏</strong>：电池、信号、Wi-Fi、蓝牙等逐项开关，还能设成「仅在控制中心显示」。
            </li>
            <li>
              <strong>桌面隐藏小横条</strong>：桌面不画手势小横条，进应用自动恢复；小横条还能挂在应用卡片上，
              跟着一起缩放位移。
            </li>
          </ul>
          <p>
            仓库：
            <a href={REPO_LINK} target="_blank" rel="noopener">
              {REPO_LINK}
            </a>
          </p>
          <figure className="article-figure">
            <VideoAttachment alt="HyperStatus 状态栏跟随开启后的完整演示：打开应用、回到桌面、下拉控制中心" />
            <figcaption>完整演示（24 秒）：桌面 → 打开应用 → 回桌面 → 下拉控制中心</figcaption>
          </figure>
          <blockquote>一句话：3.0 有、4.0 没了的东西，用 hook 把它原样补回来。</blockquote>
        </Zh>

        <En className="article-body">
          <p>
            <strong>HyperStatus</strong> is an LSPosed module for Xiaomi's HyperOS. It doesn't patch
            system APKs, doesn't take over touch or gestures — it only hooks at runtime, and
            uninstalling restores everything.
          </p>
          <p>It does three things:</p>
          <ul>
            <li>
              <strong>Status bar follows the app animation</strong>: when you open or close an app,
              the status bar scales, moves and settles with the app card. HyperOS 3.0 did this
              natively; 4.0 dropped it, and I rebuilt it on 4.0 (still marked "experimental").
            </li>
            <li>
              <strong>Hide status bar icons</strong>: battery, signal, Wi-Fi, Bluetooth and more,
              each with its own switch, plus an "only show in Control Center" mode.
            </li>
            <li>
              <strong>Hide the home-screen gesture pill</strong>: the pill isn't drawn on the home
              screen and comes back inside apps; it can also ride on the app card and scale with it.
            </li>
          </ul>
          <p>
            Repository:{' '}
            <a href={REPO_LINK} target="_blank" rel="noopener">
              {REPO_LINK}
            </a>
          </p>
          <figure className="article-figure">
            <VideoAttachment alt="Full HyperStatus status bar follow demo: open an app, back to home, pull down Control Center" />
            <figcaption>完整演示（24 秒）：桌面 → 打开应用 → 回桌面 → 下拉控制中心</figcaption>
          </figure>
          <blockquote>
            One line: whatever 3.0 had and 4.0 lost, I try to put it back with hooks.
          </blockquote>
        </En>
      </Panel>

      <Panel title={t('问题出在哪：函数没删，只是没人调')}>
        <Zh className="article-body">
          <p>
            澎湃 3.0 的跟随逻辑，核心是 <strong>两块状态栏窗口</strong>：<code>mStatusBar[0]</code>{' '}
            给桌面用，<code>mStatusBar[1]</code>（<code>type=2041</code>、<code>title="StatusBar1"</code>）
            给应用任务用。开合应用时，系统自己的 <code>animateStatusBarTo()</code> 逐帧驱动两块栏的
            alpha 和位置，视觉上就是「状态栏跟着卡片走」。
          </p>
          <p>
            到了 4.0，代码还在，但 SystemUI <strong>只创建了第一块</strong>。于是{' '}
            <code>getAppTaskBar()</code> 永远是 null，<code>startStatusBarAnimation</code> 一进门就在{' '}
            <code>isTaskBarReady()</code> 返回，整段跟随变成死代码。
          </p>
          <p>还有一道静态门控，实测值是 <code>MULTIS_STATUSBAR_ENABLED() = false</code>。所以光放开开关没用，必须先把「第二块栏」本身补出来。</p>
          <p>
            小横条是同一回事：3.0 的 <code>MiuiNavigationBarController</code> 会给每个应用任务挂一块导航栏容器
            （<code>Task.mNavBarParent</code>），4.0 把控制器删了，但字段还在。
          </p>
        </Zh>

        <En className="article-body">
          <p>
            The follow logic in HyperOS 3.0 is built around <strong>two status bar windows</strong>:{' '}
            <code>mStatusBar[0]</code> for the home screen and <code>mStatusBar[1]</code> (
            <code>type=2041</code>, <code>title="StatusBar1"</code>) for app tasks. The system's own{' '}
            <code>animateStatusBarTo()</code> drives both bars' alpha and position frame by frame.
          </p>
          <p>
            In 4.0 the code is still there, but SystemUI <strong>only creates the first one</strong>,
            so <code>getAppTaskBar()</code> is always null and <code>startStatusBarAnimation</code>{' '}
            returns at <code>isTaskBarReady()</code> — the feature is dead code.
          </p>
          <p>
            There is also a static gate, measured as <code>MULTIS_STATUSBAR_ENABLED() = false</code>.
            Flipping it alone does nothing; the second bar has to be recreated first.
          </p>
          <p>
            The gesture pill tells the same story: 3.0's <code>MiuiNavigationBarController</code>{' '}
            attached a navigation bar container to every app task (<code>Task.mNavBarParent</code>);
            4.0 deleted the controller but kept the field.
          </p>
        </En>
      </Panel>

      <Panel title={t('第一步：从 3.0 的包里找答案')}>
        <Zh className="article-body">
          <p>
            要 1:1 复刻，得先看 3.0 怎么写。3.0 的 <code>system_ext.img</code> 是 EROFS 格式，Windows
            上 7-Zip 解不开，于是推到手机上自己挂载，再把 <code>miui-services.jar</code> 拿出来反编译：
          </p>
          <pre>
            <code>{`adb push system_ext.img /data/local/tmp/
adb shell su -c "mount -t erofs -o loop,ro \\
  /data/local/tmp/system_ext.img /mnt/erofs"
adb pull /mnt/erofs/system_ext/framework/miui-services.jar`}</code>
          </pre>
          <p>
            关键收获在 <code>MiuiNavigationBarController.calculateAppSurface</code>：它从{' '}
            <code>Task.mNavBarParent</code> 取「每任务的导航栏容器」，两块栏的表面做{' '}
            <strong>alpha 交叉淡入淡出</strong>，全文没有一个 <code>reparent</code> 调用 —— 搬运全靠
            WM 自己动画任务容器。这直接决定了两条功能的最终做法：<strong>自建容器，把镜像挂进去</strong>，而不是搬真身。
          </p>
        </Zh>

        <En className="article-body">
          <p>
            To reproduce it 1:1, I first had to see how 3.0 did it. Its <code>system_ext.img</code> is
            an EROFS image that 7-Zip can't open on Windows, so I pushed it to the phone, mounted it
            there, and pulled <code>miui-services.jar</code> to decompile:
          </p>
          <pre>
            <code>{`adb push system_ext.img /data/local/tmp/
adb shell su -c "mount -t erofs -o loop,ro \\
  /data/local/tmp/system_ext.img /mnt/erofs"
adb pull /mnt/erofs/system_ext/framework/miui-services.jar`}</code>
          </pre>
          <p>
            The key find is <code>MiuiNavigationBarController.calculateAppSurface</code>: it takes the
            per-task container from <code>Task.mNavBarParent</code> and cross-fades the two bar
            surfaces. There is no <code>reparent</code> call in it — WM animates the task container
            itself. That settled both features: <strong>build the container and mirror into it</strong>,
            never move the real bar.
          </p>
        </En>
      </Panel>

      <Panel title={t('走过的弯路')}>
        <Zh className="article-body">
          <p>最早的想法很朴素：把真状态栏挪到应用窗口上去。结果一路失败：</p>
          <ul>
            <li>
              <code>setMatrix</code> / <code>setPosition</code> 改状态栏 —— 被 WM 每帧布局覆盖，画面纹丝不动。
            </li>
            <li>
              reparent 真状态栏到 <code>Task.getStatusBarParent()</code> —— 事务成功，但看不见。
            </li>
            <li>
              调 3.0 原生的 <code>reparentStausBarToAppTask(task)</code> —— 被 <code>MULTIS_STATUSBAR_ENABLED=false</code> 拦住，没有动画。
            </li>
          </ul>
          <p>
            唯一验证有效的是 <code>setAlpha</code>：强设成 0 画面确实消失，但位置和父子关系会被 WM 收回。
            结论就是：<strong>不能搬真身，得按 3.0 的双栏架构来</strong>。
          </p>
          <p>
            中间还用 <code>SurfaceControl.mirrorSurface</code> 做过一版「镜像复制条」：复制一份状态栏挂到应用窗口，
            真栏同帧挪出屏幕。能看到跟随，但收尾特别难 —— 真栏位置 WM 每帧写回，隐藏期间要自己每 16ms
            重写事务，漏一个收尾信号真栏就留在屏幕外。
          </p>
        </Zh>

        <En className="article-body">
          <p>The first instinct was simple: move the real status bar onto the app window. It failed:</p>
          <ul>
            <li>
              <code>setMatrix</code> / <code>setPosition</code> on the bar — overwritten by WM layout
              every frame, nothing moves.
            </li>
            <li>
              Reparenting the real bar to <code>Task.getStatusBarParent()</code> — transactions succeed
              but nothing shows.
            </li>
            <li>
              Calling 3.0's native <code>reparentStausBarToAppTask(task)</code> — blocked by{' '}
              <code>MULTIS_STATUSBAR_ENABLED=false</code>.
            </li>
          </ul>
          <p>
            The only thing that provably worked was <code>setAlpha</code>: forcing 0 hides the bar,
            but position and parentage get reclaimed by WM. Conclusion:{' '}
            <strong>don't move the real bar; follow 3.0's two-bar architecture</strong>.
          </p>
          <p>
            There was also a mirror stopgap: copy the bar with <code>SurfaceControl.mirrorSurface</code>,
            put the copy on the app window and push the real bar off-screen. It did follow, but
            settling was fragile — WM rewrites the real bar's position every frame, so the
            transaction had to be redone every 16 ms, and one missed finish signal left the bar
            off-screen.
          </p>
        </En>
      </Panel>

      <Panel title={t('状态栏跟随：把 StatusBar1 造出来')}>
        <Zh className="article-body">
          <p>最终方案分 SystemUI 和 system_server 两边，各自只做自己该做的事。</p>
          <h3>SystemUI 侧：补出第二块窗口</h3>
          <p>
            <code>LayoutParams</code> 不自己拼，直接问 Home 栏的 <code>StatusBarWindowControllerImpl</code>{' '}
            要 <code>getBarLayoutParamsForRotation(rotation)</code> 的成品，只改两处：
          </p>
          <pre>
            <code>{`// 从 Home 栏抄一份成品 LP，只改 type 和 title
params.type  = 2041;            // TYPE_MIUI_STATUS_BAR_APP
params.title = "StatusBar1";    // 末位字符决定 WM 分到 mStatusBar[1]

// 四个旋转各拷贝一份独立对象，否则 paramsForRotation 会自引用`}</code>
          </pre>
          <p>
            窗口内容先放一个透明 View 占槽位即可，<strong>真正的像素</strong>由 system_server 侧把 Home
            栏的镜像表面挂进这块窗口来提供。
          </p>
          <h3>system_server 侧：放开开关、抢到窗口</h3>
          <ol>
            <li>把 <code>MULTIS_STATUSBAR_ENABLED()</code> 放开为 true，让原生双栏通路跑起来。</li>
            <li>
              在 <code>DisplayPolicy.addWindowLw</code> 抓到 <code>type=2041</code> 的窗口后，做可见性处理：
              <code>updateStatusBar()</code> → <code>enableStatusBarVisibility(1)</code> →{' '}
              <code>WindowState.show(false, true)</code> → <code>updateSystemBarAttributes()</code>。
            </li>
            <li>之后把几何和 alpha 全交还给系统，模块不写任何插值参数。</li>
          </ol>
          <p>
            跑通时自检串里 <code>isAppTaskBarReady()</code>、<code>appBarParentIsValid()</code> 都为 true，
            <code>animateStatusBarTo</code> 每帧驱动 <code>updateHomeBarAlpha</code>，就知道路对了。
          </p>
        </Zh>

        <En className="article-body">
          <p>The final design is split between SystemUI and system_server, each doing only its part.</p>
          <h3>SystemUI side: create the second window</h3>
          <p>
            Don't hand-build the <code>LayoutParams</code>. Ask the home bar's{' '}
            <code>StatusBarWindowControllerImpl</code> for the finished{' '}
            <code>getBarLayoutParamsForRotation(rotation)</code> and change two fields:
          </p>
          <pre>
            <code>{`// copy a finished LP from the Home bar, change two fields
params.type  = 2041;            // TYPE_MIUI_STATUS_BAR_APP
params.title = "StatusBar1";    // last char decides the mStatusBar[1] slot

// one independent copy per rotation, or paramsForRotation self-references`}</code>
          </pre>
          <p>
            A transparent View is enough to claim the slot; <strong>the actual pixels</strong> come
            from system_server, which mirrors the home bar's surface into the window.
          </p>
          <h3>system_server side: open the gate, claim the window</h3>
          <ol>
            <li>
              Force <code>MULTIS_STATUSBAR_ENABLED()</code> to true so the native two-bar path runs.
            </li>
            <li>
              Catch the <code>type=2041</code> window in <code>DisplayPolicy.addWindowLw</code> and
              make it visible: <code>updateStatusBar()</code> →{' '}
              <code>enableStatusBarVisibility(1)</code> → <code>WindowState.show(false, true)</code>{' '}
              → <code>updateSystemBarAttributes()</code>.
            </li>
            <li>Hand geometry and alpha back to the system; the module writes no interpolation.</li>
          </ol>
          <p>
            When the self-check shows <code>isAppTaskBarReady()</code> and{' '}
            <code>appBarParentIsValid()</code> true and <code>animateStatusBarTo</code> drives{' '}
            <code>updateHomeBarAlpha</code> every frame, the route is right.
          </p>
        </En>
      </Panel>

      <Panel title={t('小横条跟随：照 3.0 自建每任务容器')}>
        <Zh className="article-body">
          <p>
            小横条是同一套思路的第二个应用：照着 3.0 的 <code>CreateBarRunnable</code> 给每个任务自建一个
            「NavigationBar Container of Task」，把导航栏镜像挂进去：
          </p>
          <pre>
            <code>{`// 容器父层 = 任务的 SurfaceControl
setContainerParent(task.getSurfaceControl());
setLayer(0x7ffffff5)          // 3.0 同款层级

// 把导航栏表面镜像挂进容器（不是搬真栏）
mirror = SurfaceControl.mirrorSurface(navBarSurface);
tx.reparent(mirror, taskContainer);
tx.show(mirror).setAlpha(mirror, 1);`}</code>
          </pre>
          <p>
            容器由 WM 的卡片动画带着走，镜像跟着伸缩，收尾时还回去；快速连续开合时按「挂载对象 + 代际」配对，
            避免两次过渡互相撤掉对方的镜像。
          </p>
        </Zh>

        <En className="article-body">
          <p>
            The gesture pill is the same idea a second time: build a "NavigationBar Container of
            Task" per task like 3.0's <code>CreateBarRunnable</code>, and mirror the nav bar into it:
          </p>
          <pre>
            <code>{`// container parent = the task's SurfaceControl
setContainerParent(task.getSurfaceControl());
setLayer(0x7ffffff5)          // same layer 3.0 uses

// mirror the nav bar surface into the container (don't move it)
mirror = SurfaceControl.mirrorSurface(navBarSurface);
tx.reparent(mirror, taskContainer);
tx.show(mirror).setAlpha(mirror, 1);`}</code>
          </pre>
          <p>
            WM animates the container with the card, the mirror scales along, and it's released when
            the transition ends; quick open/close pairs are matched by mount target and generation so
            they can't tear down each other's mirror.
          </p>
        </En>
      </Panel>

      <Panel title={t('图标隐藏和激活状态')}>
        <Zh className="article-body">
          <p>
            图标隐藏走小米自己的 <code>MiuiIconManagerUtils</code> 屏蔽表：<code>RIGHT_BLOCK_LIST</code>{' '}
            管状态栏右侧，<code>CONTROL_CENTER_BLOCK_LIST</code> 管控制中心。「全局关闭」两张表都加，
            「仅控制中心显示」只加右边那张。
          </p>
          <p>
            另一个问题是：应用进程里没法直接问 LSPosed「模块有没有生效」，因为模块 APK 没被注入自己的进程。
            以前读开关判断，结果界面永远显示「已激活」。现在改成一次握手：
          </p>
          <pre>
            <code>{`应用侧写随机 token → hidepill_probe
SystemUI 侧 ContentObserver 看到变化
  → 原样写回 hidepill_ack
应用侧收到 ack == 自己的 token 才算「已激活」`}</code>
          </pre>
        </Zh>

        <En className="article-body">
          <p>
            Icon hiding uses Xiaomi's <code>MiuiIconManagerUtils</code> block lists:{' '}
            <code>RIGHT_BLOCK_LIST</code> for the status bar and{' '}
            <code>CONTROL_CENTER_BLOCK_LIST</code> for Control Center. "Hide globally" adds to both;
            "Control Center only" adds only to the right one.
          </p>
          <p>
            The app process can't ask LSPosed whether the module is live — the module APK isn't
            injected into its own process. Older code read a setting instead, so the UI always said
            "active". It now uses a handshake:
          </p>
          <pre>
            <code>{`app writes a random token → hidepill_probe
SystemUI ContentObserver sees the change
  → writes the token back to hidepill_ack
app treats ack == its own token as "active"`}</code>
          </pre>
        </En>
      </Panel>

      <Panel title={t('调试：一行命令看全状态')}>
        <Zh className="article-body">
          <p>
            这个项目最大的成本是「调试信号弱」：转场只有几百毫秒，事后截图基本抓不到。所以所有运行状态都写成自检串，
            存进 <code>Settings.Global</code>，一行就能看全：
          </p>
          <pre>
            <code>{`adb shell settings get global hidepill_follow_diag
adb shell settings get global hidepill_appbar_diag
adb shell settings get global hidepill_sb_diag
adb logcat -s HidePill`}</code>
          </pre>
          <p>
            看动画细节时先把系统动画放慢 10 倍（<code>window_animation_scale</code> 等三个值），验完改回 1。
          </p>
          <p>关于入口有几个实测结论，下次直接用：</p>
          <ul>
            <li>
              <code>Transition#handleLegacyRecentsStartBehavior</code> 只在开机时调一次，开合应用不走这条路。
            </li>
            <li>
              <code>Transition#play</code> / <code>TransitionController#startTransition</code> 从不被调用。
            </li>
            <li>
              <code>Transition#onTransactionReady</code> 每次都调，但不传 TransitionInfo，数据得从{' '}
              <code>Transition.mChanges</code> 里自己挖。
            </li>
          </ul>
        </Zh>

        <En className="article-body">
          <p>
            The biggest cost of this project was weak debugging signal: a transition lasts a few
            hundred milliseconds, so post-hoc screenshots rarely catch anything. All runtime state is
            written as self-check strings into <code>Settings.Global</code> — one command shows it
            all:
          </p>
          <pre>
            <code>{`adb shell settings get global hidepill_follow_diag
adb shell settings get global hidepill_appbar_diag
adb shell settings get global hidepill_sb_diag
adb logcat -s HidePill`}</code>
          </pre>
          <p>
            Slow system animations down 10x while inspecting (<code>window_animation_scale</code> and
            the other two scales), then set them back to 1.
          </p>
          <p>A few measured facts about entry points worth keeping:</p>
          <ul>
            <li>
              <code>Transition#handleLegacyRecentsStartBehavior</code> runs once at boot; app
              open/close never goes through it.
            </li>
            <li>
              <code>Transition#play</code> / <code>TransitionController#startTransition</code> are
              never called.
            </li>
            <li>
              <code>Transition#onTransactionReady</code> is called every time but without a
              TransitionInfo — dig the data out of <code>Transition.mChanges</code>.
            </li>
          </ul>
        </En>
      </Panel>

      <Panel title={t('一个必须记住的坑')}>
        <Zh className="article-body">
          <p>
            模块要同时跑在 <code>system_server</code> 和 SystemUI 里，作用域要同时勾选「系统」和「系统界面」。
            但 system_server 侧<strong>不能</strong>在 <code>handleLoadPackage</code> 里直接干活，也不能调{' '}
            <code>ActivityThread.systemMain()</code> —— 那时系统还在 <code>installSystemProviders</code>，
            provider 安装失败会让 system_server 无限崩溃重启。正确做法是等 <code>Application.onCreate</code>：
          </p>
          <pre>
            <code>{`XposedHelpers.findAndHookMethod("android.app.Application",
    cl, "onCreate", new XC_MethodHook() {
        protected void afterHookedMethod(MethodHookParam p) {
            FollowNative.start(cl, (Context) p.thisObject);
        }
    });`}</code>
          </pre>
          <p>改 system_server 侧的代码之后，必须整机重启才生效，只重启 SystemUI 不够。</p>
        </Zh>

        <En className="article-body">
          <p>
            The module runs in both <code>system_server</code> and SystemUI, so scope must include
            "System" and "System UI". But system_server must <strong>never</strong> do work directly
            in <code>handleLoadPackage</code>, nor call <code>ActivityThread.systemMain()</code> —
            the system is still in <code>installSystemProviders</code> there, and it crash-loops.
            Wait for <code>Application.onCreate</code> instead:
          </p>
          <pre>
            <code>{`XposedHelpers.findAndHookMethod("android.app.Application",
    cl, "onCreate", new XC_MethodHook() {
        protected void afterHookedMethod(MethodHookParam p) {
            FollowNative.start(cl, (Context) p.thisObject);
        }
    });`}</code>
          </pre>
          <p>
            After changing system_server code you must reboot the whole phone — restarting SystemUI
            is not enough.
          </p>
        </En>
      </Panel>

      <Panel title={t('界面：全部交给 MiuiX')}>
        <Zh className="article-body">
          <p>
            设置界面用 Compose 写，样式全部来自 MiuiX，没有 Material 组件。动画一律调用库提供的实现，
            不手写系数曲线 —— 分页切换用库自己的 <code>folmeSpring</code>（damping 0.8 / response 0.3）。
            目前实际跑起来的界面是这样：
          </p>
          <UiGrid lang="zh" />
          <p>
            也踩过几个 UI 的坑：给导航栏加 <code>IconWithSelectedLabel</code> 参数后导航项点不动；玻璃顶栏{' '}
            <code>GlassTopAppBar</code> 不渲染标题。功能开关全部<strong>默认关闭</strong>，总开关和各功能开关严格分离 ——
            当初两个开关复用同一个键，关掉小横条顺手把整个模块也关了。
          </p>
        </Zh>

        <En className="article-body">
          <p>
            The settings UI is Compose, styled entirely with MiuiX, no Material components. All
            animation goes through the library, no hand-tuned curves — page transitions use its own{' '}
            <code>folmeSpring</code> (damping 0.8 / response 0.3). This is what the screens look
            like:
          </p>
          <UiGrid lang="en" />
          <p>
            A few UI pitfalls to know: passing <code>IconWithSelectedLabel</code>-style parameters to
            the navigation bar makes items stop responding to taps, and <code>GlassTopAppBar</code>{' '}
            renders neither title nor background. All feature switches{' '}
            <strong>default to off</strong> and the master switch is separate from feature switches —
            an early bug reused one key for both.
          </p>
        </En>
      </Panel>

      <Panel title={t('版本、命名和文档')}>
        <Zh className="article-body">
          <p>测试期用语义化的 rc 写法：对外版本 <code>0.1.x-rcNN</code>（当前 0.1.1-rc01），某项功能真正可用了才推进 0.1.x；<code>versionCode</code> 只当安装序号，和对外版本号解耦。</p>
          <p>
            文档方面最大的感受是：<strong>每次改动顺手把踩坑写进文档，后面省下的时间远超过写的这几分钟</strong>。
            项目里一份 <code>PROJECT.md</code> 记方向、进度、规范和踩坑，README 当门面，CHANGELOG 记发版。
          </p>
        </Zh>

        <En className="article-body">
          <p>
            A semantic rc scheme during testing: public version <code>0.1.x-rcNN</code> (currently
            0.1.1-rc01), advancing 0.1.x only when a feature is genuinely usable;{' '}
            <code>versionCode</code> is just an install ordinal, decoupled from the public version.
          </p>
          <p>
            The biggest lesson about docs: <strong>writing pitfalls down right after each change
            saves far more than the minutes it takes</strong>. A <code>PROJECT.md</code> tracks
            direction, progress, rules and pitfalls, README is the shopfront, CHANGELOG covers
            releases.
          </p>
        </En>
      </Panel>

      <Panel title={t('目前的进度与下一步')}>
        <Zh className="article-body">
          <p>
            到发这篇的时候（0.1.1-rc01 预发布）：状态栏图标隐藏、桌面隐藏小横条可用；状态栏跟随和小横条跟随可用，
            但状态栏跟随仍标注为实验。只在 HyperOS 4 的真机上验证过，其他机型的系统栏窗口结构可能不同；
            进出最近任务时状态栏不跟随，是为了避免卡片上带出状态栏图标。
          </p>
          <p>
            接下来想把「实验」标签去掉、补上最近任务的判断，继续把 3.0 里其他被 4.0 丢掉的小细节搬回来。
            如果你也在用 HyperOS 4，欢迎去仓库提 issue，带上三条 diag 的内容会好排查很多。
          </p>
        </Zh>

        <En className="article-body">
          <p>
            As of publishing (0.1.1-rc01 pre-release): icon hiding and hiding the home-screen pill
            work; status bar follow and pill follow work too, though status bar follow is still marked
            experimental. Verified only on a real HyperOS 4 device — other models may have different
            system bar window structures. The status bar doesn't follow when entering Recents, to
            avoid dragging status bar icons onto the card.
          </p>
          <p>
            Next: drop the "experimental" label, handle the Recents case, and keep porting other small
            details 3.0 had and 4.0 lost. If you're on HyperOS 4, feel free to open an issue on the
            repo — including the three diag strings makes it much easier to debug.
          </p>
        </En>
      </Panel>

      <section className="post-comments" aria-label={t('评论')}>
        <Zh>
          <h2 className="comments-title">评论</h2>
          <p className="comments-note">
            评论由 GitHub Discussions 提供，需登录 GitHub 账号才能发言。
          </p>
        </Zh>
        <En>
          <h2 className="comments-title">Comments</h2>
          <p className="comments-note">
            Comments are powered by GitHub Discussions. You'll need to sign in with a GitHub account
            to post.
          </p>
        </En>
        <Giscus />
      </section>
    </main>
  );
}
