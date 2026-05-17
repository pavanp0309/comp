import Vlitejs from 'vlitejs';
import VimeoProvider from 'vlitejs/providers/vimeo';
import YoutubeProvider from 'vlitejs/providers/youtube';

Vlitejs.registerProvider('youtube', YoutubeProvider);
Vlitejs.registerProvider('vimeo', VimeoProvider);

export default Vlitejs;
