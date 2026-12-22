import{R as e}from"./iframe-CK6J3DkB.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Dq_2p1Sm.js";import{R as h}from"./zIndexSlice-CDU2g-J8.js";import{C as g}from"./ComposedChart-CFkq0t6m.js";import{L as x}from"./Line-BjIR0UOT.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Bjs5KqKc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvi7PCRd.js";import"./get-DkFe6FfX.js";import"./CartesianAxis--W5N3-WJ.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-r6Bt4QIf.js";import"./index-C2Hxn2WF.js";import"./index-DFIOV45B.js";import"./Layer--cx2b8LL.js";import"./Text-D9xnruMQ.js";import"./ZIndexLayer-NTSiUcO9.js";import"./Label-CEQH-NTy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dyb3PDap.js";import"./types-T1FRzLLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D34KxqIF.js";import"./index-D6oCB_qg.js";import"./index-Coc82TAL.js";import"./axisSelectors-NPoY8o7t.js";import"./RechartsWrapper-8mHwza0p.js";import"./index-B2e2fhts.js";import"./fillDefinitions-nOnxqWQt.js";import"./CartesianChart-xeQb9qNC.js";import"./chartDataContext-YbukMX8X.js";import"./CategoricalChart-K7Dl-cVC.js";import"./getMaxDotSize-D4L4hzEw.js";import"./dataEntryStyles-SS_MKm9G.js";import"./Curve-BqtPLZcQ.js";import"./step-DmmuLl7n.js";import"./path-BBMZd4YL.js";import"./useAnimationId-k-btf-5V.js";import"./ActivePoints-GYfdK5mO.js";import"./Dot-BBheJR0U.js";import"./Symbols-Edskb8L2.js";import"./symbol-DsHcTQ77.js";import"./activeStyles-D5flR2ro.js";import"./ErrorBarContext-DlLQUbhU.js";import"./SetGraphicalItem-B9_5dUVx.js";import"./ActiveShapeUtils-Dg70uLyi.js";import"./useEffectiveDataKey-B39MIBbM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C2Zoh8JH.js";import"./Rectangle-BGV4tKwu.js";import"./util-Dxo8gN5i.js";import"./Sector-H-rJjJJ5.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
