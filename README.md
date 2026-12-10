# Adobe Universal Editor Sample App

## Using the Sample App
The Sample App is hosted at https://ue-sample-app.netlify.app/.
By default, content is retrieved from and written back to the Adobe Experience Manager as a Cloud Service Author demo environment.

The default settings from [.env](.env) can be overwritten using Query parameters:
* `mode`: set to `publish` to retrieve content from AEM Publish; otherwise, the app uses AEM Author.
* `authorHost`: host to retrieve data from and update content to in author mode; default=https://author-p169502-e1812163.adobeaemcloud.com
* `publishHost`: host to retrieve content from when `mode=publish`; defaults to `authorHost` with `author-` replaced by `publish-`.
* `service`: optional Universal Editor Service endpoint override, e.g. `https://universal-editor-service-or2.adobe.io`; omit it to use the Universal Editor default.
* `protocol`: protocol to use with backend, can be `aem`, `aem65`, `aemcsLegacy`; default: `aem`
* `cors`: defining which cors.js - connection between Universal Editor and application shall be used. Can be `stage` or empty; default `null/empty`. `stage` will use the cors library hosted on stage, else it will use the production version

To view the live app in publish mode:

[https://ue-sample-app.netlify.app/?mode=publish](https://ue-sample-app.netlify.app/?mode=publish)

To use a custom Universal Editor Service in the default author mode:

[https://ue-sample-app.netlify.app/?service=https://universal-editor-service-or2.adobe.io](https://ue-sample-app.netlify.app/?service=https://universal-editor-service-or2.adobe.io)

To retrieve content from another environment, add `authorHost` as a query parameter, e.g.

[https://ue-sample-app.netlify.app/?authorHost=https://author-p169502-e1812163.adobeaemcloud.com](https://ue-sample-app.netlify.app/?authorHost=https://author-p169502-e1812163.adobeaemcloud.com)

Similarly, if running the Universal Editor App on local dev environment, add `authorHost` as query parameters like this:

[https://localhost:3000?authorHost=https://localhost:8443&service=https://localhost:8443/universal-editor](https://localhost:3000?authorHost=https://localhost:8443&service=https://localhost:8443/universal-editor)

## Adventure authors

The adventure detail page renders the `authors` multi-value fragment reference field of the Adventure Content Fragment Model (referencing Author fragments) and makes it editable in the Universal Editor (add/remove/reorder authors, edit author names and profile pictures in place). Existing authors are linked through the **Authors** field in the properties panel; the **+** on the Authors container offers an **Author** component (`public/static/component-definition.json`, filter `authors`) that creates a new Author Content Fragment in `/content/dam/wknd-shared/en/contributors` and adds it to the adventure.

The `wknd-shared/adventure-by-slug` persisted query must select the authors, e.g.:

```graphql
query ($slug: String!) {
  adventureList(filter: {slug: {_expressions: [{value: $slug}]}}) {
    items {
      _path
      title
      slug
      activity
      adventureType
      price
      tripLength
      groupSize
      difficulty
      primaryImage {
        ... on ImageRef {
          _path
          _dynamicUrl
        }
      }
      description {
        json
        plaintext
        html
      }
      itinerary {
        json
        plaintext
        html
      }
      authors {
        _path
        firstName
        lastName
        occupations
        profilePicture {
          ... on ImageRef {
            _path
            _dynamicUrl
          }
        }
      }
    }
    _references {
      ... on ImageRef {
        _path
        __typename
      }
      ... on AdventureModel {
        _path
        slug
        title
        price
        __typename
      }
    }
  }
}
```

## Run locally 

- AEM 6.5 or AEMCS instance
- Latest WKND Content installed on the AEM instance[https://github.com/adobe/aem-guides-wknd/releases/latest](https://github.com/adobe/aem-guides-wknd/releases/latest)
- AEM configured to run on HTTPS [https://experienceleague.adobe.com/en/docs/experience-manager-learn/foundation/security/use-the-ssl-wizard](https://experienceleague.adobe.com/en/docs/experience-manager-learn/foundation/security/use-the-ssl-wizard)
- `Adobe Granite Token Authentication Handler` configured to set `token.samesite.cookie.attr=Partitioned`
- Remove `X-FRAME-Options=SAMEORIGIN` from `Apache Sling Main Servlet`'s `sling.additional.response.headers` attribute if run locally
- Add policy for `https://localhost:3000` to `Adobe Granite Cross-Origin Resource Sharing Policy`. The default `adobe` configuraiton can be used as blueprint if run local copy of the app
- Follow configuration on [https://github.com/maximilianvoss/universal-editor-service-proxy](https://github.com/maximilianvoss/universal-editor-service-proxy) for local development set up
- Open Universal Editor either 
    - under AEM domain for AEMCS, e.g. [https://author-p7452-e12433.adobeaemcloud.com/ui#/aem/universal-editor/canvas/](https://author-p7452-e12433.adobeaemcloud.com/ui#/aem/universal-editor/canvas/) 
    - or on [https://experience.adobe.com/#/aem/editor/canvas/](https://experience.adobe.com/#/aem/editor/canvas/)
- For experience.adobe.com use the `Local Developer Login` to authenticate against your local AEM instance when using a local SDK or AEM 6.5

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.\
Open [https://localhost:3000](https://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `yarn build`

Builds the app for production to the `dist` folder.

### `yarn preview`

Run the built app in production mode locally to verify the build.

### `yarn deploy`

Build the application and push it to GitHub pages