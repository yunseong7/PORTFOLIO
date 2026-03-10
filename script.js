$(document).ready(function () {

  /* 메인 텍스트 애니메이션 */
  const homeText = "YUN SEONG'S\nPORTFOLIO";
  let index = 0;

  function typeText() {
    if (index < homeText.length) {
      const char = homeText.charAt(index);
      $('#homeText').append(char === '\n' ? '<br>' : char);
      index++;
      setTimeout(typeText, 150);
    }
  }

  typeText();


  /* 스크롤 이동 함수 */
  function moveMenu(target) {
    const offset = $(target).offset().top;
    $("html, body").stop().animate({
      scrollTop: offset
    }, 0);
  }


  /* 메뉴 클릭 */
  $("#logo, #pc_home").click(() => moveMenu("#homeDiv"));
  $("#pc_about").click(() => moveMenu("#aboutDiv"));
  $("#pc_work").click(() => moveMenu("#workDiv"));
  $("#pc_contact").click(() => moveMenu("#contactDiv"));

  $("#mobile_menu_btn").click(function(){
    $(this).hide();
    $("#mobile_list").fadeIn();
  });

  $("#mobile_menu_close").click(function(){
    $("#mobile_list").fadeOut();
    $("#mobile_menu_btn").show();
  });


  /* 스크롤 시 헤더 스타일 변경 */
  $(window).on("scroll", function () {
    const isScrolled = $(this).scrollTop() > 90;

    $("header").toggleClass("on", isScrolled);
    $("#pc_menu > li").toggleClass("on", isScrolled);
    $("#mobile_menu_btn").toggleClass("on", isScrolled);
    $("#mobile_list").toggleClass("on", isScrolled);
  });

  const content = $(".content");
  const maxIndex = content.length;
  let currentIndex = 0;
  let isScrolling = false;
  let resizeTimer;

  // resize 상태 관리
  let isResizing = false;
  let rememberedIndex = 0;

  /* 현재 content index 계산 */
  function getCurrentIndex() {
    const scrollTop = $(window).scrollTop();
    let index = 0;

    content.each(function (i) {
      if (scrollTop >= $(this).offset().top - 5) {
        index = i;
      }
    });

    return index;
  }

  /* content 이동 */
  function moveTo(index, speed = 0) {
    index = Math.max(0, Math.min(index, maxIndex - 1));
    currentIndex = index;
    isScrolling = true;

    $("html, body").stop().animate(
      { scrollTop: content.eq(index).offset().top },
      speed,
      function () {
        isScrolling = false;
      }
    );
  }

  /* resize 처리 */
  $(window).on("resize", function () {

    if (!isResizing) {
      isResizing = true;
      rememberedIndex = getCurrentIndex();
    }

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function () {
      isResizing = false;
      moveTo(rememberedIndex, 0);
    }, 0);
  });
});
