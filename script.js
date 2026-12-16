import { descHTML } from "script.js";
let headDesc = document.createElement('meta');
headDesc.name='description';
headDesc.content=descHTML;
document.getElementByTagName('head')[0].appendChild(headDesc);
