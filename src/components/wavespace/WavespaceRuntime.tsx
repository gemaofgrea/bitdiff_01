"use client";

import { useEffect } from "react";

export function BitDiff01Runtime() {
  useEffect(() => {
    // 1. Ensure HTML classes for Webflow animations
    document.documentElement.classList.add("w-mod-js", "w-mod-ix", "w-mod-ix3");

    // 2. FAQ Accordion Handler (StrictMode-safe with cleanup)
    const faqCards = Array.from(document.querySelectorAll(".singel_tab_wrap"));
    const faqCleanups: Array<() => void> = [];
    faqCards.forEach((card, index) => {
      const qWrap = card.querySelector(".faq_question_wrap") as HTMLElement | null;
      const ansWrap = card.querySelector(".faq_ans_wrap") as HTMLElement | null;
      const icon = card.querySelector(".faq_icon") as HTMLElement | null;

      if (!qWrap || !ansWrap) return;

      qWrap.style.cursor = "pointer";
      ansWrap.style.transition = "max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease";
      ansWrap.style.overflow = "hidden";
      if (icon) icon.style.transition = "transform 0.3s ease";

      // Ensure initial state matches .is-open (first question open by default)
      if (index === 0 || card.classList.contains("is-open")) {
        card.classList.add("is-open");
        ansWrap.style.maxHeight = ansWrap.scrollHeight + 40 + "px";
        ansWrap.style.opacity = "1";
        if (icon) icon.style.transform = "rotate(180deg)";
      } else {
        ansWrap.style.maxHeight = "0px";
        ansWrap.style.opacity = "0";
        if (icon) icon.style.transform = "rotate(0deg)";
      }

      const handleFaqClick = () => {
        const isOpen = card.classList.contains("is-open");

        // Close other items
        faqCards.forEach((c) => {
          if (c !== card) {
            c.classList.remove("is-open");
            const a = c.querySelector(".faq_ans_wrap") as HTMLElement | null;
            const ic = c.querySelector(".faq_icon") as HTMLElement | null;
            if (a) {
              a.style.maxHeight = "0px";
              a.style.opacity = "0";
            }
            if (ic) ic.style.transform = "rotate(0deg)";
          }
        });

        if (isOpen) {
          card.classList.remove("is-open");
          ansWrap.style.maxHeight = "0px";
          ansWrap.style.opacity = "0";
          if (icon) icon.style.transform = "rotate(0deg)";
        } else {
          card.classList.add("is-open");
          ansWrap.style.maxHeight = ansWrap.scrollHeight + 40 + "px";
          ansWrap.style.opacity = "1";
          if (icon) icon.style.transform = "rotate(180deg)";
        }
      };

      qWrap.addEventListener("click", handleFaqClick);
      faqCleanups.push(() => qWrap.removeEventListener("click", handleFaqClick));
    });

    // 3. Navigation Dropdown Handler (Services Mega Menu)
    const dropdown = document.querySelector(".nav-dropdown") as HTMLElement | null;
    const dropdownToggle = dropdown?.querySelector(".dropdown-toggle") as HTMLElement | null;
    const dropdownList = dropdown?.querySelector(".dropdown-list-2") as HTMLElement | null;

    if (dropdown && dropdownList) {
      dropdownList.style.transition = "opacity 0.25s ease, transform 0.25s ease";

      const openDropdown = () => {
        dropdown.classList.add("w--open");
        dropdownList.classList.add("w--open");
        dropdownList.style.display = "block";
        dropdownList.style.opacity = "1";
        dropdownList.style.transform = "translateY(0)";
      };

      const closeDropdown = () => {
        dropdown.classList.remove("w--open");
        dropdownList.classList.remove("w--open");
        dropdownList.style.opacity = "0";
        dropdownList.style.transform = "translateY(10px)";
        setTimeout(() => {
          if (!dropdown.classList.contains("w--open")) {
            dropdownList.style.display = "none";
          }
        }, 250);
      };

      dropdown.addEventListener("mouseenter", openDropdown);
      dropdown.addEventListener("mouseleave", closeDropdown);
      dropdownToggle?.addEventListener("click", (e) => {
        e.preventDefault();
        dropdown.classList.contains("w--open") ? closeDropdown() : openDropdown();
      });
    }

    // 4. Mobile Menu Toggle
    const menuBtn = document.querySelector(".menu-button") as HTMLElement | null;
    const navMenu = document.querySelector(".nav-menu") as HTMLElement | null;
    if (menuBtn && navMenu) {
      menuBtn.addEventListener("click", () => {
        menuBtn.classList.toggle("w--open");
        navMenu.classList.toggle("w--open");
      });
    }

    // 5. Popup Contact Modal Handler (only for /schedule-a-call, StrictMode-safe)
    const popupModal = document.querySelector(".page-load-popup-wrapper-new") as HTMLElement | null;
    const closePopupBtns = Array.from(
      document.querySelectorAll(".close-popup-new, .c_pop-close_icon")
    );
    const allBookCallButtons = Array.from(
      document.querySelectorAll('a[href="/schedule-a-call"]')
    );
    const runtimeCleanups: Array<() => void> = [];

    function showPopup(e?: Event) {
      if (e) e.preventDefault();
      if (popupModal) {
        popupModal.style.display = "flex";
        popupModal.style.opacity = "1";
        popupModal.style.visibility = "visible";
      }
    }

    function hidePopup() {
      if (popupModal) {
        popupModal.style.opacity = "0";
        popupModal.style.visibility = "hidden";
        setTimeout(() => {
          if (popupModal.style.opacity === "0") {
            popupModal.style.display = "none";
          }
        }, 200);
      }
    }

    allBookCallButtons.forEach((btn) => {
      const onBookClick = (e: Event) => {
        showPopup(e);
      };
      btn.addEventListener("click", onBookClick);
      runtimeCleanups.push(() => btn.removeEventListener("click", onBookClick));
    });

    closePopupBtns.forEach((btn) => {
      btn.addEventListener("click", hidePopup);
      runtimeCleanups.push(() => btn.removeEventListener("click", hidePopup));
    });

    const onModalBackdropClick = (e: Event) => {
      if (e.target === popupModal) hidePopup();
    };
    if (popupModal) {
      popupModal.addEventListener("click", onModalBackdropClick);
      runtimeCleanups.push(() => popupModal.removeEventListener("click", onModalBackdropClick));
    }

    // 6. Testimonial Slider Touch & Arrow Controller (.ts-slider)
    const sliderRoot = document.querySelector(".ts-slider");
    if (sliderRoot) {
      const track = sliderRoot.querySelector(".ts-track") as HTMLElement | null;
      const prevBtn = sliderRoot.querySelector("[data-prev]");
      const nextBtn = sliderRoot.querySelector("[data-next]");
      const slides = Array.from(sliderRoot.querySelectorAll(".ts-slide")) as HTMLElement[];

      if (track && slides.length > 1) {
        let currentIdx = 0;
        track.style.display = "flex";
        track.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";

        const updateSlider = (idx: number) => {
          currentIdx = Math.max(0, Math.min(slides.length - 1, idx));
          const offset = slides[currentIdx].offsetLeft;
          track.style.transform = `translateX(-${offset}px)`;
        };

        prevBtn?.addEventListener("click", (e) => {
          e.preventDefault();
          updateSlider(currentIdx - 1);
        });

        nextBtn?.addEventListener("click", (e) => {
          e.preventDefault();
          updateSlider(currentIdx + 1);
        });
      }
    }

    // 7. Dynamic Loader for jQuery, GSAP, Lottie, and Webflow
    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const s = document.createElement("script");
        s.src = src;
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.body.appendChild(s);
      });
    };

    const initWebflow = async () => {
      await loadScript(
        "https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=6655d16113e6966ef4eb1041"
      );
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js");
      await loadScript("https://cdn.prod.website-files.com/gsap/3.15.0/gsap.min.js");
      await loadScript("https://cdn.prod.website-files.com/gsap/3.15.0/ScrollTrigger.min.js");
      await loadScript("https://cdn.prod.website-files.com/gsap/3.15.0/SplitText.min.js");
      await loadScript(
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/js/wavespace.96fae454.280f1120e18ed9fd.js"
      );
      await loadScript("/js/bitdiff01-interactions.js");

      // Trigger Webflow ready & Lottie rendering
      const w = window as any;
      if (w.Webflow && w.Webflow.ready) {
        try {
          w.Webflow.ready();
        } catch (_) {}
      }

      // Ensure strictly one SVG in .nav_logo and prune any duplicate SVGs
      const logoEl = document.querySelector(".nav_logo") as HTMLElement | null;
      if (logoEl) {
        const pruneDuplicates = () => {
          const svgs = logoEl.querySelectorAll("svg");
          if (svgs.length > 1) {
            for (let i = 1; i < svgs.length; i++) {
              svgs[i].remove();
            }
          }
        };
        pruneDuplicates();
        const obs = new MutationObserver(pruneDuplicates);
        obs.observe(logoEl, { childList: true });
      }
    };

    initWebflow();

    // 8. Hero Video Showreel & Modal Controller
    const videoTrigger = document.getElementById("wsVideoTrigger");
    const videoEl = document.getElementById("wsVideo") as HTMLVideoElement | null;
    const cursor = document.getElementById("wsCursor") as HTMLElement | null;
    const modal = document.getElementById("wsVideoModal") as HTMLElement | null;
    const modalWrap = document.getElementById("wsVideoWrap") as HTMLElement | null;
    const closeBtn = document.getElementById("wsCloseBtn") as HTMLElement | null;

    if (videoTrigger && videoEl && modal && modalWrap) {
      const handleMouseMove = (e: MouseEvent) => {
        if (cursor) {
          cursor.style.left = `${e.clientX}px`;
          cursor.style.top = `${e.clientY}px`;
          cursor.classList.add("is-visible");
        }
      };

      const handleMouseEnter = () => {
        if (cursor) cursor.classList.add("is-visible");
      };

      const handleMouseLeave = () => {
        if (cursor) {
          cursor.classList.remove("is-visible");
        }
      };

      videoTrigger.addEventListener("mousemove", handleMouseMove);
      videoTrigger.addEventListener("mouseenter", handleMouseEnter);
      videoTrigger.addEventListener("mouseleave", handleMouseLeave);

      const openVideoModal = () => {
        modal.classList.add("is-open");
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
        modalWrap.appendChild(videoEl);
        videoEl.controls = true;
        videoEl.muted = false;
        videoEl.currentTime = 0;
        videoEl.play().catch(() => {});
        if (cursor) cursor.classList.remove("is-visible");
      };

      const closeVideoModal = () => {
        modal.classList.remove("is-open");
        setTimeout(() => {
          if (!modal.classList.contains("is-open")) {
            modal.style.display = "none";
          }
        }, 300);
        document.body.style.overflow = "";
        videoEl.controls = false;
        videoEl.muted = true;
        videoEl.loop = true;
        videoTrigger.appendChild(videoEl);
        videoEl.play().catch(() => {});
      };

      videoTrigger.addEventListener("click", openVideoModal);
      closeBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        closeVideoModal();
      });

      modal.addEventListener("click", (e) => {
        if (e.target === modal || (e.target as HTMLElement).id === "wsModalBackdrop") {
          closeVideoModal();
        }
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
          closeVideoModal();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
    }

    // 9. Smooth Scroll for #services, #testimonials & #contactSec Links & Dropdown Close
    const sectionTargets: Array<{ selector: string; getTarget: () => Element | null }> = [
      {
        selector: 'a[href="#services"]',
        getTarget: () => document.getElementById("services") || document.querySelector(".service_sec"),
      },
      {
        selector: 'a[href="#testimonials"]',
        getTarget: () =>
          document.getElementById("testimonials") ||
          document.querySelector(".section-testimonials-video") ||
          document.querySelector(".testimonial_sec"),
      },
      {
        selector: 'a[href="#contactSec"]',
        getTarget: () =>
          document.getElementById("contactSec") || document.querySelector(".contact_sec"),
      },
    ];

    sectionTargets.forEach(({ selector, getTarget }) => {
      document.querySelectorAll(selector).forEach((link) => {
        const onSectionLinkClick = (e: Event) => {
          const targetSection = getTarget();
          if (targetSection) {
            e.preventDefault();
            hidePopup();
            if (dropdown && dropdownList) {
              dropdown.classList.remove("w--open");
              dropdownList.classList.remove("w--open");
              dropdownList.style.display = "none";
            }
            if (menuBtn && navMenu) {
              menuBtn.classList.remove("w--open");
              navMenu.classList.remove("w--open");
            }
            targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        };
        link.addEventListener("click", onSectionLinkClick);
        runtimeCleanups.push(() => link.removeEventListener("click", onSectionLinkClick));
      });
    });

    // 10. Strict Founder Avatar Tooltip Singleton (No Overlap)
    const fTeamWrappers = document.querySelectorAll(".footer_team-wrapper, .founders_profile-wrap");
    fTeamWrappers.forEach((wrapper) => {
      const items = wrapper.querySelectorAll(".f_team-child");
      items.forEach((item) => {
        const details = item.querySelector(".f_team_details") as HTMLElement | null;
        if (!details) return;

        item.addEventListener("mouseenter", () => {
          // Hide all other tooltips in the wrapper
          items.forEach((other) => {
            if (other !== item) {
              const otherDetails = other.querySelector(".f_team_details") as HTMLElement | null;
              if (otherDetails) {
                otherDetails.style.setProperty("display", "none", "important");
                otherDetails.style.setProperty("opacity", "0", "important");
                otherDetails.style.setProperty("visibility", "hidden", "important");
              }
            }
          });
          details.style.setProperty("display", "block", "important");
          details.style.setProperty("opacity", "1", "important");
          details.style.setProperty("visibility", "visible", "important");
          details.style.setProperty("z-index", "100", "important");
        });

        item.addEventListener("mouseleave", () => {
          details.style.setProperty("display", "none", "important");
          details.style.setProperty("opacity", "0", "important");
          details.style.setProperty("visibility", "hidden", "important");
        });
      });
    });

    // 11. Graceful Image Error Fallback (Prevents Broken Image Icons)
    const allImages = document.querySelectorAll("img");
    allImages.forEach((img) => {
      img.addEventListener("error", () => {
        img.style.setProperty("display", "none", "important");
        const parent = img.parentElement;
        if (parent && !parent.querySelector("svg")) {
          parent.style.setProperty("background", "linear-gradient(135deg, rgba(63,47,238,0.08), rgba(0,0,0,0.04))");
          parent.style.setProperty("border-radius", "16px");
        }
      });
    });

    return () => {
      faqCleanups.forEach((fn) => fn());
      runtimeCleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}

export const WavespaceRuntime = BitDiff01Runtime;
