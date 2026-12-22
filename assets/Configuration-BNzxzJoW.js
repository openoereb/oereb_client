import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,a as n,o as r,w as i}from"./blocks-C-cIUPsz.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`User Guide/Configuration`}),`
`,c.jsx(t.h1,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.p,{children:[`Basically, you are free how to configure the OeREB Client. All you need
to do is updating the settings dictionary of the Pyramid configuration.
This dictionary has to be extended with an `,c.jsx(t.code,{children:`oereb_client`}),` element that
contains the parameters described below.`]}),`
`,c.jsx(t.p,{children:`It's recommended to use a YAML file, as described in the next section,
but you don't have to.`}),`
`,c.jsx(t.h2,{id:`update-the-pyramid-configuration`,children:`Update the Pyramid configuration`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Note:`}),` This section is not necessary, if the application is run using
the provided container image.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`In this example, the configuration file for the OeREB Client is named
`,c.jsx(t.code,{children:`oereb_client.yml`}),`. You can create this file in your application's root
directory.`]}),`
`,c.jsxs(t.p,{children:[`The next step is to define this file in your application's INI file. For
example, open the `,c.jsx(t.em,{children:`development.ini`}),` file and add the following line
within the `,c.jsx(t.em,{children:`app:main`}),` section:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`oereb_client.cfg = %(here)s/oereb_client.yml
`})}),`
`,c.jsxs(t.p,{children:[`You can call it whatever you want, but it makes sense to use the package
name. You could also use an already existing file, e.g. from
`,c.jsx(t.code,{children:`pyramid_oereb`}),`. The variable `,c.jsx(t.code,{children:`%(here)s`}),` stands for the root directory
and will be replaced by its absolute path.`]}),`
`,c.jsxs(t.p,{children:[`As you've now defined, where your configuration file is placed, you can
parse its content. Open the `,c.jsx(t.code,{children:`__init__.py`}),` of your application and apply
the follow changes:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`Add the required imports at the top of the file.`}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-python`,children:`import codecs
import yaml
`})}),`
`,c.jsxs(t.ol,{start:`2`,children:[`
`,c.jsxs(t.li,{children:[`Update your `,c.jsx(t.code,{children:`main`}),` method to read and parse the configuration file.
The location of the configuration is available in the existing
settings dictionary (from the INI file). To read the configuration,
it's recommended to use the `,c.jsx(t.code,{children:`codecs`}),` library to avoid errors due to
special characters. The file content gets parsed using the `,c.jsx(t.code,{children:`yaml`}),`
library and directly applied onto the settings dictioinary.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-python`,children:`def main(global_config, **settings):
    """
    This function returns a Pyramid WSGI application.
    """
    config = Configurator(settings=settings)
    settings = config.get_settings()
    with codecs.open(settings.get("oereb_client.cfg"), encoding="utf-8") as f:
        settings.update(yaml.load(f.read()).get("vars"))
    ...
    config.scan()
    return config.make_wsgi_app()
`})}),`
`,c.jsx(t.p,{children:`Now everything is set up to configure the OeREB Client.`}),`
`,c.jsx(t.h2,{id:`configure-the-oereb-client`,children:`Configure the OeREB Client`}),`
`,c.jsxs(t.p,{children:[`Add your configuration in the created `,c.jsx(t.code,{children:`oereb_client.yml`}),` or mount this file into
your container. The top-level element has to be called `,c.jsx(t.code,{children:`oereb_client`}),`. The
following example shows such a configuration and explains the parameters.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Note:`}),` The configuration file is parsed using
`,c.jsx(t.a,{href:`https://github.com/mkaranasou/pyaml_env`,rel:`nofollow`,children:`pyaml-env`}),`. This allows you to use
environment variables in your configuration, which will be interpreted when
the configuration is parsed on application start up. Please refer to the
linked project site to see how to use this feature.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-yaml`,children:`# OeREB Client
oereb_client:

  # Global application configuration
  # Mandatory:
  #   - title                 The multilingual application title
  #   - logo_canton           Multilingual URL of the cantonal logo
  #   - languages             List of the available languages
  #   - default_language      The language used as default
  # Optional:
  #   - icon                  URL to image used as favicon
  #   - apple_touch_icon      URL to image used as apple touch icon
  #   - manifest              URL to web app manifest
  #   - logo_oereb            Multilingual URL of the oereb logo
  #   - local_storage_prefix  Prefix used for the local browser storage
  # Logos and Titles have to be provided in each configured language.
  application:
    title:
      - Language: en
        Text: PLR Cadastre
      - Language: de
        Text: ÖREB-Kataster
      - Language: fr
        Text: Cadastre RDPPF
    logo_canton:
      - Language: en
        URL: https://example.com/my_cantonal_logo_en.png
      - Language: de
        URL: https://example.com/my_cantonal_logo_de.png
      - Language: fr
        URL: https://example.com/my_cantonal_logo_fr.png
    languages:
      - en
      - de
      - fr
    default_language: en
    icon: https://example.com/my_favicon_48x48.png
    apple_touch_icon: https://example.com/my_apple_touch_icon_192x192.png
    manifest: https://example.com/my_manifest.json
    logo_oereb:
      - Language: en
        URL: https://example.com/my_oereb_logo_en.png
      - Language: de
        URL: https://example.com/my_oereb_logo_de.png
      - Language: fr
        URL: https://example.com/my_oereb_logo_fr.png
    local_storage_prefix: myPrefix

  # The view configuration for Openlayers.
  # You can define the default initial extent via the map center (map_x
  # and map_y) and the zoom level (map_zoom).
  # Optionally, you can also restrict the resolutions.
  view:
    map_x: 2615000
    map_y: 1255000
    map_zoom: 2
    resolutions: [250, 100, 50, 20, 10, 5, 2.5, 2, 1.5, 1, 0.5, 0.25, 0.1, 0.05, 0.025, 0.01]

  # A base layer has to be defined. You have two options: WMS and WMTS.
  # The "params" attribute in the WMS configuration allows all values
  # according to the ol.source.ImageWMS documentation:
  # https://openlayers.org/en/latest/apidoc/module-ol_source_ImageWMS-ImageWMS.html
  #
  # WMS configuration:
  #   type: wms
  #   url: https://example.com/wms
  #   params:
  #     LAYERS: layer1,layer2
  #     FORMAT: image/png
  #   attributions: optional copyright
  #
  # WMTS configuration:
  #   type: wmts
  #   url: https://example.com/wmts/1.0.0/capabilities.xml
  #   layer: my_base_map
  #   matrixSet: swissgrid
  #   projection: "EPSG:2056"
  #   style: default
  #   format: image/png
  #   attributions: optional copyright
  #
  base_layer:
    type: wmts
    url: https://example.com/wmts/1.0.0/capabilities.xml
    layer: my_base_map
    matrixSet: swissgrid
    projection: "EPSG:2056"
    style: default
    format: image/png
    attributions: Add your copyright here

  # The availability layer can be used to display an overview of the
  # available/published municipalities. You have to define a WMS URL and
  # params according to the ol.source.ImageWMS documentation:
  # https://openlayers.org/en/latest/apidoc/module-ol_source_ImageWMS-ImageWMS.html
  # At least "LAYERS" has to be defined.
  availability:
    url: https://example.com/wms
    params:
      LAYERS: oereb_published_municipalities
      FORMAT: image/png
    attributions: optional copyright or notice

  # Search configuration
  # Specify a list to use the internal search proxy or an URL to use an external endpoint.
  # search: https://my.search-endpoint.ch/
  # Each entry needs a multilingual title. The defined parameters can be used in the URL.
  # The parameter {term} is always available and contains the current search value.
  search:
    - title:
        - Language: en
          Text: E-GRID
        - Language: de
          Text: E-GRID
      url: https://example.com/search?query={prefix}+{term}&limit={limit}
      params:
        limit: 5
        prefix: egr
      hook_method: my.package.hook_egrid
      # Optional parameter to disable certificate verification (enabled by default)
      verify_certificate: False
    - title:
        - Language: en
          Text: Address
        - Language: de
          Text: Adresse
      url: https://example.com/search?query=adr+{term}&limit=5&foo=bar
      hook_method: my.package.hook_address
    - title:
        - Language: en
          Text: Real estate
        - Language: de
          Text: Grundstück
      url: https://example.com/search?query={prefix}+{term}&limit={limit}
      params:
        limit: 5
        prefix: gs
      hook_method: my.package.hook_real_estate

  # Your support address. This will be shown if an error occurs.
  support:
    office1:
      - Language: en
        Text: My Department
      - Language: de
        Text: Meine Direktion
    office2:
      - Language: en
        Text: My Office
      - Language: de
        Text: Meine Dienststelle
    street: Street 1a
    city: 1234 City
    email: support@example.com
    phone: 061 123 45 67

  # [OPTIONAL] Link to external viewer/portal
  # Use this parameter to configure the link to an external viewer or
  # portal. The defined URL gets opened in a new tab. The list of
  # parameters gets joined with "&" and is appended to the URL. You
  # can add special keywords, e.g. "{egrid}", that are replaced by the
  # current values of the real estate and the map. The available
  # keywords are:
  # - map_x             Center of map (X value)
  # - map_y             Center of map (Y value)
  # - map_zoom          Map zoom level
  # - lang              Currently selected language
  # - egrid             EGRID of current real estate
  # - canton            Canton of current extract
  # - fosnr             FOS number of current municipality
  # - identdn           Ident DN of current real estate
  # - municipality      Current municipality name
  # - number            Number of current real estate
  external_viewer:
    tooltip:
      - Language: en
        Text: Go to external viewer
      - Language: de
        Text: zu externem Viewer wechseln
    url: https://my.webgis.com
    params:
      - "egrid={egrid}"
      - "foo=bar"

  # [OPTIONAL] URL of the user guide (website or document).
  # If present, "{lang}" will be replaced with the currenty selected language.
  user_guide: https://example.com/guide/{lang}.pdf

  # [OPTIONAL] Enable tiled WMS requests (default is False)
  use_tile_wms: True

  # [OPTIONAL] Show scale bar (default is False)
  show_scale_bar: True

  # [OPTIONAL] Enable/disable map rotation (default is True)
  enable_rotation: False

  # [OPTIONAL] OeREB web service base URL
  # This parameter is only needed, if you are running your OeREB web
  # service in a separate application/container with a different base URL.
  # Do not use this parameter, if you are including the OeREB Client as a
  # plugin in an existing pyramid_oereb instance.
  service_url: https://my.oereb-web-service.ch/

  # [OPTIONAL] Custom CSS file
  # Add the URL to a custom CSS file to adjust styles.
  custom_css_url: https://example.com/mystyle.css

  # [OPTIONAL] Specifiy timeout for extract requests in seconds (Default: 60)
  extract_json_timeout: 60

  # [OPTIONAL] Specifiy timeout for static extract requests seconds (Default: 120)
  extract_pdf_timeout: 120

  # [OPTIONAL] Display a short notice in the user interface.
  # Remove this parameter for production instances.
  test_instance_notice: Development

  # [OPTIONAL] Add Google global site tag. This is requiered for Google Analytics.
  # If undefined, no gtag will be included.
  google_gtag: G-123456789

  # [OPTIONAL] Enable Google Analytics by specifying account key. Leave this
  # parameter undefined to disable Google Analytics.
  google_analytics: UA-12345678-9

  # [OPTIONAL] Enable Matomo tracking by specifying matomo URL and site ID. Leave this
  # parameter undefined to disable Matomo.
  matomo:
    url: https://matomo.example.com
    id: 1

  # [OPTIONAL] The mask_surrounding layer can be used to lay a mask (half-transparent
  # white layer) on the surrounding cantons. You have to define a WMS URL and
  # params according to the ol.source.ImageWMS documentation:
  # https://openlayers.org/en/latest/apidoc/module-ol_source_ImageWMS-ImageWMS.html
  # At least "LAYERS" has to be defined.
  # This parameter does not have to be configured.
  mask_surrounding:
    url: https://example.com/wms
    params:
      LAYERS: outside_bl_area
      FORMAT: image/png
    opacity: 0.8
    attributions: optional copyright or notice

  # [OPTIONAL] Specify the YAML file containing the messages initially shown on
  # application start (see section below for more information about its content).
  # Default: messages.yml
  messages_file: path/to/my/custom/messages.yml
`})}),`
`,c.jsx(t.h3,{id:`messages-file`,children:`Messages file`}),`
`,c.jsx(t.p,{children:`You can optionally add a file with messages to be shown on application start. This
can be used to announce new features, new data or service maintenance. If the file
cannot be found, no messages are shown. The contents of the file should look like
the following example.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-yaml`,children:`  # [OPTIONAL] Specify a number of notices that are shown on application start.
  # The text can be defined in multiple languages. You can also specify one or two
  # dates to automatically enable and/or disable each notice. The value "null" means
  # no restriction.
  messages:
    - text:
        en: My example notice
        de: Meine Beispielmeldung
      from: null
      until: null
`})}),`
`,c.jsx(t.h3,{id:`search`,children:`Search`}),`
`,c.jsx(t.p,{children:`As mentioned in the configuration example above, you have two options to configure the search:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`use the integrated search proxy or`}),`
`,c.jsx(t.li,{children:`specify an external endpoint for search requests.`}),`
`]}),`
`,c.jsx(t.p,{children:`The client always sends one search request using the following URL pattern, where`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<search url>`}),` is the URL of the integrated proxy or the configured external endpoint,`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<search term>`}),` the entered search value and`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<language>`}),` the currently selected language.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`http(s)://<search url>?term=<search term>&lang=<language>
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Use the integrated search proxy`})}),`
`,c.jsx(t.p,{children:`By default, the request described above is sent to the integrated search proxy. The proxy converts
the received request into a single request for each configured search category (E-GRID, address,
real estate, ...). The resulting requests are executed in parallel threads and the results are
aggregated as soon as the last request has finished.`}),`
`,c.jsx(t.p,{children:`To be able to aggregate the results, they have to match the following structure.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`[
  {
    "label": "Search result 1",
    "egrid": "CH1234567890",
    "identdn": "SAMPLE1",
    "number": "1234",
    "coordinates": [2600000.0, 1200000.0]
  },
  {
    "label": "Search result 2",
    "egrid": "CH9876543210",
    "identdn": "SAMPLE2",
    "number": "9876",
    "coordinates": [2600001.0, 1200001.0]
  },
  ...
]
`})}),`
`,c.jsxs(t.p,{children:[`Only one of `,c.jsx(t.code,{children:`egrid`}),`, `,c.jsx(t.code,{children:`coordinates`}),` or `,c.jsx(t.code,{children:`identdn`}),` and `,c.jsx(t.code,{children:`number`}),` is necessary, whereby using `,c.jsx(t.code,{children:`egrid`}),` should be
the preferred solution.`]}),`
`,c.jsxs(t.p,{children:[`If your configured endpoint for a certain category is not able to return this structure, you can
implement and specify a hook method, which handles the transformation of the results into the
required structure. Please refer to the
`,c.jsx(t.a,{href:`https://github.com/openoereb/oereb_client/blob/main/samples/search.py`,rel:`nofollow`,children:`samples package`}),` for some
examples on how to implement such a hook method.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Specify an external endpoint for search requests`})}),`
`,c.jsxs(t.p,{children:[`You can bypass the integrated search proxy by setting `,c.jsx(t.code,{children:`search`}),` to an URL of an external search
endpoint. The client will then send each request to the configured URL directly. The external
endpoint needs to accept requests using the pattern described at the beginning of this section.`]}),`
`,c.jsx(t.p,{children:`The returned results need to match the following structure.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`[
  {
    "title": "Address",             // The category title
    "results": [                    // The results of this category
      {
        "label": "Address 1",
        "coordinates": [2600000.0, 1200000.0]
      },
      {
        "label": "Address 2",
        "coordinates": [2600001.0, 1200001.0]
      },
      ...
    ]
  },
  {
    "title": "E-GRID",              // The category title
    "results": [                    // The results of this category
      {
        "label": "CH1234567890",
        "egrid": "CH1234567890"
      },
      {
        "label": "CH9876543210",
        "identdn": "SAMPLE2",
        "number": "9876"
      },
      ...
    ]
  },
  ...
]
`})})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),r()})))()}l();export{s as default};