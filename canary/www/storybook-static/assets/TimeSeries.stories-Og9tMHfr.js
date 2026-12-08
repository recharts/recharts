import{R as e}from"./iframe-CYFIe4tD.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DHg6i2A6.js";import{R as h}from"./zIndexSlice-CG0sX3ml.js";import{C as g}from"./ComposedChart-BKe8Ck3L.js";import{L as x}from"./Line-PN6vCwEa.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-deHUUNdh.js";import{T as V}from"./Tooltip-Cp-W9H4j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvf6u4iH.js";import"./get-cmkoey9f.js";import"./CartesianAxis-7r4NeN9o.js";import"./Layer-B4y4v-ZT.js";import"./Text-BjgIYOV_.js";import"./ZIndexLayer-B4qIKRtR.js";import"./index-COlaV7qw.js";import"./index-CeI8faIb.js";import"./Label-3IqGK7iD.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bj_8FJXQ.js";import"./redux-toolkit.esm-DrW3OAnX.js";import"./types-h62VxKLy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-FSWJsOHy.js";import"./index-DSJqWiA3.js";import"./index-C5jcEFJF.js";import"./axisSelectors-CpdLDc9O.js";import"./RechartsWrapper-OqCLKgkx.js";import"./index-DGj9hRG8.js";import"./fillDefinitions-BS2X8NWF.js";import"./CartesianChart-BqWt0n-0.js";import"./chartDataContext-DqyrBkFh.js";import"./CategoricalChart-DdlM8oa0.js";import"./getRadiusAndStrokeWidthFromDot-DgLAOOqQ.js";import"./Curve-C4Nk2vOm.js";import"./step-D2zlqB9u.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-mKMQigYm.js";import"./useAnimationId-CpBPCky0.js";import"./dataEntryStyles-CrwY52iw.js";import"./ActivePoints-CzeLxKUg.js";import"./Dot-W80qS6Gd.js";import"./activeStyles-DHQEIbpQ.js";import"./Symbols-DgVjYQY9.js";import"./symbol-DjBchws_.js";import"./ErrorBarContext-BRn8ClLC.js";import"./SetGraphicalItem-IuE7p9i9.js";import"./ActiveShapeUtils-DctCeBwj.js";import"./useEffectiveDataKey-D-Yp8UKF.js";import"./getUniqPayload-CRl8ns2m.js";import"./uniqBy-Ch__f63A.js";import"./iteratee-CnVOQp-0.js";import"./isArguments-27s-kCU1.js";import"./Cross-BFO4Baiq.js";import"./Rectangle-BD4S1DL_.js";import"./util-Dxo8gN5i.js";import"./Sector-CTwnqqwp.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
