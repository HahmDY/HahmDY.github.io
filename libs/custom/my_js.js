$(document).ready(function() {

  // Variables
  var $codeSnippets = $('.code-example-body'),
      $nav = $('.navbar'),
      $body = $('body'),
      $window = $(window),
      $popoverLink = $('[data-popover]'),
      navOffsetTop,
      $document = $(document),
      entityMap = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': '&quot;',
        "'": '&#39;',
        "/": '&#x2F;'
      }

  function init() {
    if ($nav.length) {
      navOffsetTop = $nav.offset().top
      $window.on('scroll', onScroll)
      $window.on('resize', resize)
    }
    $popoverLink.on('click', openPopover)
    $document.on('click', closePopover)
    $('a[href^="#"]').on('click', smoothScroll)
    initPersonalTabs()
    buildSnippets();
  }

  function initPersonalTabs() {
    var $tabs = $('.personal-tabs [role="tab"]')

    // Skeleton handles panel visibility; keep selection and keyboard focus in sync.
    $tabs.on('click', function() {
      $tabs.attr({'aria-selected': 'false', tabindex: -1})
      $(this).attr({'aria-selected': 'true', tabindex: 0})
    }).on('keydown', function(e) {
      var index = $tabs.index(this)
      switch (e.key) {
        case 'ArrowLeft': index = (index + $tabs.length - 1) % $tabs.length; break
        case 'ArrowRight': index = (index + 1) % $tabs.length; break
        case 'Home': index = 0; break
        case 'End': index = $tabs.length - 1; break
        default: return
      }
      e.preventDefault()
      $tabs.eq(index).focus().click()
    })

    // Allow direct links to a personal gallery without changing the default tab.
    $tabs.filter(function() {
      return this.getAttribute('data-ref') === window.location.hash
    }).click()
  }

  function smoothScroll(e) {
    e.preventDefault();
    $(document).off("scroll");
    var target = this.hash,
        menu = target;
    $target = $(target);
    $('html, body').stop().animate({
        'scrollTop': $target.offset().top-40
    }, 0, 'swing', function () {
        window.location.hash = target;
        $(document).on("scroll", onScroll);
    });
  }

  function openPopover(e) {
    e.preventDefault()
    closePopover();
    var popover = $($(this).data('popover'));
    popover.toggleClass('open')
    e.stopImmediatePropagation();
  }

  function closePopover(e) {
    if($('.popover.open').length > 0) {
      $('.popover').removeClass('open')
    }
  }

  $("#button").click(function() {
    $('html, body').animate({
        scrollTop: $("#elementtoScrollToID").offset().top
    }, 2000);
});

  function resize() {
    $body.removeClass('has-docked-nav')
    navOffsetTop = $nav.offset().top
    onScroll()
  }

  function onScroll() {
    if(navOffsetTop < $window.scrollTop() && !$body.hasClass('has-docked-nav')) {
      $body.addClass('has-docked-nav')
    }
    if(navOffsetTop > $window.scrollTop() && $body.hasClass('has-docked-nav')) {
      $body.removeClass('has-docked-nav')
    }
  }

  function escapeHtml(string) {
    return String(string).replace(/[&<>"'\/]/g, function (s) {
      return entityMap[s];
    });
  }

  function buildSnippets() {
    $codeSnippets.each(function() {
      var newContent = escapeHtml($(this).html())
      $(this).html(newContent)
    })
  }


  init();

});