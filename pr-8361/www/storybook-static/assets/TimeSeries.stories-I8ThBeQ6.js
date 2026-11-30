import{R as e}from"./iframe-DzctL-io.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CtmcOFYI.js";import{R as h}from"./zIndexSlice-C_CcjPbz.js";import{C as g}from"./ComposedChart-CV_rZOAG.js";import{L as x}from"./Line-C1awWJYe.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-foMpXXTb.js";import{T as V}from"./Tooltip-BUKoov9m.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQwXoPmg.js";import"./get-CjriyByo.js";import"./CartesianAxis-CnodBHim.js";import"./Layer-BjkMlBdU.js";import"./Text-CLM2iP5Z.js";import"./ZIndexLayer-fXqm8S09.js";import"./index-BvpAkJXW.js";import"./index-BgCwlXEI.js";import"./Label-DBnD10yb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-khRYpj_3.js";import"./redux-toolkit.esm-Cm_VK35t.js";import"./types-BOyOGi4v.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7uu4mDL.js";import"./index-BSgjLP64.js";import"./index-KwPuOxaG.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-Bv8VGyNb.js";import"./RechartsWrapper-Bp7cqU54.js";import"./index-BJL6DVaV.js";import"./fillDefinitions-SOwDLjci.js";import"./CartesianChart-DaGHullx.js";import"./chartDataContext-BgUXdIod.js";import"./CategoricalChart-iAiyPvwz.js";import"./getRadiusAndStrokeWidthFromDot-BCXCgpnw.js";import"./Curve-D8f_ffJa.js";import"./step-Dy4dJX88.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dd-j8I0z.js";import"./ActivePoints-pohzBhX5.js";import"./Dot-5g872BAD.js";import"./activeStyles-Da3uI_4r.js";import"./useAnimationId-CT3wDPUa.js";import"./Symbols-C7ujwxi8.js";import"./symbol-OEsp9Yqa.js";import"./ErrorBarContext-FR7Zbupw.js";import"./SetGraphicalItem-CV8E1SeS.js";import"./ActiveShapeUtils-DNBdLUJk.js";import"./useEffectiveDataKey-B5IlNISf.js";import"./getUniqPayload-mlR6MH0Y.js";import"./uniqBy-CC1KJNq9.js";import"./iteratee-D8FKdLVh.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DP69W0UV.js";import"./Rectangle-n7MfmOib.js";import"./util-Dxo8gN5i.js";import"./Sector-iPd760K_.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
