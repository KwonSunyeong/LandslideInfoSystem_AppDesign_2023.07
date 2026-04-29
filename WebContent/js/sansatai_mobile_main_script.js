$(function(){
	// topBtn
	$(".topBtn li").click(function(){
		var topBtn = $(this).attr("class");
		if (topBtn.indexOf("on") === -1){
			$(this).addClass('on');
			$(this).siblings().removeClass('on');
			$("section").addClass('on');
			if (topBtn.indexOf("leftBtn") !== -1){
				$(".sec_2").removeClass('on');
			}
			if (topBtn.indexOf("rightBtn") !== -1){
				$(".sec_1").removeClass('on');
			}
		}
	});		
	// System_Main chart_date
	$(".chart_date button").click(function(){
		var chart_date = $(this).prop("class");
		if (chart_date.indexOf("on") === -1){
			$(this).addClass('on');
			$(this).siblings().removeClass('on');
		}
	});
	// popupOverlay
	$(".click_popUp").click(function(){
		$(".popup_overlay").addClass('on');
	})
	$(".popup_esc").click(function(){
		$(".popup_overlay").removeClass('on');
	})
	// table click_row
	$(".click_row").click(function(){
		const currentSection = $(this).closest('section');
		const currentTopBtn = $(".topBtn li:not(.on)")
		$("section").addClass('on');
		currentSection.removeClass('on');
		$(".topBtn li").removeClass('on');
		currentTopBtn.addClass('on');
	});
	// navi
	$(".navi tr td").click(function(){
		const tdElements = $(".navi tr td");
		const startIndex = tdElements.index(this);
		const endIndex = tdElements.length - 3;
		if (startIndex >= 2 && startIndex <= endIndex) {
		tdElements.removeClass("on");
		$(this).addClass("on");
		}
	});
});



