/*
Copyright 2019 Google LLC

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import { Plugin } from 'obsidian';

export interface EmojiMagicSettings {
	recentEmoji: string[];
}

export interface EmojiMagicPluginType extends Plugin {
    settings: EmojiMagicSettings;
}

// Shape of an emoji object from the upstream emoji-magic dictionary
export interface Emoji {
    char: string;
    name: string;
    keywords: string[];
    thesaurus: string[][];
    emoji_version: string;
    unicode_version: string;
}