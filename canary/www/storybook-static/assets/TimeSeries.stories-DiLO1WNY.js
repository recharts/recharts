import{R as e}from"./iframe-CzBEbYhj.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BqnOV5Rw.js";import{R as h}from"./zIndexSlice-Bf3bXajj.js";import{C as g}from"./ComposedChart-FLZARPFk.js";import{L as x}from"./Line-BlzgJKhL.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DakjNN4B.js";import{T as V}from"./Tooltip-D0nTLZP7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bo0t7wWm.js";import"./get-cmkoey9f.js";import"./CartesianAxis-CQuPKPO-.js";import"./Layer-bIqPQFBm.js";import"./Text-D-4YgFhn.js";import"./ZIndexLayer-yvl452b0.js";import"./index-D4Tw54oW.js";import"./index-TuTZFmRt.js";import"./Label-Be2vFfQW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CB_oOTX-.js";import"./redux-toolkit.esm-PZpQY1KK.js";import"./types-Bs3UE4sH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BDGSNRca.js";import"./index-By-L_dUL.js";import"./index-0IIa88Vj.js";import"./axisSelectors-CdiUpbI0.js";import"./RechartsWrapper-DBbqsWe5.js";import"./index-BMa8RP32.js";import"./fillDefinitions-Bz05taga.js";import"./CartesianChart-fNBdGPzw.js";import"./chartDataContext-DH-BeFvI.js";import"./CategoricalChart-DL195hTi.js";import"./getRadiusAndStrokeWidthFromDot-DbSByd9n.js";import"./Curve-CCN6jEkF.js";import"./step-CoWKRSyU.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DMEsvxre.js";import"./useAnimationId-BoCQ-5uY.js";import"./dataEntryStyles-BP3G2PHI.js";import"./ActivePoints-D0vc4miW.js";import"./Dot-6xhl20bg.js";import"./activeStyles-BzjAMXix.js";import"./Symbols-dof-vXoy.js";import"./symbol-Dr9m12Jp.js";import"./ErrorBarContext-CiD5pDFZ.js";import"./SetGraphicalItem-CSEy3c6g.js";import"./ActiveShapeUtils-BweuAsCT.js";import"./useEffectiveDataKey-C0ddQlJl.js";import"./getUniqPayload-Ba3y0BIV.js";import"./uniqBy-D3c0qU_E.js";import"./iteratee-9wGqPuo8.js";import"./isArguments-B4od1vDN.js";import"./Cross-L4wOt-NW.js";import"./Rectangle-B-NXUltK.js";import"./util-Dxo8gN5i.js";import"./Sector-B4NhtB06.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
