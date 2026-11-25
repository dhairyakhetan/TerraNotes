// November's article pages (src/editions/pages.js OWN_PAGES article): the shared article page, exactly as it is, with
// falling leaves drifting down the window behind nothing and over nothing that matters: on web they keep to the wide left
// margin and the right edge, clear of the text and its rail; on phones a few small ones down the outer edges.
import WebArticle from '../../web/WebArticle.jsx';
import PhoneArticle from '../../phone/PhoneArticle.jsx';
import FallingLeaves from './Leaves.jsx';

export const WebFallArticle = (props) => <><WebArticle {...props} /><FallingLeaves fixed zone="margins" count={12} size={18} opacity={0.75} z={40} /></>;
export const PhoneFallArticle = (props) => <><PhoneArticle {...props} /><FallingLeaves fixed zone="edges" count={6} size={12} opacity={0.55} z={40} seed={5} /></>;
