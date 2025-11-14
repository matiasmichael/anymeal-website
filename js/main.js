var _____WB$wombat$assign$function_____=function(name){return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name))||self[name];};if(!self.__WB_pmw){self.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opens = _____WB$wombat$assign$function_____("opens");
$(document).ready(function() {

//============ Navmenu ============//

$('.top-nav li').localScroll();

$('.top-nav').mobileMenu({
	defaultText: 'Navigation',
	className: 'select-menu',
	subMenuDash: '&ndash;'
});

//============ Flexslider ============//

$('#main-slider').flexslider({
    animation: "fade",
    slideshowSpeed: 5500
});

$('.flexslider').flexslider({
    animation: "slide",
    controlNav: "thumbnails"
});

$('.top-nav').onePageNav();

//============ Fixed header ============//

$(window).scroll( function() {
    var value = $(this).scrollTop();
    if ( value > 350 )
        $(".top-nav li").css("padding", "20px 15px 0px");
    else
        $(".top-nav li").css("padding", "30px 15px 10px");
});

$(window).scroll( function() {
    var value = $(this).scrollTop();
    if ( value > 350 )
        $(".logo h1").css("margin", "10px 0 0 0");
    else
        $(".logo h1").css("margin", "20px 0 0 0");
});


});


}
/*
     FILE ARCHIVED ON 22:26:31 Dec 18, 2014 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 22:39:38 Nov 14, 2025.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.669
  exclusion.robots: 0.021
  exclusion.robots.policy: 0.008
  esindex: 0.013
  cdx.remote: 40.28
  LoadShardBlock: 419.291 (3)
  PetaboxLoader3.datanode: 428.006 (4)
  load_resource: 58.814
  PetaboxLoader3.resolve: 44.211
*/