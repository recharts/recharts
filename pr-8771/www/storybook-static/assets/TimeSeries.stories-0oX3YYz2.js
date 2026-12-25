import{R as e}from"./iframe-CdmKVKup.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-C86RG4tW.js";import{R as h}from"./zIndexSlice-DLK93bH5.js";import{C as g}from"./ComposedChart-DaTvQ1KI.js";import{L as x}from"./Line-ct4yttus.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-CYEnte6n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7UQS-1N.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DRC3ksf_.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-C_P_-xdl.js";import"./index-CRTyiZso.js";import"./index-9s2VUEJp.js";import"./Layer-C84dHiFW.js";import"./Text-D5yoEbKw.js";import"./ZIndexLayer-XEloFh4Z.js";import"./Label-DI0eTTYm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cj8iqi9S.js";import"./types-DZtz1KCU.js";import"./zoomAnimationRegistry-CMcA6lnY.js";import"./index-BjbBbt99.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CipqmnIo.js";import"./index-BlxxfzDd.js";import"./axisSelectors-yB8PtqwF.js";import"./RechartsWrapper-BEqP90hR.js";import"./index-DZwvze5b.js";import"./fillDefinitions-BsL3Auiy.js";import"./CartesianChart-BHmVoZli.js";import"./chartDataContext-DKZK1zbk.js";import"./CategoricalChart-BZA1y9vt.js";import"./useIsDotOffScreen-DWyYLhkt.js";import"./dataEntryStyles-CZVUVQtw.js";import"./Curve-DBhkkVTP.js";import"./step-CMoEx6fJ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DP4tYfQD.js";import"./ActivePoints-TOxDt25C.js";import"./Dot-Bt9LGwYr.js";import"./Symbols-BgcAJti4.js";import"./symbol-D1uDLqx8.js";import"./activeStyles-BpffViCp.js";import"./ErrorBarContext-ByWxfvwF.js";import"./SetGraphicalItem-BnG5bG0g.js";import"./ActiveShapeUtils-CbZrbTzA.js";import"./useEffectiveDataKey-bHgcV8N-.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B_IAEdZn.js";import"./Rectangle-CoIXh5lx.js";import"./util-Dxo8gN5i.js";import"./Sector-Cmg7HEDA.js";const It={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},qt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,qt as __namedExportsOrder,It as default};
