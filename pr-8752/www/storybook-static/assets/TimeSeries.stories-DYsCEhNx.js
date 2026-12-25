import{R as e}from"./iframe-B8K5TGVf.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CyeagMgm.js";import{R as h}from"./zIndexSlice-Dm1PeB5d.js";import{C as g}from"./ComposedChart-R5Ah94tc.js";import{L as x}from"./Line-BJK5624z.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-c8rC_MdZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqpmiFMQ.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Bu8WXyIv.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DTLU8d0l.js";import"./index-DztpEJVw.js";import"./index--5X5Mk3I.js";import"./Layer-Dtyy9AVe.js";import"./Text-BY3GIKpc.js";import"./ZIndexLayer-Dlp8wsDm.js";import"./Label-B0iI_K9M.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-RdKZ2bgV.js";import"./types-RFBL23gm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Co3MEcFE.js";import"./index-Bs_lzA0t.js";import"./index-C7B7t0Od.js";import"./axisSelectors-yGGsPPjv.js";import"./RechartsWrapper-dyBN5JRx.js";import"./index-CZyOGYEs.js";import"./fillDefinitions-CqjkL4pE.js";import"./CartesianChart-DSi_uy9A.js";import"./chartDataContext-CHkvAPdG.js";import"./CategoricalChart-CDio158j.js";import"./once-Cymp7K-m.js";import"./Curve-CToKVh8o.js";import"./step-Bd-yfElB.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CZHFF4Hh.js";import"./dataEntryStyles-DyEfE3cN.js";import"./ActivePoints-DUK2x3RV.js";import"./Dot-CoIVM5hI.js";import"./Symbols-Mud6qKah.js";import"./symbol-BqeRe12x.js";import"./activeStyles-DWNI9Wv_.js";import"./ErrorBarContext-D3_l09ZS.js";import"./SetGraphicalItem-DtPRIfzU.js";import"./useIsDotOffScreen-CCbktMb1.js";import"./ActiveShapeUtils-Bn67IvqX.js";import"./useEffectiveDataKey-k9gzKMYx.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C8Tpysu-.js";import"./Rectangle-B-QpKlRD.js";import"./util-Dxo8gN5i.js";import"./Sector-6kFcyq3-.js";const It={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},qt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
