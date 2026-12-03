import{R as e}from"./iframe-DOiK2aPI.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-__zCfcwC.js";import{R as h}from"./zIndexSlice-By14QTQN.js";import{C as g}from"./ComposedChart-FE1pEU3E.js";import{L as x}from"./Line-CHk_D8F1.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-NPX7j2Zh.js";import{T as V}from"./Tooltip-B7hi6zgm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./CartesianAxis-CPqN59iq.js";import"./Layer-D3q8lgri.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./Label-BkSLrTd_.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./types-DOOZrly5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-VDqjMCQk.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./getRadiusAndStrokeWidthFromDot-BwaRAqvL.js";import"./Curve-DE7tAGs_.js";import"./step-pgFilF3a.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D6Z0PDVN.js";import"./dataEntryStyles-VMmwkDtE.js";import"./ActivePoints-CnTxrG9E.js";import"./Dot-DBpwOLYv.js";import"./activeStyles-DC46qW-Y.js";import"./useAnimationId-CIshetnU.js";import"./Symbols-B4W48Arf.js";import"./symbol-CWfKnGqX.js";import"./ErrorBarContext-C4KTs_yR.js";import"./SetGraphicalItem-CCm3jmNd.js";import"./ActiveShapeUtils-DXoSsRld.js";import"./useEffectiveDataKey-CTi6BF4v.js";import"./getUniqPayload-BCX9Id8X.js";import"./uniqBy-BPTspjdx.js";import"./iteratee-BH4SDbTT.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BvRI1Zzo.js";import"./Rectangle-BAOgLDK1.js";import"./util-Dxo8gN5i.js";import"./Sector-CrCeZT60.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
