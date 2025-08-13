import Handlebars from "handlebars";
import { products } from "./data/product";

import productSource from "bundle-text:../templates/product.hbs";

const productTemplate = Handlebars.compile(productSource);

const productMarkup = productTemplate(products);
document.body.innerHTML = productMarkup;
