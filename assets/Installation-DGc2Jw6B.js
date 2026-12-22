import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,a as n,o as r,w as i}from"./blocks-C-cIUPsz.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,strong:`strong`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`User Guide/Installation`}),`
`,c.jsx(t.h1,{id:`installation`,children:`Installation`}),`
`,c.jsx(t.p,{children:`Please use the following instructions to install the OeREB Client. The
code samples are based on a Linux system but may be adapted for
Windows environments.`}),`
`,c.jsx(t.p,{children:`If you want to use the provided container image to run the application,
please refer to the last section of this page.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Note:`}),` The usage of a virtual environment is recommended but not
necessary. For the examples, a virtual environment under ".venv" is
assumed.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`requirements`,children:`Requirements`}),`
`,c.jsxs(t.p,{children:[`As the OeREB Client is designed as a plugin for the
`,c.jsx(t.a,{href:`http://docs.pylonsproject.org/projects/pyramid/en/latest/`,rel:`nofollow`,children:`Pyramid Web Framework`}),`,
you need an existing Pyramid application. If you don't already have one,
please follow the instructions in the Pyramid documentation to set up
the application.`]}),`
`,c.jsxs(t.p,{children:[`To make use of the front-end application, you also need a back-end part.
For that, you can include
`,c.jsx(t.a,{href:`https://openoereb.github.io/pyramid_oereb/`,rel:`nofollow`,children:`pyramid_oereb`}),` in the
same Pyramid application, for example.`]}),`
`,c.jsx(t.p,{children:`Having all set up, you can proceed with installation of the OeREB
Client.`}),`
`,c.jsx(t.h2,{id:`download-the-package`,children:`Download the package`}),`
`,c.jsxs(t.p,{children:[`The OeREB Client is available as a
`,c.jsx(t.a,{href:`https://pypi.org/project/oereb-client/`,rel:`nofollow`,children:`Python package`}),` on the Python
Package Index (PyPI). The recommended way is to install it from there
using `,c.jsx(t.code,{children:`pip`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-console`,children:`.venv/bin/pip install oereb_client
`})}),`
`,c.jsx(t.p,{children:`If you want to install a certain version of the package, you can
specifiy it. For example:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-console`,children:`.venv/bin/pip install oereb_client==2.0.6
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`NOTE:`}),` Use the latest release as long as there is no need for a
certain version.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Alternatively, you could add `,c.jsx(t.code,{children:`oereb_client`}),` to a file, like
`,c.jsx(t.em,{children:`requirements.txt`}),` and use it for downloading:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-console`,children:`.venv/bin/pip install -r requirements.txt
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`NOTE:`}),` The current development versions are available on TestPyPI
(`,c.jsx(t.a,{href:`https://test.pypi.org/project/oereb-client/`,rel:`nofollow`,children:`https://test.pypi.org/project/oereb-client/`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`include-the-plugin`,children:`Include the plugin`}),`
`,c.jsx(t.p,{children:`Once you have installed the package into your virtual environment, there
are two ways to include it into your Pyramid application.`}),`
`,c.jsxs(t.h3,{id:`1-using-configinclude`,children:[`1. Using `,c.jsx(t.code,{children:`config.include()`})]}),`
`,c.jsxs(t.p,{children:[`Your Pyramid application should start with a kind of `,c.jsx(t.em,{children:`main`}),` method,
similar to this one:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-python`,children:`def main(global_config, **settings):
    """
    This function returns a Pyramid WSGI application.
    """
    config = Configurator(settings=settings)
    ...
    config.scan()
    return config.make_wsgi_app()
`})}),`
`,c.jsxs(t.p,{children:[`To include the plugin, you can add the following line somewhere before
`,c.jsx(t.code,{children:`config.scan()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-python`,children:`config.include("oereb_client")
`})}),`
`,c.jsx(t.p,{children:`After restarting the application, the plugin should be loaded, but you
may get some errors because of the still missing configuration.`}),`
`,c.jsx(t.h3,{id:`2-via-the-applications-ini-file`,children:`2. Via the application's *.ini file`}),`
`,c.jsxs(t.p,{children:[`Usually you create one or more *.ini file for a Pyramid application,
e.g. `,c.jsx(t.em,{children:`development.ini`}),` and `,c.jsx(t.em,{children:`production.ini`}),`, where you configure the
application entry point, logging and maybe other global preferences.`]}),`
`,c.jsx(t.p,{children:`It should start similar to this example:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`###
# module configuration
###

[app:main]
use = egg:oereb_client

pyramid.reload_templates = true
pyramid.default_locale_name = en
...
`})}),`
`,c.jsxs(t.p,{children:[`Within the `,c.jsx(t.em,{children:`app:main`}),` section, you can also define plugins to be
included:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`[app:main]
use = egg:oereb_client

pyramid.reload_templates = true
pyramid.default_locale_name = en

pyramid.includes =
    oereb_client
    any_other_plugin
...
`})}),`
`,c.jsx(t.p,{children:`After including the plugin, you can proceed with the configuration part.`}),`
`,c.jsx(t.h2,{id:`use-container-image`,children:`Use container image`}),`
`,c.jsxs(t.p,{children:[`The container images can be found on GitHub in the
`,c.jsx(t.a,{href:`https://github.com/openoereb/oereb_client/pkgs/container/oereb_client`,rel:`nofollow`,children:`project's container registry`}),`.`]}),`
`,c.jsxs(t.p,{children:[`To configure the application, you have to mount your configuration file into the container using
`,c.jsx(t.code,{children:`/app/oereb_client.yml`}),` as mount path.`]}),`
`,c.jsxs(t.p,{children:[`You can adjust the log level using the environment variable `,c.jsx(t.code,{children:`LOG_LEVEL`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`NOTE:`}),` `,c.jsx(t.em,{children:`pyramid_oereb`}),` has to be run in a separate container. You have to use the configuration
parameter `,c.jsx(t.code,{children:`service_url`}),` to specify the root URL of your OeREB web service.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),r()})))()}l();export{s as default};