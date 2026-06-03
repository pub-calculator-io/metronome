<?php
/*
Plugin Name: Metronome by Calculator.iO
Plugin URI: https://www.calculator.io/metronome/
Description: Improve your rhythm with our free online metronome. Easily set your BPM, adjust time signatures, and elevate your music practice. Perfect for all musicians!
Version: 1.0.0
Author: www.calculator.io / Metronome
Author URI: https://www.calculator.io/
License: GPLv2 or later
Text Domain: calcio_metronome
*/

if (!defined('ABSPATH')) exit;

if (!function_exists('add_shortcode')) return "No direct call for Metronome by www.calculator.io";

function calcio_metronome_shortcode(){
    $page = 'index.html';
    return '<h2><img src="' . esc_url(plugins_url('assets/images/icon-48.png', __FILE__ )) . '" width="48" height="48">Metronome</h2><div><iframe style="background:transparent; overflow: scroll" src="' . esc_url(plugins_url($page, __FILE__ )) . '" width="100%" frameBorder="0" allowtransparency="true" onload="this.style.height = this.contentWindow.document.documentElement.scrollHeight + \'px\';" id="calcio_metronome_iframe"></iframe></div>';
}


add_shortcode( 'calcio_metronome', 'calcio_metronome_shortcode' );