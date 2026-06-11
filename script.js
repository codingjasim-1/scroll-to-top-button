(function($) { "use strict";

$(document).ready(function(){"use strict";
	
		//Scroll back to top
		
		var pathProgress = document.querySelector('.wrapProgress path');
		var pathLength = pathProgress.getTotalLength();
		pathProgress.style.transition = pathProgress.style.WebkitTransition = 'none';
		pathProgress.style.strokeDasharray = pathLength + ' ' + pathLength;
		pathProgress.style.strokeDashoffset = pathLength;
		pathProgress.getBoundingClientRect();
		pathProgress.style.transition = pathProgress.style.WebkitTransition = 'stroke-dashoffset 10ms linear';		
		var updateProgress = function () {
			var scroll = $(window).scrollTop();
			var height = $(document).height() - $(window).height();
			var progress = pathLength - (scroll * pathLength / height);
			pathProgress.style.strokeDashoffset = progress;
		}
		updateProgress();
		$(window).scroll(updateProgress);	
		var offset = 50;
		var duration = 550;
		jQuery(window).on('scroll', function() {
			if (jQuery(this).scrollTop() > offset) {
				jQuery('.wrapProgress').addClass('active-progress');
			} else {
				jQuery('.wrapProgress').removeClass('active-progress');
			}
		});				
		jQuery('.wrapProgress').on('click', function(event) {
			event.preventDefault();
			jQuery('html, body').animate({scrollTop: 0}, duration);
			return false;
		})
		
		
	});
	
})(jQuery); 