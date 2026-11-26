// November's article pages (src/editions/pages.js OWN_PAGES article): the shared article page, exactly as it is, under
// November's atmosphere (Atmosphere.jsx: warm glow, leaves drifting down the window, grain, vignette) with its small
// surprises (Fun.jsx: the kulhad fortune, raked leaves, secret words; the page keeps its own reading-progress bar).
import WebArticle from '../../web/WebArticle.jsx';
import PhoneArticle from '../../phone/PhoneArticle.jsx';
import Atmosphere from './Atmosphere.jsx';
import Fun from './Fun.jsx';

export const WebFallArticle = (props) => <><WebArticle {...props} /><Atmosphere /><Fun /></>;
export const PhoneFallArticle = (props) => <><PhoneArticle {...props} /><Atmosphere /><Fun /></>;
