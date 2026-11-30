import{R as e}from"./iframe-C2-Lx8ko.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BqSaoAtW.js";import{R as h}from"./zIndexSlice-Cs56HYfn.js";import{C as g}from"./ComposedChart-cnyZkC-J.js";import{L as x}from"./Line-CKCcUV1V.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Civ1jxDW.js";import{T as V}from"./Tooltip-DaVhDTlS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sQieaX07.js";import"./get-CjriyByo.js";import"./CartesianAxis-DiGqGuC3.js";import"./Layer-DP-Bkfcq.js";import"./Text-G3lievnl.js";import"./ZIndexLayer-2QxLUTcE.js";import"./index-BipzMehX.js";import"./index-ulsjqbtY.js";import"./Label-BTc3_6lN.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-WBuKtnbw.js";import"./redux-toolkit.esm-Bc5MAE-2.js";import"./types-CH6u5SkL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BgvKdJoL.js";import"./index-BVQxqir8.js";import"./index-CNYKzeuz.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-CfPNsV3J.js";import"./RechartsWrapper-CoMA8JzY.js";import"./index-4S5krY8b.js";import"./fillDefinitions-ZrLaWAi1.js";import"./CartesianChart-CtiFKSR2.js";import"./chartDataContext-DOIsUDkG.js";import"./CategoricalChart-C07jsRvD.js";import"./getRadiusAndStrokeWidthFromDot-BEfRskC4.js";import"./Curve-CyFGaLv3.js";import"./step-CSEV5oPD.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CLYvOTtX.js";import"./ActivePoints-DKJpcjUa.js";import"./Dot-BIYi_Ftr.js";import"./activeStyles-BS5qbdQg.js";import"./useAnimationId-DO1JSI5-.js";import"./Symbols-y-zi6y42.js";import"./symbol-CR2JSFRK.js";import"./ErrorBarContext-lxrtVPCL.js";import"./SetGraphicalItem-3rULPV0F.js";import"./ActiveShapeUtils-D2yr2MmE.js";import"./useEffectiveDataKey-5plEEUpQ.js";import"./getUniqPayload-BPNo0_GM.js";import"./uniqBy-BRlqfEFd.js";import"./iteratee-Ddqt4E5D.js";import"./isArguments-yB-y1yaH.js";import"./Cross-B89dP5WL.js";import"./Rectangle-BTRIShx9.js";import"./util-Dxo8gN5i.js";import"./Sector-DlDBRYQR.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
