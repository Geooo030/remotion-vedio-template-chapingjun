import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {type ReactNode, useLayoutEffect, useRef} from "react";
import {AbsoluteFill, Interactive, useCurrentFrame, useVideoConfig} from "remotion";
import {design} from "../../config";

gsap.registerPlugin(useGSAP);

type PortraitMotion = {
  glow: gsap.core.Tween | null;
  grid: gsap.core.Tween | null;
  intro: gsap.core.Timeline | null;
  scan: gsap.core.Tween | null;
};

const emptyMotion = (): PortraitMotion => ({
  glow: null,
  grid: null,
  intro: null,
  scan: null,
});

type VideoFrameTemplateProps = {
  backgroundEffect?: ReactNode;
  stageContent?: ReactNode;
  brandTitle?: string;
  brandMeta?: string;
  windowTitle?: string;
  caption?: string;
  headline?: string;
  supportingText?: string;
  badge?: string;
};

/** 可复用竖屏视频框；中间动画通过 stageContent 注入。 */
export const VideoFrameTemplate: React.FC<VideoFrameTemplateProps> = ({
  backgroundEffect,
  stageContent,
  brandTitle = "CREATIVE LAB",
  brandMeta = "PORTRAIT SYSTEM / 01",
  windowTitle = "CONTENT.OS",
  caption = "主动画内容标题区域",
  headline = "主标题信息区域",
  supportingText = "补充说明与关键信息放在这里",
  badge = "标签 / CTA",
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<PortraitMotion>(emptyMotion());

  useGSAP(
    () => {
      const intro = gsap.timeline({
        paused: true,
        defaults: {duration: 0.72, ease: "power3.out"},
      });

      intro
        .addLabel("frame-in", 0)
        .fromTo(
          cardRef.current,
          {autoAlpha: 0, y: 110, scale: 0.965},
          {autoAlpha: 1, y: 0, scale: 1, duration: 1.05},
          "frame-in",
        )
        .fromTo(
          chromeRef.current,
          {autoAlpha: 0, y: -28},
          {autoAlpha: 1, y: 0, duration: 0.62},
          "frame-in+=0.28",
        )
        .fromTo(
          ".portrait-control",
          {autoAlpha: 0, scale: 0.35},
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.48,
            ease: "back.out(1.7)",
            stagger: 0.09,
          },
          "frame-in+=0.46",
        )
        .addLabel("content-in", 0.62)
        .fromTo(
          viewportRef.current,
          {autoAlpha: 0, scale: 0.985},
          {autoAlpha: 1, scale: 1, duration: 0.78},
          "content-in",
        )
        .fromTo(
          captionRef.current,
          {autoAlpha: 0, y: 32},
          {autoAlpha: 1, y: 0, duration: 0.62},
          "content-in+=0.28",
        )
        .fromTo(
          footerRef.current,
          {autoAlpha: 0, y: 46},
          {autoAlpha: 1, y: 0, duration: 0.76},
          "content-in+=0.48",
        )
        .fromTo(
          badgeRef.current,
          {autoAlpha: 0, x: 32, scale: 0.9},
          {autoAlpha: 1, x: 0, scale: 1, duration: 0.58},
          "content-in+=0.72",
        );

      motionRef.current = {
        intro,
        grid: gsap.fromTo(
          gridRef.current,
          {backgroundPosition: "0px 0px"},
          {
            backgroundPosition: "0px -64px",
            duration: 4.8,
            ease: "none",
            repeat: -1,
            paused: true,
          },
        ),
        scan: gsap.fromTo(
          scanRef.current,
          {autoAlpha: 0, y: -120},
          {
            autoAlpha: 0.72,
            y: 940,
            duration: 4.2,
            ease: "power3.inOut",
            repeat: -1,
            repeatDelay: 1.1,
            paused: true,
          },
        ),
        glow: gsap.fromTo(
          glowRef.current,
          {autoAlpha: 0.22, scale: 0.92},
          {
            autoAlpha: 0.62,
            scale: 1.08,
            duration: 3.6,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            paused: true,
          },
        ),
      };

      return () => {
        motionRef.current = emptyMotion();
      };
    },
    {scope: rootRef},
  );

  useLayoutEffect(() => {
    const time = frame / fps;
    const intro = motionRef.current.intro;
    intro?.totalTime(Math.min(time, intro.duration()), false);
    motionRef.current.grid?.totalTime(time, false);
    motionRef.current.scan?.totalTime(time, false);
    motionRef.current.glow?.totalTime(time, false);
  }, [fps, frame]);

  return (
    <AbsoluteFill
      ref={rootRef}
      style={{
        overflow: "hidden",
        backgroundColor: "#070809",
        color: design.colors.text,
        fontFamily: `${design.fonts.primary}, ${design.fonts.fallback}`,
      }}
    >
      <Interactive.Div
        name="Portrait graphite ambience"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 28%, rgba(47,53,59,0.72) 0%, rgba(19,22,25,0.84) 36%, rgba(7,8,9,0.98) 72%, #040506 100%)",
        }}
      />

      <Interactive.Div
        ref={gridRef}
        name="Portrait moving micro grid"
        style={{
          position: "absolute",
          inset: "-64px 0 0 0",
          backgroundImage:
            "linear-gradient(rgba(147,169,184,0.18) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(147,169,184,0.18) 1.5px, transparent 1.5px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.9) 62%, black 100%)",
          willChange: "background-position",
        }}
      />

      {backgroundEffect}

      <Interactive.Div
        ref={glowRef}
        name="Portrait cyan violet glow"
        style={{
          position: "absolute",
          left: "15%",
          top: "17%",
          width: "70%",
          height: "44%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(105,210,255,0.19) 0%, rgba(117,88,232,0.09) 44%, transparent 72%)",
          filter: "blur(72px)",
          mixBlendMode: "screen",
          transformOrigin: "center center",
          willChange: "transform, opacity",
        }}
      />

      <Interactive.Div
        name="Portrait brand marker"
        style={{
          position: "absolute",
          top: "5.2%",
          right: "7%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "9px",
          color: "rgba(233,239,243,0.86)",
          fontFamily: "'SFMono-Regular', Consolas, monospace",
          letterSpacing: "0.12em",
        }}
      >
        <Interactive.Div name="Portrait brand title" style={{fontSize: "30px", fontWeight: 700}}>
          {brandTitle}
        </Interactive.Div>
        <Interactive.Div
          name="Portrait brand metadata"
          style={{fontSize: "19px", color: "rgba(157,177,190,0.72)"}}
        >
          {brandMeta}
        </Interactive.Div>
      </Interactive.Div>

      <Interactive.Div
        ref={cardRef}
        name="Portrait desktop content frame"
        style={{
          position: "absolute",
          left: "5.4%",
          top: "11.8%",
          width: "89.2%",
          height: "78.2%",
          padding: "12px",
          border: "4px solid rgba(245,247,248,0.96)",
          borderRadius: "34px",
          background: "#ECEDEF",
          boxShadow:
            "0 48px 130px rgba(0,0,0,0.68), 0 0 0 2px rgba(255,255,255,0.20), 0 0 70px rgba(102,191,235,0.10)",
          transformOrigin: "center center",
          willChange: "transform, opacity",
        }}
      >
        <Interactive.Div
          ref={chromeRef}
          name="Portrait window title bar"
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "5.6%",
            minHeight: "102px",
            padding: "0 28px 0 34px",
            border: "4px solid #111315",
            borderRadius: "22px 22px 8px 8px",
            background: "linear-gradient(180deg, #F5F6F7 0%, #DCDDDF 100%)",
            color: "#111315",
            boxShadow: "inset 0 2px 0 rgba(255,255,255,0.92)",
            willChange: "transform, opacity",
          }}
        >
          <Interactive.Div
            name="Portrait window title"
            style={{
              fontFamily: "'SFMono-Regular', Consolas, monospace",
              fontSize: "40px",
              fontWeight: 800,
              letterSpacing: "0.06em",
            }}
          >
            {windowTitle}
          </Interactive.Div>

          <Interactive.Div
            name="Portrait window controls"
            style={{display: "flex", gap: "15px", alignItems: "center"}}
          >
            <Interactive.Div
              name="Portrait minimize control"
              className="portrait-control"
              style={{
                width: "48px",
                height: "48px",
                border: "3px solid rgba(0,0,0,0.18)",
                borderRadius: "12px",
                background: "#2DDC9B",
                boxShadow: "0 4px 0 rgba(0,0,0,0.20)",
              }}
            />
            <Interactive.Div
              name="Portrait neutral control"
              className="portrait-control"
              style={{
                width: "48px",
                height: "48px",
                border: "3px solid rgba(0,0,0,0.18)",
                borderRadius: "12px",
                background: "#F0B942",
                boxShadow: "0 4px 0 rgba(0,0,0,0.20)",
              }}
            />
            <Interactive.Div
              name="Portrait close control"
              className="portrait-control"
              style={{
                width: "48px",
                height: "48px",
                border: "3px solid rgba(0,0,0,0.18)",
                borderRadius: "12px",
                background: "#F05D5E",
                boxShadow: "0 4px 0 rgba(0,0,0,0.20)",
              }}
            />
          </Interactive.Div>
        </Interactive.Div>

        <Interactive.Div
          ref={viewportRef}
          name="Portrait reserved animation viewport"
          style={{
            position: "absolute",
            left: "12px",
            right: "12px",
            top: "calc(5.6% + 12px)",
            height: "59%",
            overflow: "hidden",
            border: "4px solid #111315",
            borderRadius: "8px",
            background:
              "radial-gradient(ellipse at 50% 43%, rgba(39,44,49,0.96) 0%, rgba(17,20,23,0.98) 48%, #070809 100%)",
            boxShadow:
              "inset 0 40px 110px rgba(255,255,255,0.025), inset 0 -45px 120px rgba(0,0,0,0.56)",
            transformOrigin: "center center",
            willChange: "transform, opacity",
          }}
        >
          <Interactive.Div
            name="Portrait viewport fine grid"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(150,174,190,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(150,174,190,0.07) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
              maskImage: "radial-gradient(ellipse at center, black 0%, transparent 76%)",
            }}
          />
          <Interactive.Div
            ref={scanRef}
            name="Portrait GSAP viewport scan"
            style={{
              position: "absolute",
              left: "5%",
              top: "8%",
              width: "90%",
              height: "5px",
              borderRadius: "999px",
              background:
                "linear-gradient(90deg, transparent, rgba(106,213,255,0.72), rgba(238,248,255,0.95), rgba(142,117,245,0.62), transparent)",
              boxShadow:
                "0 0 16px rgba(230,246,255,0.72), 0 0 42px rgba(75,180,239,0.42)",
              willChange: "transform, opacity",
            }}
          />
          {stageContent ?? (
            <Interactive.Div
              name="Portrait empty stage hint"
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                translate: "-50% -50%",
                color: "rgba(156,179,194,0.22)",
                fontFamily: "'SFMono-Regular', Consolas, monospace",
                fontSize: "25px",
                letterSpacing: "0.18em",
                whiteSpace: "nowrap",
              }}
            >
              RESERVED ANIMATION STAGE
            </Interactive.Div>
          )}
        </Interactive.Div>

        <Interactive.Div
          ref={captionRef}
          name="Portrait caption strip"
          style={{
            position: "absolute",
            left: "12px",
            right: "12px",
            top: "calc(64.6% + 12px)",
            height: "8.6%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "4px solid #111315",
            borderTop: "none",
            borderRadius: "0 0 16px 16px",
            background: "#F1F2F3",
            color: "#111315",
            fontSize: "45px",
            fontWeight: 750,
            letterSpacing: "0.01em",
            willChange: "transform, opacity",
          }}
        >
          {caption}
        </Interactive.Div>

        <Interactive.Div
          ref={footerRef}
          name="Portrait headline information panel"
          style={{
            position: "absolute",
            left: "38px",
            right: "38px",
            bottom: "3.2%",
            height: "18%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "17px",
            color: "#101214",
            willChange: "transform, opacity",
          }}
        >
          <Interactive.Div
            name="Portrait primary headline"
            style={{
              width: "76%",
              color: "#28E59B",
              fontSize: "62px",
              fontWeight: 900,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              WebkitTextStroke: "2px #0B1210",
              textShadow: "5px 5px 0 #D9F5EA",
            }}
          >
            {headline}
          </Interactive.Div>
          <Interactive.Div
            name="Portrait supporting headline"
            style={{
              width: "82%",
              fontSize: "40px",
              fontWeight: 750,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            {supportingText}
          </Interactive.Div>
        </Interactive.Div>

        <Interactive.Div
          ref={badgeRef}
          name="Portrait action badge"
          style={{
            position: "absolute",
            right: "5.2%",
            bottom: "8.1%",
            minWidth: "250px",
            height: "76px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 28px",
            border: "3px solid #1EE49A",
            borderRadius: "8px",
            background: "#101614",
            color: "#2BE7A0",
            fontSize: "35px",
            fontWeight: 850,
            boxShadow: "0 0 26px rgba(38,226,154,0.14)",
            willChange: "transform, opacity",
          }}
        >
          {badge}
        </Interactive.Div>
      </Interactive.Div>

      <Interactive.Div
        name="Portrait lower vignette"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 48%, transparent 48%, rgba(0,0,0,0.16) 73%, rgba(0,0,0,0.58) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
