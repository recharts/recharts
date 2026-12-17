import{R as e}from"./iframe-DKfWmdvi.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BvkJAfc3.js";import{R as h}from"./zIndexSlice-CUnOPIRJ.js";import{C as g}from"./ComposedChart-DUa7ZDmI.js";import{L as x}from"./Line-CI4dgESP.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DjW94udG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CFn7k3XP.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DtKFrelA.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-C5UdRQZV.js";import"./index-ZcXpjde9.js";import"./index-I412K3th.js";import"./Layer-C6bs_452.js";import"./Text-BwZhCItz.js";import"./ZIndexLayer-MTGwGPCS.js";import"./Label-D1XJ3xSM.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Da2PlsFL.js";import"./types-Cgzs9cHB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-mH_Zw1GV.js";import"./index-CE7KIYsb.js";import"./index-C63ad0el.js";import"./axisSelectors-C4CzJMJd.js";import"./RechartsWrapper-oqs0oavw.js";import"./index-rCATuMua.js";import"./fillDefinitions-CsyY_oWS.js";import"./CartesianChart-J913Km0a.js";import"./chartDataContext-BhQBiokU.js";import"./CategoricalChart-tBHSxtRi.js";import"./getMaxDotSize-CR1lofSn.js";import"./dataEntryStyles-CR5HIZll.js";import"./Curve-DqzSm646.js";import"./step-CQp5LIta.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6Q34_4G.js";import"./ActivePoints-B86yFLkm.js";import"./Dot-BS0eHM4I.js";import"./Symbols-C1S2L5Mr.js";import"./symbol-tV7NdfiL.js";import"./activeStyles-DW24g7M-.js";import"./ErrorBarContext-1Qh_3AfZ.js";import"./SetGraphicalItem-BQ-reODA.js";import"./ActiveShapeUtils-BU1RAlvM.js";import"./useEffectiveDataKey-CCQv9qAq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bq-HDaC2.js";import"./Rectangle-9D7JmBif.js";import"./util-Dxo8gN5i.js";import"./Sector-BWOjGiik.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
